// ==UserScript==
// @name         Via 美化 · 点击烟花
// @namespace    ym.via.beautify
// @version      1.0.1
// @description  点屏幕哪里，哪里炸开一小朵彩色烟花（18 粒火花带重力散落）。不影响正常点击。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymFirework) return; window.__ymFirework = true;
  var c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482001;';
  document.documentElement.appendChild(c);
  var ctx = c.getContext('2d'), W, H, parts = [], running = false;
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  var COLORS = ['#ff5d5d', '#ffb84d', '#ffe74d', '#7dff6a', '#4dc9ff', '#b84dff', '#ff4dd2'];
  function boom(x, y) {
    var col = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (var i = 0; i < 18; i++) {
      var a = (Math.PI * 2 * i) / 18 + Math.random() * 0.3, v = 1.6 + Math.random() * 2.4;
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, col: col });
    }
    if (!running && !document.hidden) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(function (p) { return p.life > 0; });
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.022;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    // 没火花了（或页面切到后台）就停循环，不空转；切回前台还有火花就接着画
    if (parts.length && !document.hidden) requestAnimationFrame(loop);
    else { running = false; if (!parts.length) ctx.clearRect(0, 0, W, H); }
  }
  document.addEventListener('pointerdown', function (e) { boom(e.clientX, e.clientY); }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && parts.length && !running) { running = true; requestAnimationFrame(loop); }
  });
})();
