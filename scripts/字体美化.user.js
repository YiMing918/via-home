// ==UserScript==
// @name         Via 美化 · 字体美化
// @namespace    ym.via.beautify
// @version      1.0.0
// @description  让所有网页的字看起来更顺滑整齐：优先用苹方/思源黑体这套字体栈（手机里有哪个用哪个），再打开抗锯齿渲染。和任何特效都不打架，可以随便叠。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymFont) return; window.__ymFont = true;
  var st = document.createElement('style');
  st.textContent = [
    'body{font-family:"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Noto Sans SC","Microsoft YaHei",sans-serif!important;',
    '-webkit-font-smoothing:antialiased!important;text-rendering:optimizeLegibility!important}',
    'input,textarea,select,button{font-family:inherit}'
  ].join('');
  document.head.appendChild(st);
})();
