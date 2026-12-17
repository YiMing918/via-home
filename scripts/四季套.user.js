// ==UserScript==
// @name         Via 美化大全套 · 四季套
// @namespace    ym.via.beautify.sets
// @version      1.0.1
// @description  四季套：一个脚本管一年——按月份自动换：冬（12-2月）飘雪、春（3-5月）樱花瓣、夏（6-8月）上升气泡、秋（9-11月）落叶。到季节自己换，不用管。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymSetSeasons) return; window.__ymSetSeasons = true;
  var month = new Date().getMonth() + 1;
  // 冬季飘雪——同类只生效一个：和下雪单件谁先装谁生效
  var _m0 = new Date().getMonth() + 1;
  if ((_m0 === 12 || _m0 <= 2)) { if (window.ymSnowDone) return; window.ymSnowDone = true; }
  var season = (month === 12 || month <= 2) ? 'winter' : month <= 5 ? 'spring' : month <= 8 ? 'summer' : 'autumn';
  var CONF = {
    winter: { n: 60, col: '#ffffff', rMin: 1, rMax: 3.4, vyMin: 0.4, vyMax: 1.5, sway: 0.6, shape: 'circle', alpha: 0.9 },
    spring: { n: 26, col: '#ffb7c5', rMin: 3, rMax: 6, vyMin: 0.5, vyMax: 1.2, sway: 1.4, shape: 'petal', alpha: 0.85 },
    summer: { n: 22, col: '#aee7ff', rMin: 2, rMax: 5, vyMin: -1.1, vyMax: -0.4, sway: 0.5, shape: 'bubble', alpha: 0.5 },
    autumn: { n: 24, col: '#e8a04c', rMin: 3, rMax: 6, vyMin: 0.5, vyMax: 1.1, sway: 1.6, shape: 'leaf', alpha: 0.9 }
  }[season];
  var c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482000;';
  document.documentElement.appendChild(c);
  var ctx = c.getContext('2d'), W, H, ps = [];
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  function mk(init) {
    return {
      x: Math.random() * W,
      y: CONF.vyMin < 0 ? (init ? Math.random() * H : H + 10) : (init ? Math.random() * H : -10),
      r: CONF.rMin + Math.random() * (CONF.rMax - CONF.rMin),
      vy: CONF.vyMin + Math.random() * (CONF.vyMax - CONF.vyMin),
      p: Math.random() * 6.283, rot: Math.random() * 6.283
    };
  }
  for (var i = 0; i < CONF.n; i++) ps.push(mk(true));
  var running = false;
  function kick() { if (!running && !document.hidden) { running = true; requestAnimationFrame(loop); } }
  // 页面切到后台就停画、切回来继续，省电（粒子本身是持续效果，前台照常飘）
  document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
  function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = CONF.col; ctx.strokeStyle = CONF.col;
    ps.forEach(function (f, i) {
      f.y += f.vy; f.p += 0.012; f.x += Math.sin(f.p) * CONF.sway; f.rot += 0.01;
      var out = CONF.vyMin < 0 ? f.y < -12 : f.y > H + 12;
      if (out) ps[i] = f = mk(false);
      ctx.globalAlpha = CONF.alpha;
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
      if (CONF.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, f.r, 0, 7); ctx.fill(); }
      else if (CONF.shape === 'bubble') { ctx.beginPath(); ctx.arc(0, 0, f.r, 0, 7); ctx.stroke(); }
      else if (CONF.shape === 'petal') { ctx.beginPath(); ctx.ellipse(0, 0, f.r, f.r * 0.55, 0, 0, 7); ctx.fill(); }
      else { ctx.beginPath(); ctx.ellipse(0, 0, f.r * 0.6, f.r, 0, 0, 7); ctx.fill(); }
      ctx.restore();
    });
    ctx.globalAlpha = 1;
    if (!document.hidden) requestAnimationFrame(loop);
    else running = false;
  }
  kick();
})();
