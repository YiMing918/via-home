// ==UserScript==
// @name         Via 美化 · 流星特效
// @namespace    ym.via.beautify
// @version      1.0.1
// @description  时不时有一颗流星斜划过屏幕，带一条渐渐变淡的尾巴。纯装饰，不挡点击、不挡滑动；和极光套里的流星是同款效果，装了极光套就不用再装这个。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymMeteor) return; window.__ymMeteor = true;
  var c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482000;';
  document.documentElement.appendChild(c);
  var ctx = c.getContext('2d'), W, H, meteors = [];
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  function spawn() {
    meteors.push({ x: Math.random() * W * 0.7 + W * 0.25, y: Math.random() * H * 0.25, vx: -(5 + Math.random() * 4), vy: 3 + Math.random() * 2, life: 1 });
  }
  var running = false;
  function kick() { if (!running && !document.hidden) { running = true; requestAnimationFrame(loop); } }
  setInterval(function () {
    if (document.hidden) return; // 页面切到后台就不生成、不画，省电
    if (Math.random() < 0.5 && meteors.length < 2) { spawn(); kick(); }
  }, 3500);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && meteors.length) kick(); });
  function loop() {
    ctx.clearRect(0, 0, W, H);
    meteors = meteors.filter(function (mt) { return mt.life > 0; });
    meteors.forEach(function (mt) {
      var g = ctx.createLinearGradient(mt.x, mt.y, mt.x - mt.vx * 12, mt.y - mt.vy * 12);
      g.addColorStop(0, 'rgba(255,255,255,' + 0.85 * mt.life + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(mt.x, mt.y); ctx.lineTo(mt.x - mt.vx * 12, mt.y - mt.vy * 12); ctx.stroke();
      mt.x += mt.vx; mt.y += mt.vy; mt.life -= 0.012;
    });
    // 没有流星在飞（或页面切到后台）就停下循环，不空转耗电；下一颗生成时再启动
    if (meteors.length && !document.hidden) requestAnimationFrame(loop);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }
})();
