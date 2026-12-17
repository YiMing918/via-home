// ==UserScript==
// @name         Via 美化大全套 · 猫系套
// @namespace    ym.via.beautify.sets
// @version      1.0.1
// @description  猫系套：点屏幕落一个小猫爪印、慢慢淡掉；滑动时偶尔飘过小气泡；图片按钮大圆角，暖粉色滚动条。暖乎乎的日常款。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymSetCat) return; window.__ymSetCat = true;
  var PAW = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="#f28bb4"><ellipse cx="50" cy="62" rx="20" ry="16"/><ellipse cx="24" cy="38" rx="9" ry="12" transform="rotate(-18 24 38)"/><ellipse cx="42" cy="28" rx="9" ry="12" transform="rotate(-6 42 28)"/><ellipse cx="60" cy="28" rx="9" ry="12" transform="rotate(6 60 28)"/><ellipse cx="77" cy="38" rx="9" ry="12" transform="rotate(18 77 38)"/></g></svg>');
  var st = document.createElement('style');
  st.textContent = 'img,video{border-radius:14px!important}button,input,textarea,select{border-radius:12px!important}' +
    '::-webkit-scrollbar{width:6px!important;height:6px!important}::-webkit-scrollbar-thumb{background:rgba(242,139,180,.55)!important;border-radius:3px!important}' +
    '@keyframes ymPaw{0%{transform:scale(.6) rotate(var(--r));opacity:0}15%{transform:scale(1) rotate(var(--r));opacity:.95}70%{opacity:.8}100%{transform:scale(1.05) rotate(var(--r)) translateY(-8px);opacity:0}}' +
    '@keyframes ymBubble{0%{transform:translateY(0) scale(.7);opacity:0}18%{opacity:.75}100%{transform:translateY(-90px) scale(1.05);opacity:0}}';
  document.head.appendChild(st);
  var step = 0;
  // 猫爪印——同类只生效一个：猫系套和猫爪印单件谁先装谁生效
  if (!window.ymPawDone) {
    window.ymPawDone = true;
    document.addEventListener('pointerdown', function (e) {
    var p = document.createElement('div');
    var size = 30 + Math.random() * 10;
    p.style.cssText = 'position:fixed;left:' + (e.clientX - size / 2) + 'px;top:' + (e.clientY - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;' +
      'background:url("' + PAW + '") center/contain no-repeat;pointer-events:none;z-index:2147482001;--r:' + ((step++ % 2 ? -14 : 14) + (Math.random() * 10 - 5)) + 'deg;animation:ymPaw 1.4s ease-out forwards;';
    document.documentElement.appendChild(p);
    setTimeout(function () { p.remove(); }, 1450);
    }, { passive: true });
  }
  // 滑动时偶尔飘过小气泡（说明里写了这个效果，代码补上）：
  // 节流 + 概率触发 + 同屏上限，滑动再快也不会刷屏或卡顿
  var lastBubble = 0, liveBubbles = 0;
  addEventListener('scroll', function () {
    var now = Date.now();
    if (document.hidden || now - lastBubble < 900 || liveBubbles >= 6) return;
    if (Math.random() > 0.45) return;
    lastBubble = now; liveBubbles++;
    var size = 12 + Math.random() * 16;
    var b = document.createElement('div');
    b.style.cssText = 'position:fixed;left:' + (8 + Math.random() * 84) + 'vw;top:' + (55 + Math.random() * 30) + 'vh;' +
      'width:' + size + 'px;height:' + size + 'px;border-radius:50%;pointer-events:none;z-index:2147482000;' +
      'background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.95),rgba(242,139,180,.28) 55%,rgba(242,139,180,.10));' +
      'border:1px solid rgba(242,139,180,.45);animation:ymBubble 2.2s ease-out forwards;';
    document.documentElement.appendChild(b);
    setTimeout(function () { b.remove(); liveBubbles--; }, 2250);
  }, { passive: true });
})();
