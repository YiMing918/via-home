// ==UserScript==
// @name         Via 美化 · 下雪特效
// @namespace    ym.via.beautify
// @version      1.0.1
// @description  全屏飘雪，雪花大小和速度随机，带轻微左右摇摆；不挡点击、不挡滑动。和樱花特效是姐妹款，二选一开。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymSnow) return; window.__ymSnow = true;
  if (window.ymSnowDone) return; window.ymSnowDone = true; // 飘雪同类只生效一个（四季套冬季同理）
  var N = 70; // 雪花数量，手机上 70 片不卡
  var c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482000;';
  document.documentElement.appendChild(c);
  var ctx = c.getContext('2d'), W, H, flakes = [];
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  function mk(init) {
    return { x: Math.random() * W, y: init ? Math.random() * H : -10, r: 1 + Math.random() * 2.6, s: 0.4 + Math.random() * 1.1, p: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.55 };
  }
  for (var i = 0; i < N; i++) flakes.push(mk(true));
  var running = false;
  function kick() { if (!running && !document.hidden) { running = true; requestAnimationFrame(loop); } }
  // 页面切到后台就停画、切回来继续，省电（雪本身是持续效果，前台照常飘）
  document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
  function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    flakes.forEach(function (f, i) {
      f.y += f.s; f.p += 0.01; f.x += Math.sin(f.p) * 0.6;
      if (f.y > H + 10) flakes[i] = mk(false);
      ctx.globalAlpha = f.a;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (!document.hidden) requestAnimationFrame(loop);
    else running = false;
  }
  kick();
})();
