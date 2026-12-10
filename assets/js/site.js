/* =====================================================================
 * MuZiSama · 生活碎片
 * 交互脚本（零依赖）
 * 开屏 / 星空 / 花瓣 / 视差 / 音乐 / 图集灯箱 / 文章 / 主题 / 动效开关
 * ===================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var reducedByPref = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function motionOn() { return root.getAttribute('data-motion') !== 'off'; }
  function isTouch() { return window.matchMedia && window.matchMedia('(hover: none)').matches; }
  function isNarrow() { return window.innerWidth < 761; }

  /* 设备判断：沿用旧站的做法——屏幕宽高比 < 4:3（竖屏及更窄）算手机，
     宽高比 >= 4:3 算电脑。手机端不显示音乐播放器（见 site.css 的 data-device 规则）。 */
  function deviceType() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    if (!w || !h) return 'desktop';
    return (w / h) < 4 / 3 ? 'mobile' : 'desktop';
  }
  function applyDevice() {
    var type = deviceType();
    if (root.getAttribute('data-device') !== type) root.setAttribute('data-device', type);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------ Toast ------------------------------ */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2600);
  }

  function lockBody() {
    doc.body.classList.toggle('is-locked', !!$('.overlay'));
  }

  function trapFocus(container, onEscape) {
    var sel = 'a[href],button:not([disabled]),input:not([disabled]),textarea,select,[tabindex]:not([tabindex="-1"])';
    function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (onEscape) onEscape();
        return;
      }
      if (e.key !== 'Tab') return;
      var items = $$(sel, container).filter(function (n) { return n.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    doc.addEventListener('keydown', onKey, true);
    return function () { doc.removeEventListener('keydown', onKey, true); };
  }

  /* ------------------------------ 开屏 ------------------------------ */
  var splash = $('#splash');
  var splashDone = false;
  var splashCanvasLoop = null;

  function endSplash(instant) {
    if (splashDone) return;
    splashDone = true;
    if (splashCanvasLoop) splashCanvasLoop();
    doc.body.classList.remove('is-locked');
    var finish = function () {
      if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
      splash = null;
      if (location.hash.indexOf('#/article/') === 0) openFromHash();
    };
    try { sessionStorage.setItem('mz-splash', '1'); } catch (e) {}
    if (!splash) { finish(); return; }
    if (instant) { finish(); return; }
    splash.classList.add('is-leaving');
    splash.setAttribute('aria-hidden', 'true');
    setTimeout(finish, 720);
  }

  function initSplash() {
    var seen = false;
    try { seen = sessionStorage.getItem('mz-splash') === '1'; } catch (e) {}
    var skip = /[?&]nosplash=1/.test(location.search);
    if (!splash || seen || skip) {
      if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
      splash = null;
      splashDone = true;
      return;
    }

    doc.body.classList.add('is-locked');

    var bar = $('#splash-progress');
    var progress = 0;
    var loaded = false;
    var startedAt = performance.now();

    var progressTimer = setInterval(function () {
      progress = Math.min(88, progress + rand(2, 9));
      if (bar) bar.style.width = progress + '%';
    }, 170);

    function ready() {
      if (loaded) return;
      loaded = true;
      clearInterval(progressTimer);
      if (bar) bar.style.width = '100%';
      var wait = Math.max(0, 2200 - (performance.now() - startedAt));
      setTimeout(function () { if (!splashDone) endSplash(false); }, wait);
    }

    if (doc.readyState === 'complete') setTimeout(ready, 500);
    else window.addEventListener('load', ready);
    setTimeout(ready, 3200);

    doc.addEventListener('keydown', function (e) {
      if (!splashDone && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
        e.preventDefault();
        endSplash(false);
      }
    });

    if (!motionOn() || reducedByPref) return;

    /* 粒子向中心汇聚 */
    var canvas = $('#splash-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, cx = 0, cy = 0, maxR = 0;
    var parts = [];
    var raf = 0;
    var last = 0;

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h * 0.42;
      maxR = Math.max(w, h) * 0.62;
    }

    function spawn(p) {
      p.a = rand(0, Math.PI * 2);
      p.r = rand(maxR * 0.55, maxR);
      p.sp = rand(0.0015, 0.007);
      p.size = rand(0.7, 2.1);
      p.tint = Math.random();
      return p;
    }

    function build() {
      var n = isNarrow() ? 70 : 130;
      parts = [];
      for (var i = 0; i < n; i++) parts.push(spawn({}));
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (!last) last = t;
      var dt = Math.min(40, t - last) / 16.67;
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.a += p.sp * dt;
        p.r -= (0.55 + p.r * 0.0016) * dt;
        if (p.r < 58) { spawn(p); p.r = maxR; }
        var alpha = 0.15 + 0.75 * (1 - p.r / maxR);
        var x = cx + Math.cos(p.a) * p.r;
        var y = cy + Math.sin(p.a) * p.r * 0.92;
        ctx.beginPath();
        if (p.tint > 0.72) ctx.fillStyle = 'rgba(255, 178, 214, ' + alpha + ')';
        else if (p.tint > 0.4) ctx.fillStyle = 'rgba(190, 200, 255, ' + alpha + ')';
        else ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha + ')';
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resize();
    build();
    raf = requestAnimationFrame(frame);

    window.addEventListener('resize', function () { resize(); build(); });

    splashCanvasLoop = function () {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }

  /* ------------------------------ 背景轮播 ------------------------------ */
  function initScene() {
    var photos = $$('#scene-photos .scene-photo');
    if (!photos.length) return;

    var urls = photos.map(function (el) { return el.getAttribute('data-bg'); });
    var active = 0;
    var timer = null;

    function ensure(i) {
      var el = photos[i];
      if (!el.style.backgroundImage) el.style.backgroundImage = 'url("' + urls[i] + '")';
    }

    function next() {
      if (!motionOn()) return;
      var target = (active + 1) % photos.length;
      ensure(target);
      var pre = new Image();
      pre.onload = pre.onerror = function () {
        photos[active].classList.remove('is-active');
        photos[target].classList.add('is-active');
        active = target;
      };
      pre.src = urls[target];
    }

    function start() {
      stop();
      if (!motionOn()) return;
      timer = setInterval(next, 11000);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    start();
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) stop(); else start();
    });
    if (!isTouch() && motionOn()) {
      var scene = $('.scene-photos');
      var tx = 0, ty = 0, curx = 0, cury = 0, raf = 0;
      window.addEventListener('pointermove', function (e) {
        tx = (e.clientX / window.innerWidth - 0.5) * -18;
        ty = (e.clientY / window.innerHeight - 0.5) * -12;
        if (!raf) raf = requestAnimationFrame(step);
      }, { passive: true });

      function step() {
        raf = 0;
        if (!motionOn()) { scene.style.transform = ''; return; }
        curx += (tx - curx) * 0.06;
        cury += (ty - cury) * 0.06;
        scene.style.transform = 'translate3d(' + curx.toFixed(2) + 'px,' + cury.toFixed(2) + 'px,0)';
        if (Math.abs(tx - curx) > 0.1 || Math.abs(ty - cury) > 0.1) raf = requestAnimationFrame(step);
      }
    }
  }

  /* ------------------------------ 星空 / 花瓣 ------------------------------ */
  function initStars() {
    var canvas = $('#stars');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, stars = [], shots = [];
    var raf = 0, last = 0, nextShot = 4000, offDrawn = false;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      var n = isNarrow() ? 70 : 150;
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: rand(0.4, 1.5),
          a: rand(0.25, 0.9),
          ph: rand(0, Math.PI * 2),
          sp: rand(0.0006, 0.0022),
          big: Math.random() > 0.92,
        });
      }
    }

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        ctx.globalAlpha = s.a * 0.7;
        ctx.fillStyle = s.big ? '#ffe6f2' : '#dfe5ff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.big ? s.r * 1.8 : s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function spawnShot() {
      var fromTop = Math.random() > 0.35;
      shots.push({
        x: rand(w * 0.1, w * 0.85),
        y: fromTop ? rand(-40, h * 0.2) : rand(0, h * 0.3),
        vx: rand(-4.6, -2.2),
        vy: rand(2.2, 3.8),
        life: 1,
        len: rand(70, 150),
      });
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (doc.hidden) return;
      if (!motionOn()) {
        if (!offDrawn) { drawStatic(); offDrawn = true; }
        return;
      }
      if (offDrawn) { offDrawn = false; last = 0; }
      if (!last) last = t;
      var dt = Math.min(50, t - last) / 16.67;
      last = t;
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = s.big ? '#ffe6f2' : '#dfe5ff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.big ? s.r * 1.9 : s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (t > nextShot) {
        spawnShot();
        nextShot = t + rand(5200, 12000);
      }
      for (var j = shots.length - 1; j >= 0; j--) {
        var p = shots[j];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= 0.008 * dt;
        if (p.life <= 0 || p.x < -200 || p.y > h + 100) { shots.splice(j, 1); continue; }
        var g = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * (p.len / 4), p.y - p.vy * (p.len / 4));
        g.addColorStop(0, 'rgba(255,255,255,' + (0.85 * p.life) + ')');
        g.addColorStop(0.4, 'rgba(200,210,255,' + (0.45 * p.life) + ')');
        g.addColorStop(1, 'rgba(200,210,255,0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * (p.len / 4), p.y - p.vy * (p.len / 4));
        ctx.stroke();
      }
    }

    resize();
    drawStatic();
    raf = requestAnimationFrame(frame);

    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(resize, 180);
    });
    doc.addEventListener('visibilitychange', function () { last = 0; });
  }

  function initPetals() {
    var layer = $('#petals');
    if (!layer) return;
    var n = isNarrow() ? 9 : 16;
    var frag = doc.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var p = doc.createElement('span');
      p.className = 'petal';
      p.style.setProperty('--x', rand(2, 96).toFixed(2) + '%');
      p.style.setProperty('--s', rand(7, 13).toFixed(1) + 'px');
      p.style.setProperty('--dur', rand(15, 27).toFixed(1) + 's');
      p.style.setProperty('--delay', (-rand(0, 26)).toFixed(1) + 's');
      p.style.setProperty('--drift', rand(-80, 140).toFixed(0) + 'px');
      p.style.opacity = rand(0.35, 0.8).toFixed(2);
      frag.appendChild(p);
    }
    layer.appendChild(frag);
  }

  /* ------------------------------ 光标光晕 / 倾斜 ------------------------------ */
  function initPointerFX() {
    if (isTouch()) return;
    var glow = $('#cursor-glow');
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, shown = false;

    if (glow && motionOn()) {
      window.addEventListener('pointermove', function (e) {
        tx = e.clientX;
        ty = e.clientY;
        if (!shown) { shown = true; glow.style.opacity = '1'; cx = tx; cy = ty; }
        if (!raf) raf = requestAnimationFrame(step);
      }, { passive: true });

      function step() {
        raf = 0;
        cx += (tx - cx) * 0.14;
        cy += (ty - cy) * 0.14;
        glow.style.transform = 'translate3d(' + (cx - 230).toFixed(1) + 'px,' + (cy - 230).toFixed(1) + 'px,0)';
        if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) raf = requestAnimationFrame(step);
      }
    }

    var cards = $$('[data-tilt]');
    cards.forEach(function (card) {
      var rect = null;
      card.addEventListener('pointerenter', function () {
        if (!motionOn()) return;
        card.classList.add('is-tilting');
        rect = card.getBoundingClientRect();
      });
      card.addEventListener('pointermove', function (e) {
        if (!motionOn()) return;
        if (!rect) rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--ry', ((px - 0.5) * 5.2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - py) * 4.2).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        rect = null;
      });
    });

    $$('.panel').forEach(function (panel) {
      panel.addEventListener('pointermove', function (e) {
        var r = panel.getBoundingClientRect();
        panel.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        panel.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      });
    });
  }

  /* ------------------------------ 音乐播放器 ------------------------------ */
  var TRACKS = [
    { title: '迷星叫', artist: 'MyGO', cover: 'assets/img/player-cover-1.jpg', src: 'assets/music/song-1.mp3' },
    { title: '気鬱、白濁す', artist: '有刺无刺', cover: 'assets/img/player-cover-2.jpg', src: 'assets/music/song-2.mp3' },
  ];

  function initPlayer() {
    var player = $('#player');
    if (!player) return;

    var audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 0.7;

    var disc = $('#player-disc');
    var cover = $('#player-cover');
    var titleEl = $('#player-title');
    var artistEl = $('#player-artist');
    var badge = $('#player-badge');
    var playBtn = $('#player-play');
    var prevBtn = $('#player-prev');
    var nextBtn = $('#player-next');
    var progress = $('#player-progress');
    var curTime = $('#player-time-current');
    var totalTime = $('#player-time-total');
    var volume = $('#player-volume');
    var volumeBtn = $('#player-volume-btn');
    var viz = $('#player-visualizer');
    var listEl = $('#playlist');

    var index = 0;
    var playing = false;
    var dragging = false;
    var lastVolume = 0.7;
    var actx = null;
    var analyser = null;
    var freq = null;
    var bars = [];
    var level = [];
    /* 只有 http(s) 打开时才把 <audio> 接入 WebAudio，原因见下面 visFrame 的注释 */
    var graphOK = /^https?:$/.test(location.protocol);

    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
    }

    function fill(el, pct) {
      if (el) el.style.setProperty('--fill', clamp(pct, 0, 100).toFixed(1) + '%');
    }

    /* 声波条 */
    var barCount = isNarrow() ? 14 : 18;
    for (var i = 0; i < barCount; i++) {
      var b = doc.createElement('i');
      viz.appendChild(b);
      bars.push(b);
      level.push(0.08);
    }

    /* 播放列表 */
    TRACKS.forEach(function (t, i) {
      var li = doc.createElement('li');
      var btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'playlist-btn';
      btn.innerHTML = '<span class="no">0' + (i + 1) + '</span><span class="nm">' + escapeHtml(t.title) + '</span><span class="ar">' + escapeHtml(t.artist) + '</span>';
      btn.addEventListener('click', function () {
        if (i === index && playing) { pause(); return; }
        load(i, true);
      });
      li.appendChild(btn);
      listEl.appendChild(li);
    });
    var listBtns = $$('.playlist-btn', listEl);

    function paintList() {
      listBtns.forEach(function (b, i) { b.classList.toggle('is-active', i === index); });
    }

    function setPlaying(state) {
      playing = state;
      player.classList.toggle('is-playing', state);
      playBtn.setAttribute('aria-label', state ? '暂停' : '播放');
      badge.textContent = state ? '播放中' : '待播放';
      if (disc) disc.style.animationPlayState = state ? 'running' : 'paused';
    }

    function load(i, autoplay) {
      index = (i + TRACKS.length) % TRACKS.length;
      var t = TRACKS[index];
      audio.src = t.src;
      if (cover) cover.src = t.cover;
      if (titleEl) titleEl.textContent = t.title;
      if (artistEl) artistEl.textContent = t.artist;
      if (progress) { progress.value = 0; fill(progress, 0); }
      if (curTime) curTime.textContent = '00:00';
      if (totalTime) totalTime.textContent = '00:00';
      paintList();
      updateMediaSession(t);
      if (autoplay) play();
    }

    function ensureGraph() {
      if (!graphOK || actx || !audio) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        actx = new AC();
        var src = actx.createMediaElementSource(audio);
        analyser = actx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        src.connect(analyser);
        analyser.connect(actx.destination);
        freq = new Uint8Array(analyser.frequencyBinCount);
      } catch (e) {
        actx = null;
        analyser = null;
      }
    }

    function play() {
      ensureGraph();
      if (actx && actx.state === 'suspended') actx.resume().catch(function () {});
      var p = audio.play();
      if (p && p.catch) {
        p.catch(function () {
          setPlaying(false);
          toast('这首暂时播不了，检查一下音频文件');
        });
      }
    }

    function pause() { audio.pause(); }

    playBtn.addEventListener('click', function () {
      if (playing) pause();
      else play();
    });
    prevBtn.addEventListener('click', function () { load(index - 1, playing); });
    nextBtn.addEventListener('click', function () { load(index + 1, playing); });

    audio.addEventListener('play', function () { setPlaying(true); });
    audio.addEventListener('pause', function () { setPlaying(false); });
    audio.addEventListener('ended', function () { load(index + 1, true); });
    audio.addEventListener('error', function () {
      if (!audio.src) return;
      setPlaying(false);
      badge.textContent = 'ERROR';
    });
    audio.addEventListener('loadedmetadata', function () {
      if (totalTime) totalTime.textContent = fmt(audio.duration);
    });
    audio.addEventListener('timeupdate', function () {
      if (!dragging && audio.duration && progress) {
        progress.value = Math.round((audio.currentTime / audio.duration) * 1000);
        fill(progress, (audio.currentTime / audio.duration) * 100);
      }
      if (curTime) curTime.textContent = fmt(audio.currentTime);
    });

    progress.addEventListener('input', function () {
      if (!audio.duration) return;
      dragging = true;
      var pct = Number(progress.value) / 10;
      fill(progress, pct);
      if (curTime) curTime.textContent = fmt((pct / 100) * audio.duration);
    });
    progress.addEventListener('change', function () {
      if (!audio.duration) return;
      audio.currentTime = (Number(progress.value) / 1000) * audio.duration;
      dragging = false;
    });

    volume.addEventListener('input', function () {
      var v = Number(volume.value) / 100;
      audio.volume = v;
      audio.muted = false;
      if (v > 0) lastVolume = v;
      fill(volume, v * 100);
      player.classList.toggle('is-muted', v === 0 || audio.muted);
    });

    volumeBtn.addEventListener('click', function () {
      audio.muted = !audio.muted;
      if (!audio.muted && audio.volume === 0) audio.volume = lastVolume;
      var muted = audio.muted || audio.volume === 0;
      volume.value = muted ? 0 : Math.round((audio.volume || lastVolume) * 100);
      fill(volume, muted ? 0 : Number(volume.value));
      player.classList.toggle('is-muted', muted);
    });

    /* 可视化：降低 CPU，页面隐藏时跳过。
       注意：本地双击 index.html（file://）打开时页面是不透明源，把 <audio> 接进 WebAudio
       会被浏览器当成跨域音频，为了不让脚本把歌“抓走”，它会直接静音输出——表现就是
       “进度在走、没有声音、波形也不动”。所以 file:// 下不建音频图，改用合成波形，声音交给
       <audio> 自己播；http(s) 下才用真实频谱，且万一拿不到数据也会自动退回合成波形。 */
    function drawFromAnalyser() {
      analyser.getByteFrequencyData(freq);
      var usable = Math.max(4, Math.floor(freq.length * 0.7));
      for (var i = 0; i < bars.length; i++) {
        var s = Math.floor((i / bars.length) * usable);
        var e = Math.max(s + 1, Math.floor(((i + 1) / bars.length) * usable));
        var sum = 0;
        for (var j = s; j < e; j++) sum += freq[j];
        var target = Math.pow(sum / (e - s) / 255, 1.5);
        level[i] += (Math.max(0.05, target) - level[i]) * 0.26;
        bars[i].style.height = Math.round(clamp(level[i], 0.05, 1) * 100) + '%';
      }
      var peak = 0;
      for (var q = 0; q < freq.length; q++) if (freq[q] > peak) peak = freq[q];
      return peak;
    }

    function drawFake(t) {
      for (var i = 0; i < bars.length; i++) {
        var pos = i / bars.length;
        var tilt = 1 - pos * 0.52;
        var slow = Math.sin(t * (2.1 + i * 0.33) + i * 1.7) * 0.5 + 0.5;
        var fast = Math.sin(t * (7.4 + i * 0.61) + i * 0.8) * 0.5 + 0.5;
        var env = 0.5 + 0.5 * Math.sin(t * 1.13 + pos * 3.1);
        var target = (0.16 + (slow * 0.55 + fast * 0.45) * 0.8) * tilt * (0.6 + env * 0.4);
        target = clamp(target, 0.05, 1);
        level[i] += (target - level[i]) * 0.3;
        bars[i].style.height = Math.round(level[i] * 100) + '%';
      }
    }

    var useFake = !graphOK;
    var silenceWatch = 0;

    function visFrame() {
      requestAnimationFrame(visFrame);
      if (doc.hidden) return;
      var live = playing && !audio.paused && !audio.ended && audio.currentTime > 0;
      if (!live) {
        for (var k = 0; k < bars.length; k++) {
          level[k] += (0.05 - level[k]) * 0.08;
          bars[k].style.height = Math.round(level[k] * 100) + '%';
        }
        return;
      }
      if (!useFake && analyser && freq) {
        if (drawFromAnalyser() < 2) {
          if (++silenceWatch > 120) useFake = true;
        } else {
          silenceWatch = 0;
        }
        if (!useFake) return;
      }
      drawFake(audio.currentTime);
    }

    function updateMediaSession(t) {
      if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: t.title,
          artist: t.artist,
          album: 'MuZiSama',
          artwork: [{ src: t.cover, sizes: '512x512', type: 'image/jpeg' }],
        });
        navigator.mediaSession.setActionHandler('play', play);
        navigator.mediaSession.setActionHandler('pause', pause);
        navigator.mediaSession.setActionHandler('nexttrack', function () { load(index + 1, true); });
        navigator.mediaSession.setActionHandler('previoustrack', function () { load(index - 1, true); });
      } catch (e) {}
    }

    /* 初始化 */
    load(0, false);
    setPlaying(false);
    fill(volume, 70);
    volume.value = 70;
    audio.volume = 0.7;
    requestAnimationFrame(visFrame);

    /* 页面切回时恢复 AudioContext */
    doc.addEventListener('visibilitychange', function () {
      if (!doc.hidden && playing && actx && actx.state === 'suspended') actx.resume().catch(function () {});
    });
  }

  /* ------------------------------ 图集 ------------------------------ */
  var GALLERY = [
    { src: 'assets/img/gallery/g-01.jpg', title: '小蛮腰打个卡', tag: '旅行', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-02.jpg', title: '外滩排排坐', tag: '城市', w: 914, h: 600 },
    { src: 'assets/img/gallery/g-03.jpg', title: '红房子前的下午茶', tag: '日常', w: 800, h: 600 },
    { src: 'assets/img/gallery/g-04.jpg', title: '粉紫色的傍晚', tag: '天空', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-05.jpg', title: '杯面里探个头', tag: '吃', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-06.jpg', title: '排练室一角', tag: '音乐', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-07.jpg', title: '三只娃的夜游', tag: '夜景', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-08.jpg', title: '生日就点满一桌', tag: '生日', w: 800, h: 600 },
    { src: 'assets/img/gallery/g-09.jpg', title: '一人份牛肉饭', tag: '吃', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-10.jpg', title: '街机前的下午', tag: '游戏', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-11.jpg', title: '寿司配拉面', tag: '吃', w: 450, h: 600 },
    { src: 'assets/img/gallery/g-12.jpg', title: '等飞机飞过', tag: '旅行', w: 400, h: 600 },
    { src: 'assets/img/gallery/g-13.jpg', title: '隔着人群看大屏', tag: 'LIVE', w: 800, h: 600 },
    { src: 'assets/img/gallery/g-14.jpg', title: '石阶上晒会儿太阳', tag: '日常', w: 800, h: 600 },
    { src: 'assets/img/gallery/g-15.jpg', title: '有人在拍日落', tag: '天空', w: 800, h: 600 },
    { src: 'assets/img/gallery/g-16.jpg', title: '一桌都是肉', tag: '吃', w: 800, h: 600 },
  ];

  var lightboxState = { index: 0, open: false, release: null, lastFocus: null };

  function initGallery() {
    var rowA = $('#gallery-row-1');
    var rowB = $('#gallery-row-2');
    if (!rowA || !rowB) return;

    var rows = [];
    var rotations = [-1.8, 1.4, -1.1, 2.1, -2.3, 0.9, -0.6, 1.8, -1.5, 2.4, -0.9, 1.1, -2.1, 0.6, -1.3, 2.0];

    function makeCard(item, idx) {
      var card = doc.createElement('button');
      card.type = 'button';
      card.className = 'polaroid';
      card.style.setProperty('--rot', rotations[idx % rotations.length] + 'deg');
      card.setAttribute('aria-label', '查看大图：' + item.title);
      card.innerHTML =
        '<img src="' + item.src + '" alt="' + escapeHtml(item.title) + '"' +
        (item.w ? ' width="' + item.w + '" height="' + item.h + '"' : '') +
        ' decoding="async">' +
        '<span class="polaroid-cap"><span class="cap-title">' + escapeHtml(item.title) + '</span><span class="cap-tag">' + escapeHtml(item.tag) + '</span></span>';
      card.addEventListener('click', function () {
        if (card.dataset.dragged === '1') return;
        openLightbox(idx);
      });
      return card;
    }

    function fillRow(el, items, offset) {
      var frag = doc.createDocumentFragment();
      items.forEach(function (item, i) { frag.appendChild(makeCard(item, offset + i)); });
      /* 复制一份实现无缝滚动 */
      items.forEach(function (item, i) { frag.appendChild(makeCard(item, offset + i)); });
      el.appendChild(frag);
    }

    fillRow(rowA, GALLERY.slice(0, 8), 0);
    fillRow(rowB, GALLERY.slice(8, 16), 8);
    var mqA = rowA.parentElement;
    var mqB = rowB.parentElement;

    function setupRow(el, dir) {
      var track = el.querySelector('.marquee-track');
      var g = { el: el, track: track, dir: dir, offset: 0, vel: 0, dragging: false, startX: 0, startOffset: 0, suppress: false, last: 0, half: 1 };
      rows.push(g);

      function measure() {
        g.half = Math.max(1, track.scrollWidth / 2);
        normalize();
      }

      function normalize() {
        while (g.offset > 0) g.offset -= g.half;
        while (g.offset < -g.half) g.offset += g.half;
      }

      el.addEventListener('pointerdown', function (e) {
        g.dragging = true;
        g.suppress = false;
        g.startX = e.clientX;
        g.startOffset = g.offset;
        g.vel = 0;
        el.classList.add('is-dragging');
        if (el.setPointerCapture) { try { el.setPointerCapture(e.pointerId); } catch (err) {} }
      });
      el.addEventListener('pointermove', function (e) {
        if (!g.dragging) return;
        var dx = e.clientX - g.startX;
        g.offset = g.startOffset + dx;
        normalize();
        g.track.style.transform = 'translate3d(' + g.offset.toFixed(2) + 'px,0,0)';
        if (Math.abs(dx) > 6) g.suppress = true;
      });
      function endDrag(e) {
        if (!g.dragging) return;
        g.dragging = false;
        el.classList.remove('is-dragging');
        var endX = typeof e.clientX === 'number' ? e.clientX : g.startX;
        g.vel = g.suppress ? clamp(endX - g.startX, -900, 900) * 2 : 0;
        var cards = $$('.polaroid', el);
        cards.forEach(function (c) {
          if (g.suppress) {
            c.dataset.dragged = '1';
            setTimeout(function () { c.dataset.dragged = '0'; }, 50);
          }
        });
      }
      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
      el.addEventListener('pointerleave', function (e) { if (g.dragging) endDrag(e); });

      measure();
      window.addEventListener('load', function () { setTimeout(measure, 200); });
      window.addEventListener('resize', measure);
      setTimeout(measure, 600);
      g.measure = measure;
    }

    setupRow(mqA, 1);
    setupRow(mqB, -1);

    var speed = isNarrow() ? 18 : 30;
    var lastT = 0;

    function frame(t) {
      requestAnimationFrame(frame);
      if (!lastT) lastT = t;
      var dt = Math.min(50, t - lastT) / 1000;
      lastT = t;
      if (!motionOn() || lightboxState.open || doc.hidden) return;

      rows.forEach(function (g) {
        if (!g.dragging) {
          g.offset -= g.dir * speed * dt;
          if (Math.abs(g.vel) > 2) {
            g.offset += g.vel * dt;
            g.vel *= 0.92;
          }
          while (g.offset > 0) g.offset -= g.half;
          while (g.offset < -g.half) g.offset += g.half;
          g.track.style.transform = 'translate3d(' + g.offset.toFixed(2) + 'px,0,0)';
        }
      });
    }

    requestAnimationFrame(frame);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { rows.forEach(function (g) { g.measure(); }); });
  }

  /* ------------------------------ 灯箱 ------------------------------ */
  function openLightbox(index) {
    if (lightboxState.open) return;
    lightboxState.open = true;
    lightboxState.index = (index + GALLERY.length) % GALLERY.length;
    lightboxState.lastFocus = doc.activeElement;

    var overlay = doc.createElement('div');
    overlay.className = 'overlay lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '照片大图');
    overlay.innerHTML =
      '<div class="lb-count"></div>' +
      '<button class="icon-btn lb-close" type="button" aria-label="关闭">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button class="icon-btn lb-prev" type="button" aria-label="上一张">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="icon-btn lb-next" type="button" aria-label="下一张">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="lb-stage"><img class="lb-img" alt=""><div class="lb-caption"><span class="lb-tag"></span><span class="lb-title"></span></div></div>';
    doc.body.appendChild(overlay);
    lockBody();

    var img = $('.lb-img', overlay);
    var tag = $('.lb-tag', overlay);
    var title = $('.lb-title', overlay);
    var count = $('.lb-count', overlay);

    function render(dir) {
      var item = GALLERY[lightboxState.index];
      img.src = item.src;
      img.alt = item.title;
      tag.textContent = item.tag;
      title.textContent = item.title;
      count.textContent = String(lightboxState.index + 1).padStart(2, '0') + ' / ' + GALLERY.length;
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
      if (dir) {
        img.animate(
          [{ opacity: 0, transform: 'translateX(' + dir * 24 + 'px) scale(0.98)' }, { opacity: 1, transform: 'none' }],
          { duration: 320, easing: 'cubic-bezier(0.22,1,0.36,1)' }
        );
      }
      /* 预载相邻 */
      [1, -1].forEach(function (d) {
        var n = GALLERY[(lightboxState.index + d + GALLERY.length) % GALLERY.length];
        var pre = new Image();
        pre.src = n.src;
      });
    }

    function close() {
      if (!lightboxState.open) return;
      lightboxState.open = false;
      if (lightboxState.release) lightboxState.release();
      overlay.remove();
      lockBody();
      if (lightboxState.lastFocus && lightboxState.lastFocus.focus) lightboxState.lastFocus.focus();
    }

    function go(step) {
      lightboxState.index = (lightboxState.index + step + GALLERY.length) % GALLERY.length;
      render(step);
    }

    $('.lb-close', overlay).addEventListener('click', close);
    $('.lb-prev', overlay).addEventListener('click', function () { go(-1); });
    $('.lb-next', overlay).addEventListener('click', function () { go(1); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });

    var sx = 0, sy = 0, tracking = false;
    img.addEventListener('pointerdown', function (e) {
      tracking = true;
      sx = e.clientX;
      sy = e.clientY;
    });
    img.addEventListener('pointerup', function (e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - sx;
      var dy = e.clientY - sy;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) go(dx > 0 ? -1 : 1);
    });

    lightboxState.release = trapFocus(overlay, close);
    render(0);
    $('.lb-close', overlay).focus();
  }

  /* ------------------------------ 文章 ------------------------------ */
  var readerState = { open: false, release: null, lastFocus: null, slug: null };

  function articlesData() {
    var list = window.MUZI_ARTICLES;
    return Array.isArray(list) ? list : [];
  }

  function initArticles() {
    var listEl = $('#article-list');
    var articles = articlesData();
    var countEl = $('#article-count');
    if (!listEl) return;
    if (!articles.length) {
      var sec = $('#journal');
      if (sec) sec.style.display = 'none';
      return;
    }
    if (countEl) countEl.textContent = '共 ' + articles.length + ' 篇';

    var frag = doc.createDocumentFragment();
    articles.forEach(function (a) {
      var link = doc.createElement('a');
      link.className = 'article-card';
      link.href = '#/article/' + a.slug;
      link.setAttribute('aria-label', '阅读：' + a.title);
      link.innerHTML =
        '<span class="article-cover"><img src="' + a.cover + '" alt="' + escapeHtml(a.title) + '" decoding="async"></span>' +
        '<span class="article-inner">' +
        '<span class="article-tags">' + (a.tags || []).map(function (t) { return '<span class="tag-pill">' + escapeHtml(t) + '</span>'; }).join('') + '</span>' +
        '<span class="article-title">' + escapeHtml(a.title) + '</span>' +
        '<span class="article-meta">' + escapeHtml(a.date) + ' · 约 ' + a.minutes + ' 分钟</span>' +
        '<span class="article-summary">' + escapeHtml(a.summary) + '</span>' +
        '<span class="article-more">阅读全文 <span aria-hidden="true">→</span></span>' +
        '</span>';
      frag.appendChild(link);
    });
    listEl.appendChild(frag);

    var updated = window.MUZI_ARTICLES_UPDATED;
    var upEl = $('#site-updated');
    if (upEl && updated) upEl.textContent = updated.replace(/-/g, '.');
  }

  function findArticle(slug) {
    return articlesData().filter(function (a) { return a.slug === slug; })[0] || null;
  }

  function openArticle(slug) {
    var a = findArticle(slug);
    if (!a) return false;

    if (readerState.open) {
      renderReader(a);
      return true;
    }
    readerState.open = true;
    readerState.slug = slug;
    readerState.lastFocus = doc.activeElement;
    doc.title = a.title + ' · MuZiSama';

    var overlay = doc.createElement('div');
    overlay.className = 'overlay reader';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', a.title);
    overlay.innerHTML =
      '<div class="reader-panel">' +
      '<div class="reader-progress"><i></i></div>' +
      '<button class="icon-btn reader-close" type="button" aria-label="关闭文章">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="reader-scroll">' +
      '<div class="reader-hero"><img alt=""></div>' +
      '<div class="reader-content">' +
      '<div class="reader-tags"></div>' +
      '<h1 class="reader-title"></h1>' +
      '<p class="reader-meta"></p>' +
      '<div class="article-body"></div>' +
      '</div></div></div>';
    doc.body.appendChild(overlay);
    lockBody();

    var scroll = $('.reader-scroll', overlay);
    var bar = $('.reader-progress i', overlay);

    function close() {
      if (!readerState.open) return;
      readerState.open = false;
      readerState.slug = null;
      if (readerState.release) readerState.release();
      overlay.remove();
      lockBody();
      doc.title = 'MuZiSama · 生活碎片';
      if (location.hash.indexOf('#/article/') === 0) {
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
      }
      if (readerState.lastFocus && readerState.lastFocus.focus) readerState.lastFocus.focus();
    }

    function onScroll() {
      var max = scroll.scrollHeight - scroll.clientHeight;
      var pct = max > 0 ? (scroll.scrollTop / max) * 100 : 0;
      bar.style.width = clamp(pct, 0, 100) + '%';
    }
    scroll.addEventListener('scroll', onScroll, { passive: true });

    $('.reader-close', overlay).addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    readerState.release = trapFocus(overlay, close);
    renderReader(a);
    $('.reader-close', overlay).focus();
    onScroll();
    return true;
  }

  function renderReader(a) {
    var overlay = $('.reader');
    if (!overlay) return;
    var hero = $('.reader-hero', overlay);
    var img = $('.reader-hero img', overlay);
    if (a.cover) { hero.style.display = ''; img.src = a.cover; img.alt = a.title; }
    else hero.style.display = 'none';
    $('.reader-tags', overlay).innerHTML = (a.tags || []).map(function (t) {
      return '<span class="tag-pill">' + escapeHtml(t) + '</span>';
    }).join('');
    $('.reader-title', overlay).textContent = a.title;
    $('.reader-meta', overlay).textContent = a.date + ' · 约 ' + a.minutes + ' 分钟读完';
    $('.article-body', overlay).innerHTML = a.html;
    overlay.querySelector('.reader-scroll').scrollTop = 0;
    var bar = $('.reader-progress i', overlay);
    if (bar) bar.style.width = '0%';
  }

  function openFromHash() {
    var m = /^#\/article\/([\w-]+)$/.exec(location.hash);
    if (!m) return false;
    return openArticle(m[1]);
  }

  function initRouting() {
    window.addEventListener('hashchange', function () {
      var m = /^#\/article\/([\w-]+)$/.exec(location.hash);
      if (m) {
        if (!splashDone) return;
        openArticle(m[1]);
      } else if (readerState.open) {
        var closeBtn = $('.reader .reader-close');
        if (closeBtn) closeBtn.click();
      }
    });
  }

  /* ------------------------------ 状态 / 主题 / 动效 ------------------------------ */
  function initStatus() {
    var clock = $('#site-clock');
    var uptime = $('#site-uptime');
    var year = $('#year');
    var launch = new Date('2026-03-23T00:00:00+08:00').getTime();
    if (year) year.textContent = String(new Date().getFullYear());

    function tick() {
      var now = new Date();
      if (clock) {
        clock.textContent = now.toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }
      if (uptime) {
        var days = Math.max(0, Math.floor((now.getTime() - launch) / 86400000));
        uptime.textContent = String(days);
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  function initTheme() {
    var btn = $('#theme-btn');
    var meta = doc.querySelector('meta[name="theme-color"]');
    function sync() {
      var dark = root.getAttribute('data-theme') !== 'light';
      if (meta) meta.setAttribute('content', dark ? '#05060f' : '#f6f3ff');
      if (btn) btn.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    }
    sync();
    if (btn) {
      btn.addEventListener('click', function () {
        var dark = root.getAttribute('data-theme') !== 'light';
        root.setAttribute('data-theme', dark ? 'light' : 'dark');
        try { localStorage.setItem('mz-theme-2', dark ? 'light' : 'dark'); } catch (e) {}
        sync();
      });
    }
  }

  /* ------------------------------ 设备类型 ------------------------------ */
  function initDevice() {
    applyDevice();
    var raf = 0;
    function onResize() {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; applyDevice(); });
    }
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
  }

  /* ------------------------------ 进场 ------------------------------ */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------ 启动 ------------------------------ */
  initDevice();
  initSplash();
  initScene();
  initStars();
  initPetals();
  initPointerFX();
  initPlayer();
  initGallery();
  initArticles();
  initStatus();
  initTheme();
  initReveal();
  initRouting();

  if (splashDone) {
    doc.body.classList.remove('is-locked');
    openFromHash();
  }
})();
