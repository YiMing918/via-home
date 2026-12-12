// ==UserScript==
// @name         Via 美化全套
// @namespace    ym.via.techstyle
// @version      2.2.1
// @description  美化全套：全站暗色科技风（智能排除自带黑底的网站）+ 点击特效（波纹/飘字/爱心）+ 星星拖尾 + 樱花飘落 + 页面样式美化（选中霓虹、发光滚动条、输入框光圈、图片圆角微光、代码块）。安卓 Via 与 iPhone Safari（Userscripts）通用。
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  /* ===== 开关（true=开，false=关，改完保存、刷新网页生效） ===== */
  var DARK_TECH  = true;  // 全站暗色科技风（整页反色成深色，图片视频保持正常色；自带黑底的网站自动跳过）
  var EYE_CARE   = false;  // 护眼（暖色调）——已关（YM 不要护眼）
  var PAGE_STYLE = true;  // 页面样式美化（选中/滚动条/输入框/图片/按钮/代码块）
  var CLICK_FX   = true;  // 点击特效（点哪儿出波纹 + 飘字 + 爱心）
  var STAR_TRAIL = true;  // 星星拖尾（手指滑动时带小星星）
  var SAKURA     = true;  // 樱花飘落（页面上一直有花瓣慢慢飘）

  var OWN_PAGE = /(^|\.)yiming918\.github\.io$/.test(location.hostname);  // 自己的整页主页本身就是深色成品，不反色

  /* ---------- 滤镜（暗色/护眼）：单独一个 style，方便智能排除时调整 ---------- */
  function buildFilterCss(useDark) {
    var chain = [];
    if (useDark) chain.push('invert(1) hue-rotate(180deg) brightness(.94) contrast(.96)');
    if (EYE_CARE) chain.push('sepia(.30) brightness(.99)');
    var out = '';
    if (chain.length) out += 'html { filter: ' + chain.join(' ') + ' !important; }\n';
    if (useDark) out += 'img, video, canvas, picture, svg { filter: invert(1) hue-rotate(180deg) !important; }\n';
    return out;
  }
  var filterStyle = null;
  function injectFilter(useDark) {
    if (OWN_PAGE) useDark = false;
    if (!document.documentElement) return;
    if (!filterStyle) {
      filterStyle = document.createElement('style');
      filterStyle.id = 'via-filter-style';
      (document.head || document.documentElement).appendChild(filterStyle);
    }
    filterStyle.textContent = buildFilterCss(useDark);
  }

  /* ---------- 主样式 ---------- */
  var css = 'html { background: #05090f !important; }\n';

  if (PAGE_STYLE) {
    css += `
::selection { background: rgba(0,229,255,.85) !important; color: #02141c !important; }
::-webkit-scrollbar { width: 8px !important; height: 8px !important; }
::-webkit-scrollbar-track { background: rgba(10,25,40,.25) !important; }
::-webkit-scrollbar-thumb { background: linear-gradient(180deg,#00e5ff,#7c4dff) !important; border-radius: 8px !important; }
a { transition: text-shadow .18s ease !important; }
a:hover, a:active { text-shadow: 0 0 7px rgba(0,229,255,.85), 0 0 2px rgba(0,229,255,.9) !important; }
img, video { border-radius: 10px !important; box-shadow: 0 0 0 1px rgba(0,229,255,.28) !important; }
input, textarea, select { transition: box-shadow .18s ease, border-color .18s ease !important; }
input:focus, textarea:focus, select:focus {
  border-color: rgba(0,229,255,.75) !important;
  box-shadow: 0 0 0 2px rgba(0,229,255,.45), 0 0 14px rgba(0,229,255,.28) !important;
}
button, [role="button"], input[type="submit"], input[type="button"] { box-shadow: 0 0 8px rgba(0,229,255,.18) !important; }
blockquote { border-left: 3px solid rgba(0,229,255,.65) !important; background: rgba(0,229,255,.05) !important; }
`;
    if (!DARK_TECH) {
      css += `
pre { background:#08131f !important; color:#a5f3fc !important; border:1px solid rgba(0,229,255,.28) !important; border-radius:10px !important; }
pre code { background: transparent !important; color: inherit !important; }
code { background: rgba(0,229,255,.10) !important; border-radius: 5px !important; padding: 0 4px !important; }
`;
    }
  }

  /* ---------- 特效层样式 ---------- */
  css += `
#via-fx-layer { position: fixed !important; inset: 0 !important; pointer-events: none !important; z-index: 2147483647 !important; overflow: hidden !important; }
.via-ripple { position: absolute; border: 2px solid rgba(0,229,255,.9); border-radius: 50%; transform: translate(-50%,-50%); animation: viaRipple .65s ease-out forwards; }
@keyframes viaRipple { from { width: 12px; height: 12px; opacity: .95; } to { width: 96px; height: 96px; opacity: 0; } }
.via-float { position: absolute; transform: translate(-50%,-50%); font-weight: 700; pointer-events: none; animation: viaFloatUp .9s ease-out forwards; text-shadow: 0 0 8px rgba(0,229,255,.65); }
@keyframes viaFloatUp { from { opacity: 1; margin-top: 0; } to { opacity: 0; margin-top: -72px; } }
.via-star { position: absolute; transform: translate(-50%,-50%); color: #7df9ff; pointer-events: none; animation: viaStarFade .7s ease-out forwards; text-shadow: 0 0 6px rgba(0,229,255,.9); }
@keyframes viaStarFade { from { opacity: 1; } to { opacity: 0; margin-top: 16px; } }
.via-petal { position: absolute; top: -4vh; background: radial-gradient(circle at 30% 30%, #ffe3ee, #ff9ec4); border-radius: 80% 0 80% 0; opacity: .85; pointer-events: none; animation-name: viaSakuraFall; animation-timing-function: linear; animation-fill-mode: forwards; }
@keyframes viaSakuraFall {
  0% { transform: translate3d(0,-4vh,0) rotate(0deg); }
  50% { transform: translate3d(-4vw,50vh,0) rotate(170deg); }
  100% { transform: translate3d(5vw,106vh,0) rotate(330deg); }
}
`;

  function injectStyle() {
    if (document.getElementById('via-tech-style')) return;
    var s = document.createElement('style');
    s.id = 'via-tech-style';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  injectStyle();
  injectFilter(DARK_TECH);
  document.addEventListener('DOMContentLoaded', function () {
    injectStyle();
    injectFilter(DARK_TECH);
    smartSkipDarkSites();
  });

  /* ---------- 智能排除：网站本身就是黑底时，撤掉反色 ---------- */
  function pageIsDark() {
    function lum(rgb) {
      var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(rgb || '');
      if (!m) return null;
      if (m[4] !== undefined && parseFloat(m[4]) === 0) return null; // 透明不算
      return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255;
    }
    try {
      var b = lum(getComputedStyle(document.body).backgroundColor);
      if (b !== null) return b < 0.25;
      var h = lum(getComputedStyle(document.documentElement).backgroundColor);
      if (h !== null) return h < 0.25;
    } catch (e) {}
    return false;
  }
  var skipped = false;
  function smartSkipDarkSites() {
    if (!DARK_TECH || skipped) return;
    setTimeout(function () {
      if (pageIsDark()) {
        skipped = true;
        injectFilter(false);
      }
    }, 450);
  }

  /* ---------- 特效逻辑（只在主页面跑，iframe 里不重复） ---------- */
  if (window.self !== window.top) return;
  if (!CLICK_FX && !STAR_TRAIL && !SAKURA) return;

  function ready(fn) {
    if (document.body) fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var layer = document.createElement('div');
    layer.id = 'via-fx-layer';
    document.body.appendChild(layer);

    function trim(max) {
      while (layer.childElementCount > max) layer.removeChild(layer.firstChild);
    }
    function spawn(cls, x, y, size, text, color) {
      var el = document.createElement('span');
      el.className = cls;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      if (size) el.style.fontSize = size + 'px';
      if (color) el.style.color = color;
      if (text) el.textContent = text;
      layer.appendChild(el);
      return el;
    }

    if (CLICK_FX) {
      var glyphs = ['✦', '✧', '⚡', '❤', '✪', '科技', '未来', 'AI', 'CYBER', '✦'];
      var colors = ['#00e5ff', '#7c4dff', '#ff5da2', '#37ffb0', '#ffd166'];
      document.addEventListener('pointerdown', function (e) {
        var r = document.createElement('span');
        r.className = 'via-ripple';
        r.style.left = e.clientX + 'px';
        r.style.top = e.clientY + 'px';
        layer.appendChild(r);
        setTimeout(function () { r.remove(); }, 700);

        var g = glyphs[Math.floor(Math.random() * glyphs.length)];
        var f = spawn('via-float', e.clientX, e.clientY - 8, g.length > 1 ? 13 : 17, g,
                      colors[Math.floor(Math.random() * colors.length)]);
        setTimeout(function () { f.remove(); }, 950);
        trim(60);
      }, { passive: true });
    }

    if (STAR_TRAIL) {
      var last = 0;
      function trail(x, y) {
        var now = Date.now();
        if (now - last < 45) return;
        last = now;
        var st = spawn('via-star', x + (Math.random() * 16 - 8), y + (Math.random() * 16 - 8),
                       9 + Math.random() * 7, Math.random() < .25 ? '✧' : '✦');
        setTimeout(function () { st.remove(); }, 750);
        trim(70);
      }
      document.addEventListener('pointermove', function (e) { trail(e.clientX, e.clientY); }, { passive: true });
      document.addEventListener('touchmove', function (e) {
        if (e.touches && e.touches[0]) trail(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
    }

    if (SAKURA) {
      setInterval(function () {
        if (document.hidden) return;
        if (layer.querySelectorAll('.via-petal').length >= 10) return;
        var p = document.createElement('span');
        p.className = 'via-petal';
        var sz = 9 + Math.random() * 7;
        p.style.width = sz + 'px';
        p.style.height = sz + 'px';
        p.style.left = (Math.random() * 96) + 'vw';
        var dur = 6 + Math.random() * 5;
        p.style.animationDuration = dur + 's';
        layer.appendChild(p);
        setTimeout(function () { p.remove(); }, dur * 1000 + 300);
      }, 1000);
    }
  });
})();
