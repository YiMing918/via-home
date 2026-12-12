// ==UserScript==
// @name         Via 看板娘
// @namespace    ym.via.kanban
// @version      1.0.0
// @description  网页右下角看板娘（Live2D），模型从公共 CDN 加载，需要联网。Via 与 iOS Userscripts 通用。
// @match        *://*/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  if (window.self !== window.top) return;
  var s = document.createElement('script');
  s.src = 'https://fastly.jsdelivr.net/gh/stevenjoezhang/live2d-widget@latest/autoload.js';
  s.charset = 'utf-8';
  document.body.appendChild(s);
})();
