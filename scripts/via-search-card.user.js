// ==UserScript==
// @name         Via 搜索卡片美化
// @namespace    ym.via.searchcard
// @version      1.0.0
// @description  百度 / Bing / Google 搜索结果卡片化：每条结果变成圆角卡片，带阴影和间距（思路同 NetClean 的搜索美化）。
// @match        *://www.google.com/search*
// @match        *://www.google.com.hk/search*
// @match        *://www.google.co.jp/search*
// @match        *://www.google.com.tw/search*
// @match        *://www.baidu.com/s*
// @match        *://m.baidu.com/s*
// @match        *://www.bing.com/search*
// @match        *://cn.bing.com/search*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  var css = `
/* Google */
#search .g, #rso .g {
  background: #ffffff !important; border-radius: 16px !important;
  padding: 16px 20px !important; margin-bottom: 14px !important;
  box-shadow: 0 1px 6px rgba(32,33,36,.14) !important;
}
/* 百度（电脑版结果列） */
#content_left .result, #content_left .result-op {
  background: #ffffff !important; border-radius: 14px !important;
  padding: 14px 18px !important; margin-bottom: 14px !important;
  box-shadow: 0 1px 6px rgba(0,0,0,.10) !important;
}
/* 百度（手机版容器微调） */
#results .c-container { border-radius: 14px !important; }
/* Bing */
.b_algo {
  background: #ffffff !important; border-radius: 14px !important;
  padding: 16px 20px !important; margin-bottom: 14px !important;
  box-shadow: 0 1px 6px rgba(0,0,0,.10) !important;
  list-style: none !important;
}
`;
  function inject() {
    if (document.getElementById('via-search-card')) return;
    var s = document.createElement('style');
    s.id = 'via-search-card';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  inject();
  document.addEventListener('DOMContentLoaded', inject);
})();
