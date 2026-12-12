// ==UserScript==
// @name         Via Greasyfork 美化
// @namespace    ym.via.gfstyle
// @version      1.0.0
// @description  Greasyfork 脚本列表圆角卡片化 + 细节优化。
// @match        *://greasyfork.org/*
// @match        *://*.greasyfork.org/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  var css = `
.script-list li, #script-list li {
  border-radius: 14px !important;
  margin-bottom: 10px !important;
  padding: 12px 16px !important;
  box-shadow: 0 1px 5px rgba(0,0,0,.10) !important;
  border: 1px solid rgba(0,229,255,.18) !important;
}
.script-list h2 a, #script-list h2 a { color: #0b7ea4 !important; }
.install-link, a.install-link {
  border-radius: 999px !important;
  box-shadow: 0 0 10px rgba(0,229,255,.35) !important;
}
`;
  function inject() {
    if (document.getElementById('via-gf-style')) return;
    var s = document.createElement('style');
    s.id = 'via-gf-style';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  inject();
  document.addEventListener('DOMContentLoaded', inject);
})();
