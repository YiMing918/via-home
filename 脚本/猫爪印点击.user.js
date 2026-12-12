// ==UserScript==
// @name         Via 美化 · 猫爪印点击
// @namespace    ym.via.beautify
// @version      1.0.0
// @description  从猫系套里拆出来的单件版：点屏幕哪里，哪里落下一个粉色小猫爪印，停一下再慢慢淡掉，左右脚交替。和猫系套里的猫爪是同一个效果，只会生效一个，谁先装谁生效。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymPawSingle) return; window.__ymPawSingle = true;
  if (window.ymPawDone) return; // 已有猫爪在生效（比如猫系套），这个就不重复加了
  window.ymPawDone = true;
  var PAW = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="#f28bb4"><ellipse cx="50" cy="62" rx="20" ry="16"/><ellipse cx="24" cy="38" rx="9" ry="12" transform="rotate(-18 24 38)"/><ellipse cx="42" cy="28" rx="9" ry="12" transform="rotate(-6 42 28)"/><ellipse cx="60" cy="28" rx="9" ry="12" transform="rotate(6 60 28)"/><ellipse cx="77" cy="38" rx="9" ry="12" transform="rotate(18 77 38)"/></g></svg>');
  var st = document.createElement('style');
  st.textContent = '@keyframes ymPaw{0%{transform:scale(.6) rotate(var(--r));opacity:0}15%{transform:scale(1) rotate(var(--r));opacity:.95}70%{opacity:.8}100%{transform:scale(1.05) rotate(var(--r)) translateY(-8px);opacity:0}}';
  document.head.appendChild(st);
  var step = 0;
  document.addEventListener('pointerdown', function (e) {
    var p = document.createElement('div');
    var size = 30 + Math.random() * 10;
    p.style.cssText = 'position:fixed;left:' + (e.clientX - size / 2) + 'px;top:' + (e.clientY - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;' +
      'background:url("' + PAW + '") center/contain no-repeat;pointer-events:none;z-index:2147482001;--r:' + ((step++ % 2 ? -14 : 14) + (Math.random() * 10 - 5)) + 'deg;animation:ymPaw 1.4s ease-out forwards;';
    document.documentElement.appendChild(p);
    setTimeout(function () { p.remove(); }, 1450);
  }, { passive: true });
})();
