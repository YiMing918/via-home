// ==UserScript==
// @name         Via 美化 · 页面精致化（进度条+圆角阴影+细滚动条）
// @namespace    ym.via.beautify
// @version      1.0.1
// @description  三件套：①顶部阅读进度条，读多少走多少；②图片/视频/输入框/按钮统一圆角加淡阴影；③滚动条换成细窄半透明。对已是深色底的站不改背景，只加这三样。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymPolish) return; window.__ymPolish = true;
  // 1) 阅读进度条——同类只生效一个：谁先装谁生效（圆角和滚动条照常）
  if (!window.ymBarDone) {
    window.ymBarDone = true;
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#4dc9ff,#b84dff);z-index:2147482002;pointer-events:none;transition:width .08s linear;';
    document.documentElement.appendChild(bar);
    function upd() {
      var d = document.documentElement;
      var max = d.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
    }
    addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd, { passive: true });
    upd(); // 装上先按当前滚动位置显示
  }
  // 2) 圆角阴影 + 3) 细滚动条
  var st = document.createElement('style');
  st.textContent = [
    'img,video{border-radius:10px!important}',
    'input,textarea,select{border-radius:8px!important}',
    'button{border-radius:8px!important}',
    '::-webkit-scrollbar{width:5px!important;height:5px!important}',
    '::-webkit-scrollbar-thumb{background:rgba(140,140,160,.55)!important;border-radius:3px!important}',
    '::-webkit-scrollbar-track{background:transparent!important}'
  ].join('');
  document.head.appendChild(st);
})();
