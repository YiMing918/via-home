// ==UserScript==
// @name         Via 美化大全套 · 莫兰迪套
// @namespace    ym.via.beautify.sets
// @version      1.0.1
// @description  莫兰迪套：不安特效，主打精致——莫兰迪粉灰配色点缀（选字高亮、链接悬停、滚动条）、图片圆角带柔光、文字渲染顺滑、阅读进度细线。安静耐看款。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymSetMorandi) return; window.__ymSetMorandi = true;
  var st = document.createElement('style');
  st.textContent = [
    '::selection{background:#cdb4db!important;color:#3d3142!important}',
    'img,video{border-radius:12px!important;box-shadow:0 4px 18px rgba(120,100,130,.18)!important}',
    'input,textarea,select,button{border-radius:10px!important}',
    'a:hover{color:#9d8189!important}',
    'body{-webkit-font-smoothing:antialiased!important;text-rendering:optimizeLegibility!important}',
    '::-webkit-scrollbar{width:5px!important;height:5px!important}',
    '::-webkit-scrollbar-thumb{background:rgba(157,129,137,.55)!important;border-radius:3px!important}',
    '::-webkit-scrollbar-track{background:transparent!important}'
  ].join('');
  document.head.appendChild(st);
  // 阅读进度细线——同类只生效一个：谁先装谁生效
  if (!window.ymBarDone) {
    window.ymBarDone = true;
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;top:0;left:0;height:2px;width:0;z-index:2147482002;pointer-events:none;background:linear-gradient(90deg,#b5838d,#cdb4db);';
    document.documentElement.appendChild(bar);
    function upd() {
      var d = document.documentElement, max = d.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
    }
    addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd, { passive: true });
    upd(); // 装上先按当前滚动位置显示，不等第一次滑动
  
  }
})();
