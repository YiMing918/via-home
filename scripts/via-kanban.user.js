// ==UserScript==
// @name         Via 看板娘
// @namespace    ym.via.kanban
// @version      1.0.1
// @description  网页右下角看板娘（Live2D），模型从公共 CDN 加载（上游脚本已固定版本，不随上游更新自动变化），需要联网。Via 与 iOS Userscripts 通用。
// @match        *://*/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  if (window.self !== window.top) return;
  if (window.__ymKanban) return; window.__ymKanban = true;
  var s = document.createElement('script');
  // 固定到上游 v0.9.2 对应的提交（85a1808），不再用浮动版本：
  // 上游或 CDN 那边改了代码，也不会自动跑到你的每个网页上。
  // 说明：这个 autoload 内部还会再加载它自己的模型文件，那部分由上游写死、本脚本管不到。
  s.src = 'https://fastly.jsdelivr.net/gh/stevenjoezhang/live2d-widget@85a18087db3d9ebe32c1ffddd3c934ed9d4b9ae7/autoload.js';
  s.charset = 'utf-8';
  (document.body || document.documentElement).appendChild(s);
})();
