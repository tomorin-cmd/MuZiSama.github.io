/* =====================================================================
 * 个人主页 · 交互脚本
 * ---------------------------------------------------------------------
 * 顶部 CONFIG 是「数据配置区」，改成你自己的内容即可；
 * 其余站点文案（标题、介绍等）直接编辑 index.html 即可。
 * ===================================================================== */
(function () {
  'use strict';

  const CONFIG = {
    authorName: 'MuZiSama',
    avatar: 'assets/img/avatar.jpg',
    buildDate: '2026-03-23T00:00:00',

    playlist: [
      { title: '迷星叫', artist: 'MyGO', cover: 'assets/img/player-cover-1.jpg', src: 'assets/music/song-1.mp3' },
      { title: '気鬱、白濁す', artist: '有刺无刺', cover: 'assets/img/player-cover-2.jpg', src: 'assets/music/song-2.mp3' },
    ],

    /* 文章数据：卡片预览 + 遮罩阅读器，hash 路由 #/article/编号 */
    articles: [
      {
        id: 1,
        title: '你好，世界：这个网站的诞生记',
        date: '2026-08-07',
        tags: ['随笔', '建站'],
        summary: '从一个参考页面出发，一点一点把它变成自己的小天地：说说这个网站是怎么搭起来的，以及我打算用它做什么。',
        cover: 'assets/img/article-cover-01.jpg',
        content: `
          <p>欢迎来到我的小站。这篇算是它的「第一篇正式文章」，用来记录它是怎么诞生的，也顺便演示一下文章的排版效果。</p>
          <h2>一切的起点</h2>
          <p>最开始我只有一个很朴素的想法：想要一个属于自己的页面，能放上名字、照片、喜欢的音乐，还有一点生活碎片。于是我从一个参考页面出发，把它的骨架拿过来，再一点点删掉不需要的部分，换成自己的内容。</p>
          <blockquote>网站不是一步建成的，而是一步步「捏」出来的。</blockquote>
          <h2>一点一点捏出来</h2>
          <p>从搭建到现在，这个网站经历了挺多次改动，比如：</p>
          <ul>
            <li>去掉了导航和多余模块，让它变成纯粹的展示页；</li>
            <li>加了一个能切换曲目的音乐播放器，还有跟着音乐跳动的声波；</li>
            <li>把图集做成了两行反向滚动的照片墙；</li>
            <li>给开屏动画加了两个会追着跑的立绘小人；</li>
            <li>以及现在这个文章系统——也就是你正在看的东西。</li>
          </ul>
          <p>每一步改动都不大，但累积起来，页面就慢慢有了自己的性格。</p>
          <h2>这里会放什么</h2>
          <p>以后大概会在这里写一些日常、游戏和音乐相关的东西，也可能偶尔有些技术向的记录。写文章这件事本身，和建站一样，不用一步到位，先留下一点痕迹就好。</p>
          <p>最后放一段小代码，算是这篇文章的彩蛋：</p>
          <pre><code>console.log('欢迎来到 MuZiSama 的小站');</code></pre>
          <p>感谢你看到这里，下一篇见。</p>
        `,
      },
      {
        id: 2,
        title: '迟来的国庆总结',
        date: '2025-10-13',
        tags: ['旅行', '随笔'],
        summary: '第一次独自旅行，十二天走过厦门、广州、深圳、上海，还在上海看了一场期待已久的 live。',
        cover: 'assets/img/article-cover-02.jpg',
        content: `
          <p>从10月1号开始，这个月注定不平凡。</p>
          <p>解锁了很多的人生第一次：第一次自主旅游；第一次自己坐火车,轮渡,飞机；第一次独闯大城市；第一次抢到live门票；第一次自己开酒店；当然，也有第一次来到上海看live，见到自己喜欢的声优。</p>
          <p>在这短短的12天里，先后走过厦门，广州，深圳，上海。一个个在课本中，只能通过咀嚼文字去感受的大城市，如今确切地置身其中，触手可及。这些城市，都是在一位山西孩子看来遥不可及的地方，终于临在了他的眼前。旅行能改变一个人很多，接触到从未见过的新鲜事物，看到以前从未见过的光景，扩展眼界就是旅行的意义。出来才发现外面便利店并不是满大街都是，发现地铁并不都在地下，发现以前的自己是多么狭隘且无知。也会发现生活不止是书卷和游戏，还有更多的诗和远方，前进的道路并非只有一条，无限可能，无限进步。</p>
          <p>我曾在厦门海上地铁窥见落日余晖，也曾在高崎机场感受飞机剃头的震撼。世贸双子塔在岸边熠熠生辉，照耀夜下众生的苦行路。</p>
          <p>我曾在广州塔极目远眺，望苍茫大地万亿生灵的演绎；我也曾享受着,沉溺在广州的繁华，也从城中村中看到被压缩的人生。</p>
          <p>深圳是一个充满活力的城市，像一个好动的孩子，永远有使不完的干劲。深圳也是一个复杂多元的城市，有人逍遥自在有人当牛做马，在制度设施先进的表面下，是一个不停运转的发展机器。各色人等在深圳这辆车上，被历史推动着滚滚向前。</p>
          <p>上海，早就听腻了的“魔都”名号，只当你真正站在上海的土地上，方能彻底体会。它自由，敞开，界限分明；每个人都可以在这里找到崭新的自己。或者说，每个人都能找到属于自己的上海。</p>
          <blockquote>“至少要留一个漫无目的的夜晚留给上海吧”</blockquote>
          <p>这几天也去了许多快闪店，看到了南方发达的ACG经济和强大的包容性，出门把自己周边隐藏起来再也没有必要了，我可以大方展示自己的喜好而不用担心被骂罕见。</p>
          <p>作为一个生在平原(河南)长在黄土(山西)的孩子，一直渴望着开放自由的生活环境。来带南方没有半点水土不服，很快的适应了这里的一切。</p>
          <p>此次上海鸡狗对邦live本出于一时兴起，来源于某人的邀约，很幸运的抢到一开的门票，带我来到了自己梦中的现场。手机屏幕中的偶像到现实里给我表演？这在以前都不敢想象。原本习惯了一人独行，但有人陪同后发现感受完全不一样，很感谢这位的陪伴，让我有了不一般的体验，愿我们都能有不错的未来。</p>
          <p><strong>尾声：</strong>很感谢为我出资的父母和亲人们，也感谢一路陪我走到现在的大家，未来不限量，我们拭目以待。</p>
        `,
      },
      {
        id: 3,
        title: '关于我 / About Me',
        date: '2026-08-07',
        tags: ['自我介绍', '整活'],
        summary: '一个主打「人间游离」的生活体验家，分享摸鱼心得与摆烂哲学，顺便解锁各种「非专业」技能。',
        cover: 'assets/img/article-cover-03.jpg',
        content: `
          <p>我是一位主打「人间游离」的生活体验家，解锁了各种「非专业」技能，热衷于在生活里挖掘快乐，在摆烂中寻找平衡。</p>
          <p>我始终保持对躺平的热情，并将我的「摸鱼心得」与「摆烂哲学」分享在我的生活日志中。</p>
          <p>我的兴趣广泛，涵盖网购砍价、奶茶品鉴、互联网冲浪、职场摸鱼等多个「非专业领域」。我始终相信，优秀的摸鱼人不仅要有摸鱼的深度，更要有摆烂的广度，因此我不断解锁新的摸鱼姿势，并将其转化为生活幸福感。</p>
          <p>我期待在这里与你分享我的摸鱼技巧、摆烂经验和最新的躺平动态。</p>
          <h2>🌍 身份档案</h2>
          <ul>
            <li>✈️ 已飞 0 国｜梦游全球 50+</li>
            <li>🙋🏻‍♀️ 中中混血｜华籍华人</li>
            <li>🇨🇳 中国留宿生｜国家级身份证持有者</li>
            <li>👩🏻‍💻 加里敦大学 offer｜清华北大没考｜雅思托福没考</li>
          </ul>
          <ul>
            <li>👜 TB/PDD 资深买手｜资深砍价王</li>
            <li>🧋 蜜雪冰城 / 奶茶品鉴师｜可乐绿茶品鉴师</li>
            <li>🍰 甜品挖掘机</li>
            <li>🥡 美团外卖五星评委</li>
          </ul>
          <h2>📷 技能标签</h2>
          <ul>
            <li>📷 自拍精修师</li>
            <li>🏄🏻‍♀️ Internet 冲浪达人｜互联网嘴替</li>
            <li>🎤 国家十级退堂鼓表演艺术家</li>
            <li>🎭 十级抬杠艺术家</li>
            <li>💤 被窝常驻民｜赖床大赛冠军</li>
            <li>🐟 摸鱼大赛种子选手｜职场透明人</li>
            <li>📵 全勤奖绝缘体｜早起打卡没赢过</li>
            <li>🧍‍♀️ 国家级发呆证持有者｜一级拖延症表演艺术家</li>
          </ul>
          <h2>🏆 荣誉资质</h2>
          <ul>
            <li>2006 年《时代周刊》年度全球风云人物</li>
            <li>2008 年「感动中国」组委会特别奖</li>
            <li>2022 年国际奥委会「奥林匹克杯」获奖者</li>
            <li>2023 年新冠疫情幸存者</li>
            <li>诺贝尔文学奖读者｜诺贝尔奖觊觎者｜诺贝尔牛马奖</li>
            <li>中国电信、中国石化「战略合作伙伴」</li>
          </ul>
          <h2>💻 专业技术</h2>
          <ul>
            <li>擅长 Ai、Fw、Fl、Br、Ae、Pr、Id、Ps 等软件安装与卸载</li>
            <li>精通 CSS、JavaScript、PHP、ASP、C、C++、C#、Java、Ruby、Perl、Lisp、Python、Objective-C、ActionScript、Pascal、spss、sas 等单词拼写</li>
            <li>熟练掌握 Windows、Linux、Mac、Android、iOS、WP 等系统开关机</li>
            <li>熟练掌握汉语｜精通划水语言</li>
          </ul>
          <h2>🛠️ 关于本站</h2>
          <p>这是我的个人博客，是一个纯 HTML 网页。</p>
        `,
      },
    ],

  };

  const doc = document;
  const htmlEl = doc.documentElement;
  function isDesktop() {
    return !window.matchMedia || window.matchMedia('(min-width: 768px)').matches;
  }
  /**
   * 设备类型判断（简单粗暴版）：
   * 屏幕宽高比小于 4:3（竖屏及更窄）视为手机，返回 "mobile"；
   * 宽高比达到 4:3 及以上视为电脑，返回 "desktop"。
   */
  function getDeviceType() {
    const ratio = window.innerWidth / window.innerHeight;
    return ratio < 4 / 3 ? 'mobile' : 'desktop';
  }

  /* ================= 主题（默认深色，localStorage 记忆） ================= */
  let isDark = true;
  let themeVeil = null;
  function ensureThemeVeil() {
    if (themeVeil) return themeVeil;
    themeVeil = doc.createElement('div');
    themeVeil.className = 'theme-veil';
    doc.body.appendChild(themeVeil);
    return themeVeil;
  }
  function applyTheme(save) {
    if (!save) return;
    // 1) 瞬间盖住屏幕，并禁止底层所有过渡/动画
    htmlEl.classList.add('theme-no-transition');
    const veil = ensureThemeVeil();
    veil.classList.add('active');
    void veil.offsetWidth; // 强制重排，让遮罩先完全覆盖
    // 2) 主题在遮罩下无动画切换
    htmlEl.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('blog-theme', isDark ? 'dark' : 'light');
    } catch (e) { /* ignore */ }
    // 3) 遮罩平滑淡出，露出新主题；淡出完成后恢复过渡能力
    requestAnimationFrame(function () {
      veil.classList.remove('active');
      setTimeout(function () {
        htmlEl.classList.remove('theme-no-transition');
      }, 500);
    });
  }
  (function initTheme() {
    try {
      isDark = localStorage.getItem('blog-theme') !== 'light';
    } catch (e) { /* ignore */ }
    htmlEl.classList.toggle('dark', isDark);
  })();

  /* ================= Toast 轻提示 ================= */
  let toastTimer = null;
  function showToast(text, type) {
    const types = {
      success: 'bg-green-500/90 border-green-400 text-white',
      warning: 'bg-amber-500/90 border-amber-400 text-white',
      error: 'bg-red-500/90 border-red-400 text-white',
      info: 'bg-indigo-500/90 border-indigo-400 text-white',
    };
    const cls = types[type] || types.info;
    const old = doc.getElementById('toast-item');
    if (old) old.remove();
    const toast = doc.createElement('div');
    toast.id = 'toast-item';
    toast.className = 'toast-item fixed top-20 left-1/2 -translate-x-1/2 z-[9999] px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-xl border ' + cls;
    toast.innerHTML = '<span class="font-bold text-sm">' + escapeHtml(text) + '</span>';
    doc.body.appendChild(toast);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ================= 开屏动画 ================= */
  (function initSplash() {
    let seen = false;
    try {
      seen = sessionStorage.getItem('hasSeenSplash') === 'true';
    } catch (e) { /* ignore */ }

    if (seen) {
      htmlEl.classList.add('splash-seen');
      revealContent();
      return;
    }

    const splash = doc.createElement('div');
    splash.id = 'splash-screen';
    splash.className = 'fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-white dark:bg-slate-950';
    splash.innerHTML =
      '<img class="splash-bg" src="assets/img/splash-bg.jpg" alt=""/>' +
      '<div class="relative z-10 flex flex-col items-center">' +
      '  <div class="relative w-24 h-24 mb-8">' +
      '    <div class="splash-ring absolute -inset-1.5 rounded-full opacity-60 blur-[3px]"></div>' +
      '    <div class="relative w-full h-full rounded-full p-1.5 bg-white dark:bg-slate-900 shadow-xl">' +
      '      <img src="' + CONFIG.avatar + '" alt="Avatar" class="w-full h-full rounded-full object-cover"/>' +
      '    </div>' +
      '  </div>' +
      '  <h1 class="text-2xl font-black text-slate-800 dark:text-white mb-2 tracking-[0.2em] uppercase">' + escapeHtml(CONFIG.authorName) + '</h1>' +
      '  <p class="text-[10px] font-black text-slate-400 tracking-[0.5em] mb-12">INITIALIZING SYSTEM</p>' +
      '  <div class="w-40 h-[1.5px] bg-slate-200 dark:bg-slate-800 relative overflow-hidden">' +
      '    <div id="splash-bar" class="absolute top-0 left-0 h-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]" style="width:0%"></div>' +
      '  </div>' +
      '</div>' +
      '<div id="splash-run" class="absolute inset-x-0 bottom-0 z-10 pointer-events-none" aria-hidden="true">' +
      '  <img id="splash-run-01" src="assets/img/char-01.png" alt=""/>' +
      '  <img id="splash-run-02" src="assets/img/char-02.png" alt=""/>' +
      '</div>';
    doc.body.appendChild(splash);

    /* 开屏底部：角色01匀速向右，角色02先加速追上、再减速到与01同步 */
    const runEl = doc.getElementById('splash-run');
    const char01 = doc.getElementById('splash-run-01');
    const char02 = doc.getElementById('splash-run-02');
    if (runEl && char01 && char02) {
      if (getDeviceType() === 'desktop') {
        // 电脑端开屏动画时间太短，直接不显示角色追逐
        runEl.style.display = 'none';
      } else {
        requestAnimationFrame(function () {
        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 600;
        const bar = doc.getElementById('splash-bar');
        const barBottom = bar && bar.getBoundingClientRect().bottom
          ? bar.getBoundingClientRect().bottom
          : vh * 0.64;
        const gapTop = Math.max(16, vh * 0.02);    // 进度条下方呼吸感
        const gapBottom = Math.max(12, vh * 0.015); // 屏幕底部呼吸感
        // 以进度条为上限：角色高度不超过进度条下方的可用空间，自动缩放
        const available = Math.max(0, barBottom - gapTop - gapBottom);
        const maxH = Math.max(40, Math.min(0.22 * vh, 200, available * 0.75));

        function sizeChar(img) {
          const nw = img.naturalWidth;
          const nh = img.naturalHeight;
          const h = Math.min(maxH, nh > 0 ? nh : vh * 0.18);
          const w = nh > 0 ? h * (nw / nh) : h * 0.5;
          img.style.height = Math.round(h) + 'px';
          img.style.width = Math.round(w) + 'px';
        }
        sizeChar(char01);
        sizeChar(char02);
        char01.style.bottom = gapBottom + 'px';
        char02.style.bottom = gapBottom + 'px';

        const reduced = window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const T = 1000;             // 与开屏动画时长一致（1000ms）
        const x0 = 0;               // 01 从屏幕左边缘出发
        const x1 = vw;              // 01 匀速走到屏幕右边缘
        const D = x1 - x0;
        const v1 = D / (T / 1000);  // px/s
        const gap0 = 0.38 * D;      // 02 初始落后 01 的距离
        const gapEnd = 22;          // 追上后保持的小间距
        const u1 = 0.35;            // 加速段占比
        const u2 = 0.75;            // 减速段起始占比
        const targetInt = 1 + (gap0 - gapEnd) / D;
        const A = u2 - (2 * u1) / 3;
        const B = (1 - u2) / 3;
        let fMax = (targetInt - 2 * B) / (A + B);
        fMax = Math.max(1.15, Math.min(3.2, fMax));

        if (reduced) {
          char01.style.transform = 'translate3d(' + x1 + 'px,0,0)';
          char02.style.transform = 'translate3d(' + (x1 - gapEnd) + 'px,0,0)';
          return;
        }

        let x1c = x0;
        let x2 = x0 - gap0;
        let t0 = performance.now();
        let last = null;

        function speedProfile(u) {
          if (u <= u1) return fMax * (u / u1) * (u / u1);
          if (u <= u2) return fMax;
          const s = (1 - u) / (1 - u2);
          return 1 + (fMax - 1) * s * s;
        }

        function runFrame(now) {
          if (last == null) last = now;
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          const u = Math.min(1, (now - t0) / T);
          x1c = x0 + D * u;
          x2 += v1 * speedProfile(u) * dt;
          const maxX2 = x1c - gapEnd;
          if (x2 > maxX2) x2 = maxX2;
          char01.style.transform = 'translate3d(' + x1c + 'px,0,0)';
          char02.style.transform = 'translate3d(' + x2 + 'px,0,0)';
          if (u < 1) requestAnimationFrame(runFrame);
        }
        requestAnimationFrame(runFrame);
        });
      }
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        const bar = doc.getElementById('splash-bar');
        if (bar) bar.style.width = '100%';
      });
    });

    setTimeout(function () {
      splash.classList.add('splash-leave');
      try {
        sessionStorage.setItem('hasSeenSplash', 'true');
      } catch (e) { /* ignore */ }
      setTimeout(function () {
        htmlEl.classList.add('splash-seen');
        revealContent();
      }, 1167);
      setTimeout(function () {
        if (splash.parentNode) splash.parentNode.removeChild(splash);
      }, 1333);
    }, 1000);
  })();

  function revealContent() {
    const mc = doc.getElementById('main-content');
    if (mc) mc.classList.add('content-visible');
  }

  /* ================= 背景轮播（10 秒切换一张） ================= */
  (function initBgCrossfade() {
    const layers = doc.querySelectorAll('#bg-layers > div');
    if (layers.length <= 1) return;
    let active = 0;
    const n = layers.length;

    function render() {
      for (let i = 0; i < n; i++) {
        const el = layers[i];
        el.style.opacity = i === active ? '1' : '0';
        const adjacent = Math.abs(active - i) <= 1 || (active === n - 1 && i === 0);
        el.style.visibility = adjacent ? 'visible' : 'hidden';
      }
    }
    render();
    setInterval(function () {
      active = (active + 1) % n;
      render();
    }, 10000);
  })();

  /* ================= 萤火虫（仅桌面端显示） ================= */
  (function initFireflies() {
    const layer = doc.getElementById('firefly-layer');
    if (!layer) return;
    if (!isDesktop()) return;

    const frag = doc.createDocumentFragment();
    for (let i = 0; i < 50; i++) {
      const dot = doc.createElement('div');
      dot.className = 'absolute';
      dot.style.top = (100 * Math.random()) + '%';
      dot.style.left = (100 * Math.random()) + '%';
      const size = 3 + 4 * Math.random();
      const breathe = 3 + 5 * Math.random();
      const breatheDelay = -10 * Math.random();
      const floatDur = 15 + 20 * Math.random();
      const floatDelay = -20 * Math.random();
      const path = 'float' + (Math.floor(4 * Math.random()) + 1);
      dot.style.animation = path + ' ' + floatDur + 's ease-in-out infinite';
      dot.style.animationDelay = floatDelay + 's';
      dot.innerHTML = '<div class="rounded-full" style="width:' + size + 'px;height:' + size + 'px;background-color:rgba(200,255,200,0.9);animation:fireflyBreathe ' + breathe + 's ease-in-out infinite;animation-delay:' + breatheDelay + 's"></div>';
      frag.appendChild(dot);
    }
    layer.appendChild(frag);
  })();

  /* ================= 时钟与运行时长 ================= */
  (function initClock() {
    const clockEl = doc.getElementById('site-clock');
    const uptimeEl = doc.getElementById('site-uptime');
    if (!clockEl && !uptimeEl) return;
    const launch = new Date(CONFIG.buildDate || '2026-03-23T00:00:00').getTime();

    function tick() {
      const now = new Date();
      if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
      }
      if (uptimeEl) {
        const t = now.getTime() - launch;
        const days = Math.floor(t / 86400000);
        const hours = Math.floor((t / 3600000) % 24);
        uptimeEl.textContent = days + '天 ' + hours + '小时';
      }
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ================= 背景音乐播放器（个人卡片右侧） ================= */
  (function initPlayerVisibility() {
    // 竖屏（宽高比 < 4:3）隐藏音乐模块；横屏/宽屏正常显示。
    // 监听窗口变化，旋转屏幕时实时切换。
    const card = doc.getElementById('music-player');
    if (!card) return;
    const col = card.parentElement;
    if (!col) return;
    function apply() {
      col.style.display = getDeviceType() === 'mobile' ? 'none' : '';
    }
    apply();
    window.addEventListener('resize', apply);
    window.addEventListener('orientationchange', apply);
  })();

  (function initMusicPlayer() {
    const card = doc.getElementById('music-player');
    if (!card) return;
    const playlist = CONFIG.playlist || [];
    const audio = new Audio();
    audio.preload = 'metadata';

    const disc = doc.getElementById('player-disc');
    const cover = doc.getElementById('player-cover');
    const titleEl = doc.getElementById('player-title');
    const artistEl = doc.getElementById('player-artist');
    const badgeEl = doc.getElementById('player-badge');
    const playBtn = doc.getElementById('player-play');
    const playIcon = doc.getElementById('player-play-icon');
    const pauseIcon = doc.getElementById('player-pause-icon');
    const prevBtn = doc.getElementById('player-prev');
    const nextBtn = doc.getElementById('player-next');
    const progressInput = doc.getElementById('player-progress');
    const timeCurrent = doc.getElementById('player-time-current');
    const timeTotal = doc.getElementById('player-time-total');
    const volumeInput = doc.getElementById('player-volume');
    const volumeBtn = doc.getElementById('player-volume-btn');
    const volumeOn = doc.getElementById('player-volume-on');
    const volumeMuted = doc.getElementById('player-volume-muted');
    const visBars = Array.prototype.slice.call(doc.querySelectorAll('.player-bar'));

    let index = 0;
    let playing = false;
    let dragging = false;
    let lastVolume = 0.7;
    let audioCtx = null;
    let analyserNode = null;
    let visData = null;
    let visTargets = [];
    let visLoopId = null;
    let visRunning = false;

    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return (m < 10 ? '0' + m : '' + m) + ':' + (s < 10 ? '0' + s : '' + s);
    }

    function setPlaying(state) {
      playing = state;
      if (disc) disc.classList.toggle('player-spinning', state);
      if (playIcon) playIcon.classList.toggle('opacity-0', state);
      if (pauseIcon) pauseIcon.classList.toggle('opacity-100', state);
      if (badgeEl) badgeEl.textContent = state ? '♪ 正在播放' : '♪ 待播放';
    }

    function loadTrack(i) {
      if (!playlist.length) return;
      index = (i + playlist.length) % playlist.length;
      const t = playlist[index];
      audio.src = t.src;
      if (titleEl) titleEl.textContent = t.title;
      if (artistEl) artistEl.textContent = t.artist;
      if (cover) cover.src = t.cover;
      if (progressInput) progressInput.value = 0;
      if (timeCurrent) timeCurrent.textContent = '00:00';
      if (timeTotal) timeTotal.textContent = '00:00';
      if (playing) {
        playCurrent().catch(function () {
          showToast('无法播放「' + t.title + '」，请检查音频文件', 'error');
          setPlaying(false);
        });
      }
    }

    /* ----- 音频可视化：跟随播放中的音频生成声波 ----- */
    function ensureAudioGraph() {
      if (audioCtx || !audio) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        audioCtx = new AC();
        const src = audioCtx.createMediaElementSource(audio);
        analyserNode = audioCtx.createAnalyser();
        analyserNode.fftSize = 256;
        analyserNode.smoothingTimeConstant = 0.78;
        src.connect(analyserNode);
        analyserNode.connect(audioCtx.destination);
      } catch (e) {
        audioCtx = null;
        analyserNode = null;
      }
    }

    function resumeAudioContext() {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
    }

    function playCurrent() {
      ensureAudioGraph();
      resumeAudioContext();
      return audio.play();
    }

    function visFrame() {
      visLoopId = requestAnimationFrame(visFrame);
      if (!visBars.length) return;
      const isPlaying = playing && audio && !audio.paused && !audio.ended;
      let data = null;
      if (isPlaying && analyserNode) {
        const bins = analyserNode.frequencyBinCount;
        if (!visData || visData.length !== bins) visData = new Uint8Array(bins);
        analyserNode.getByteFrequencyData(visData);
        data = visData;
      }
      const n = visBars.length;
      if (!visTargets.length) {
        for (let i = 0; i < n; i++) visTargets.push(0.03);
      }
      const usable = data ? Math.max(2, Math.floor(data.length * 0.72)) : 0;
      for (let i = 0; i < n; i++) {
        let target = 0.03;
        if (data) {
          const s = 2 + Math.floor((i / n) * usable);
          const e = Math.max(s + 1, 2 + Math.floor(((i + 1) / n) * usable));
          let sum = 0;
          for (let j = s; j < e; j++) sum += data[j];
          target = Math.pow((sum / (e - s)) / 255, 1.35);
          if (target < 0.05) target = 0.05;
        }
        const cur = visTargets[i] || 0;
        const next = cur + (target - cur) * 0.28;
        visTargets[i] = next;
        visBars[i].style.height = Math.round(Math.max(0.04, next) * 100) + '%';
      }
    }

    function startVisualizer() {
      if (visRunning) return;
      visRunning = true;
      visLoopId = requestAnimationFrame(visFrame);
    }
    startVisualizer();

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (!playlist.length) {
          showToast('歌单为空，请先在 app.js 的 CONFIG.playlist 中添加歌曲', 'warning');
          return;
        }
        if (playing) {
          audio.pause();
        } else {
          playCurrent().catch(function () {
            showToast('无法播放「' + playlist[index].title + '」，请检查音频文件', 'error');
            setPlaying(false);
          });
        }
      });
    }
    if (prevBtn) prevBtn.addEventListener('click', function () { if (playlist.length) loadTrack(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { if (playlist.length) loadTrack(index + 1); });

    audio.addEventListener('play', function () { setPlaying(true); });
    audio.addEventListener('pause', function () { setPlaying(false); });
    audio.addEventListener('ended', function () { if (playlist.length) loadTrack(index + 1); });
    audio.addEventListener('error', function () { setPlaying(false); });

    audio.addEventListener('loadedmetadata', function () {
      if (timeTotal) timeTotal.textContent = fmt(audio.duration);
    });
    audio.addEventListener('timeupdate', function () {
      if (!dragging && audio.duration && progressInput) {
        progressInput.value = Math.round((audio.currentTime / audio.duration) * 1000);
      }
      if (timeCurrent) timeCurrent.textContent = fmt(audio.currentTime);
    });

    if (progressInput) {
      progressInput.addEventListener('input', function () {
        if (!audio.duration) return;
        dragging = true;
        if (timeCurrent) timeCurrent.textContent = fmt((Number(progressInput.value) / 1000) * audio.duration);
      });
      progressInput.addEventListener('change', function () {
        if (!audio.duration) return;
        audio.currentTime = (Number(progressInput.value) / 1000) * audio.duration;
        dragging = false;
      });
    }

    if (volumeInput) {
      volumeInput.addEventListener('input', function () {
        const v = Number(volumeInput.value) / 100;
        audio.volume = v;
        audio.muted = false;
        if (v > 0) lastVolume = v;
        if (volumeOn) volumeOn.classList.toggle('opacity-0', v === 0);
        if (volumeMuted) volumeMuted.classList.toggle('opacity-100', v === 0);
      });
    }
    if (volumeBtn) {
      volumeBtn.addEventListener('click', function () {
        audio.muted = !audio.muted;
        if (!audio.muted && audio.volume === 0) audio.volume = lastVolume;
        const muted = audio.muted || audio.volume === 0;
        if (volumeInput) volumeInput.value = muted ? 0 : Math.round((audio.volume || lastVolume) * 100);
        if (volumeOn) volumeOn.classList.toggle('opacity-0', muted);
        if (volumeMuted) volumeMuted.classList.toggle('opacity-100', muted);
      });
    }

    audio.volume = 0.7;
    if (playlist.length) loadTrack(0);
  })();

  /* ================= 图集：自动滚动 + 拖拽 + 点击放大 ================= */
  (function initGalleryMarquee() {
    const marquees = Array.prototype.slice.call(doc.querySelectorAll('.gallery-marquee'));
    const groups = [];
    marquees.forEach(function (mq) {
      const track = mq.querySelector('.gallery-track');
      if (!track) return;
      const cards = Array.prototype.slice.call(track.querySelectorAll('.gallery-card'));
      if (!cards.length) return;
      groups.push({
        mq: mq,
        track: track,
        cards: cards,
        dir: groups.length % 2 === 0 ? 1 : -1, // 两行方向相反
        offset: 0,
        velocity: 0,
        lastT: null,
        dragging: false,
        startX: 0,
        startOffset: 0,
        moveHistory: [],
        suppressClick: false,
        lastPointerType: 'mouse',
      });
    });
    if (!groups.length) return;

    const STANDARD_SPEED = 34;      // 标准速度 px/s
    let zoomed = false;
    let raf = null;
    groups.forEach(function (g) { g.velocity = STANDARD_SPEED * g.dir; });

    function halfWidth(g) {
      return Math.max(g.track.scrollWidth / 2 || 0, 1);
    }

    function normalize(g) {
      const h = halfWidth(g);
      while (g.offset > 0) g.offset -= h;
      while (g.offset < -h) g.offset += h;
    }

    function render(g) {
      g.track.style.transform = 'translate3d(' + g.offset + 'px,0,0)';
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      groups.forEach(function (g) {
        if (g.lastT == null) g.lastT = t;
        const dt = Math.min(0.05, (t - g.lastT) / 1000);
        g.lastT = t;
        if (!g.dragging && !zoomed) {
          // 从拖拽速度平滑过渡回该行的标准速度
          g.velocity += (STANDARD_SPEED * g.dir - g.velocity) * Math.min(1, dt * 2.2);
          g.offset += g.velocity * dt;
          normalize(g);
          render(g);
        }
      });
    }
    raf = requestAnimationFrame(frame);

    function measure() {
      // 图片加载后宽度会变化，重新校正位移范围
      groups.forEach(function (g) { normalize(g); });
    }
    window.addEventListener('resize', measure);
    if (doc.readyState === 'complete') setTimeout(measure, 200);
    else window.addEventListener('load', function () { setTimeout(measure, 200); });
    setTimeout(measure, 500);

    // ---- 拖拽（鼠标 / 触摸通用，每行独立互不影响） ----
    groups.forEach(function (g) {
      const mq = g.mq;
      mq.addEventListener('pointerdown', function (e) {
        g.lastPointerType = e.pointerType || 'mouse';
        g.dragging = true;
        g.suppressClick = false;
        g.startX = e.clientX;
        g.startOffset = g.offset;
        g.moveHistory = [{ t: performance.now(), x: e.clientX }];
        mq.classList.add('dragging');
        if (mq.setPointerCapture) {
          try { mq.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        }
      });

      mq.addEventListener('pointermove', function (e) {
        if (!g.dragging) return;
        const dx = e.clientX - g.startX;
        g.offset = g.startOffset + dx;
        normalize(g);
        render(g);
        g.moveHistory.push({ t: performance.now(), x: e.clientX });
        if (g.moveHistory.length > 12) g.moveHistory.shift();
        if (Math.abs(dx) > 6) g.suppressClick = true;
      });

      function endDrag() {
        if (!g.dragging) return;
        g.dragging = false;
        mq.classList.remove('dragging');
        // 用松开前一小段时间的移动计算释放速度，产生惯性
        const now = performance.now();
        const recent = g.moveHistory.filter(function (m) { return now - m.t < 120; });
        let v = 0;
        if (recent.length >= 2) {
          const first = recent[0];
          const last = recent[recent.length - 1];
          const dt = (last.t - first.t) / 1000;
          if (dt > 0) v = (last.x - first.x) / dt;
        }
        g.velocity = Math.max(-1200, Math.min(1200, v));
      }
      mq.addEventListener('pointerup', endDrag);
      mq.addEventListener('pointercancel', endDrag);
    });

    // ---- 放大：手机/触摸单击，电脑鼠标双击 ----
    function zoomFrom(card) {
      const img = card.querySelector('img');
      if (img) openLightbox(img.getAttribute('src'), img.getAttribute('alt'));
    }

    groups.forEach(function (g) {
      g.cards.forEach(function (card) {
        card.addEventListener('click', function () {
          if (g.suppressClick) return;
          if (g.lastPointerType !== 'mouse') zoomFrom(card);
        });
        card.addEventListener('dblclick', function (e) {
          e.preventDefault();
          if (g.lastPointerType === 'mouse') zoomFrom(card);
        });
      });
    });

    function openLightbox(src, alt) {
      if (zoomed) return;
      zoomed = true;
      groups.forEach(function (g) { g.velocity = 0; });
      const overlay = doc.createElement('div');
      overlay.className = 'gallery-lightbox';
      overlay.innerHTML =
        '<div class="gallery-lightbox-wrap">' +
        '<img src="' + src + '" alt="' + escapeHtml(alt || '') + '"/>' +
        '<button class="gallery-lightbox-close" aria-label="关闭">✕</button>' +
        '<div class="text-center mt-3 text-xs text-white/70 font-mono">' + escapeHtml(alt || '') + '</div>' +
        '</div>';
      doc.body.appendChild(overlay);

      function close() {
        if (!zoomed) return;
        zoomed = false;
        overlay.remove();
        groups.forEach(function (g) { g.lastT = null; });
      }
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) close();
      });
      overlay.querySelector('button').addEventListener('click', close);
      doc.addEventListener('keydown', function esc(e) {
        if (e.key === 'Escape') {
          close();
          doc.removeEventListener('keydown', esc);
        }
      });
    }
  })();

  /* ================= 文章：卡片 + 遮罩阅读器 + hash 路由 ================= */
  (function initArticles() {
    const list = doc.getElementById('article-list');
    const articles = CONFIG.articles || [];
    if (!list || !articles.length) return;

    function readingMinutes(html) {
      const text = String(html).replace(/<[^>]*>/g, ' ').trim();
      return Math.max(1, Math.round(text.length / 350));
    }

    function chips(tags) {
      return (tags || []).map(function (t) {
        return '<span class="px-2 py-0.5 rounded-full bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">' + escapeHtml(t) + '</span>';
      }).join('');
    }

    function renderCards() {
      list.innerHTML = articles.map(function (a) {
        const cover = a.cover
          ? '<img class="article-cover" src="' + a.cover + '" alt="' + escapeHtml(a.title) + '" loading="lazy"/>'
          : '';
        return (
          '<div class="article-card rounded-3xl backdrop-blur-md shadow-xl overflow-hidden" data-id="' + a.id + '">' +
          cover +
          '<div class="p-5 flex flex-col flex-1">' +
          '<div class="flex items-center gap-2 flex-wrap mb-2">' + chips(a.tags) + '</div>' +
          '<h3 class="text-base md:text-lg font-black text-slate-800 dark:text-white leading-snug">' + escapeHtml(a.title) + '</h3>' +
          '<p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5">' + escapeHtml(a.date) + ' · 约 ' + readingMinutes(a.content) + ' 分钟</p>' +
          '<p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2 flex-1">' + escapeHtml(a.summary) + '</p>' +
          '<div class="mt-3 text-xs font-bold text-indigo-500 dark:text-indigo-400">阅读全文 →</div>' +
          '</div>' +
          '</div>'
        );
      }).join('');
    }
    renderCards();

    let readerEl = null;
    let currentId = null;

    function openArticle(id) {
      const a = articles.filter(function (x) { return x.id === id; })[0];
      if (!a || readerEl) return;
      currentId = id;
      const overlay = doc.createElement('div');
      overlay.className = 'article-overlay';
      overlay.innerHTML =
        '<div class="article-panel">' +
        '<button class="article-close" aria-label="关闭">✕</button>' +
        (a.cover ? '<img class="article-hero" src="' + a.cover + '" alt="' + escapeHtml(a.title) + '"/>' : '') +
        '<div class="flex items-center gap-2 flex-wrap mb-3">' + chips(a.tags) + '</div>' +
        '<h1 class="text-xl md:text-2xl font-black text-slate-900 dark:text-white leading-snug pr-10">' + escapeHtml(a.title) + '</h1>' +
        '<div class="text-xs text-slate-500 dark:text-slate-400 mt-2 mb-6">' + escapeHtml(a.date) + ' · 约 ' + readingMinutes(a.content) + ' 分钟读完</div>' +
        '<div class="article-body">' + a.content + '</div>' +
        '</div>';
      doc.body.appendChild(overlay);
      readerEl = overlay;
      doc.body.style.overflow = 'hidden';
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeArticle();
      });
      overlay.querySelector('.article-close').addEventListener('click', closeArticle);
    }

    function closeArticle() {
      if (!readerEl) return;
      readerEl.remove();
      readerEl = null;
      currentId = null;
      doc.body.style.overflow = '';
      if (location.hash.indexOf('#/article/') === 0) history.back();
    }

    function parseHash() {
      const m = /^#\/article\/(\d+)$/.exec(location.hash);
      return m ? parseInt(m[1], 10) : null;
    }

    list.addEventListener('click', function (e) {
      const card = e.target.closest('.article-card');
      if (!card) return;
      location.hash = '#/article/' + card.getAttribute('data-id');
    });

    window.addEventListener('hashchange', function () {
      const id = parseHash();
      if (id != null) {
        if (currentId !== id) openArticle(id);
      } else {
        closeArticle();
      }
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && currentId != null) closeArticle();
    });

    // 直接带 #/article/x 打开时，等开屏结束后再弹出
    const initial = parseHash();
    if (initial != null) setTimeout(function () { openArticle(initial); }, 1500);
  })();

  /* ================= 日夜模式悬浮球（右下角） ================= */
  (function initThemeBall() {
    const ball = doc.getElementById('theme-ball');
    const sun = doc.getElementById('theme-sun');
    const moon = doc.getElementById('theme-moon');
    if (!ball) return;

    function paint() {
      // 深色模式显示月亮，浅色模式显示太阳
      if (sun) {
        sun.classList.toggle('opacity-100', !isDark);
        sun.classList.toggle('scale-100', !isDark);
        sun.classList.toggle('rotate-0', !isDark);
        sun.classList.toggle('opacity-0', isDark);
        sun.classList.toggle('scale-50', isDark);
        sun.classList.toggle('rotate-90', isDark);
      }
      if (moon) {
        moon.classList.toggle('opacity-100', isDark);
        moon.classList.toggle('scale-100', isDark);
        moon.classList.toggle('rotate-0', isDark);
        moon.classList.toggle('opacity-0', !isDark);
        moon.classList.toggle('scale-50', !isDark);
        moon.classList.toggle('rotate-90', !isDark);
      }
    }

    ball.addEventListener('click', function () {
      isDark = !isDark;
      applyTheme(true);
      paint();
    });
    paint();
  })();

  /* ================= 点击涟漪画布（仅桌面） ================= */
  (function initRipples() {
    const canvas = doc.getElementById('ripple-canvas');
    if (!canvas) return;
    if (!isDesktop()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let ripples = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function Particle(x, y) {
      this.x = x;
      this.y = y;
      this.r = 0;
      this.maxR = 60;
      this.opacity = 0.6;
      this.velocity = 2.5;
    }
    Particle.prototype.update = function () {
      this.r += this.velocity;
      this.velocity *= 0.96;
      this.opacity -= 0.015;
    };
    Particle.prototype.draw = function () {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(129, 140, 248, ' + this.opacity + ')';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(this.x, this.y, 0.5 * this.r, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgba(129, 140, 248, ' + (0.3 * this.opacity) + ')';
      ctx.fill();
    };

    doc.addEventListener('click', function (e) {
      ripples.push(new Particle(e.clientX, e.clientY));
    });

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(129, 140, 248, 0.5)';
      for (let i = 0; i < ripples.length; i++) {
        ripples[i].update();
        ripples[i].draw();
        if (ripples[i].opacity <= 0) {
          ripples.splice(i, 1);
          i--;
        }
      }
      requestAnimationFrame(loop);
    }
    loop();
  })();

})();
