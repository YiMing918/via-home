// ==UserScript==
// @name         Via 美化 · 阅读进度条
// @namespace    ym.via.beautify
// @version      1.0.1
// @description  屏幕最顶上加一条 3px 的细线，看长文章时读到哪儿它就走到哪儿，颜色是中性的蓝紫渐变。和页面精致化、极光套、莫兰迪套里的进度条是同类，只会生效一个，谁先装谁生效，不用操心装重了。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymReadBar) return; window.__ymReadBar = true;
  if (window.ymBarDone) return; // 已有别的进度条在生效，这个就不重复加了
  window.ymBarDone = true;
  var bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#4dc9ff,#7c5cff);z-index:2147482002;pointer-events:none;transition:width .08s linear;';
  document.documentElement.appendChild(bar);
  function upd() {
    var d = document.documentElement;
    var max = d.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  }
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd, { passive: true });
  upd(); // 装上先按当前滚动位置显示
})();
