// ==UserScript==
// @name         Via 美化大全套 · 猫系套
// @namespace    ym.via.beautify.sets
// @version      1.0.0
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
    '@keyframes ymPaw{0%{transform:scale(.6) rotate(var(--r));opacity:0}15%{transform:scale(1) rotate(var(--r));opacity:.95}70%{opacity:.8}100%{transform:scale(1.05) rotate(var(--r)) translateY(-8px);opacity:0}}';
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
})();
