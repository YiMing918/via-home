// ==UserScript==
// @name         Via 美化大全套 · 极光套
// @namespace    ym.via.beautify.sets
// @version      1.0.1
// @description  极光套：缓慢流动的极光光晕（紫/绿/蓝）+ 偶尔划过的流星 + 点击星尘小爆发 + 极光渐变阅读进度条。深色浅色站都搭，强度克制不晃眼。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  if (window.__ymSetAurora) return; window.__ymSetAurora = true;
  // 极光光晕层
  var glow = document.createElement('div');
  glow.style.cssText = 'position:fixed;inset:-20%;pointer-events:none;z-index:2147482000;opacity:.16;' +
    'background:radial-gradient(40% 35% at 25% 20%,#7c5cff 0%,transparent 70%),' +
    'radial-gradient(45% 40% at 75% 15%,#2ee6a8 0%,transparent 70%),' +
    'radial-gradient(50% 45% at 55% 85%,#37b6ff 0%,transparent 70%);' +
    'filter:blur(30px);animation:ymAurora 16s ease-in-out infinite alternate;';
  var st = document.createElement('style');
  st.textContent = '@keyframes ymAurora{from{transform:translate3d(-2%,-1%,0) scale(1)}to{transform:translate3d(2%,2%,0) scale(1.08)}}' +
    '::-webkit-scrollbar{width:5px!important;height:5px!important}::-webkit-scrollbar-thumb{background:rgba(124,92,255,.5)!important;border-radius:3px!important}';
  document.head.appendChild(st);
  document.documentElement.appendChild(glow);
  // 流星 + 点击星尘（共用一块画布）
  var c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482001;';
  document.documentElement.appendChild(c);
  var ctx = c.getContext('2d'), W, H, meteors = [], dust = [];
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  var COL = ['#7c5cff', '#2ee6a8', '#37b6ff', '#e6f7ff'];
  function spawnMeteor() {
    meteors.push({ x: Math.random() * W * 0.7 + W * 0.25, y: Math.random() * H * 0.25, vx: -(5 + Math.random() * 4), vy: 3 + Math.random() * 2, life: 1 });
  }
  var running = false;
  function kick() { if (!running && !document.hidden) { running = true; requestAnimationFrame(loop); } }
  setInterval(function () {
    if (document.hidden) return; // 页面切到后台就不生成、不画，省电
    if (Math.random() < 0.5 && meteors.length < 2) { spawnMeteor(); kick(); }
  }, 3500);
  // 切到后台：光晕动画也暂停（全屏模糊层一直动最耗电），切回来恢复
  document.addEventListener('visibilitychange', function () {
    glow.style.animationPlayState = document.hidden ? 'paused' : '';
    if (!document.hidden && (meteors.length || dust.length)) kick();
  });
  document.addEventListener('pointerdown', function (e) {
    for (var i = 0; i < 10; i++) {
      var a = Math.random() * 6.283, v = 0.8 + Math.random() * 1.8;
      dust.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, col: COL[i % 4] });
    }
    kick();
  }, { passive: true });
  function loop() {
    ctx.clearRect(0, 0, W, H);
    meteors = meteors.filter(function (m) { return m.life > 0; });
    meteors.forEach(function (m) {
      var g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
      g.addColorStop(0, 'rgba(255,255,255,' + 0.85 * m.life + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12); ctx.stroke();
      m.x += m.vx; m.y += m.vy; m.life -= 0.012;
    });
    dust = dust.filter(function (p) { return p.life > 0; });
    dust.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= 0.03;
      ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    // 没有流星和星尘（或页面切到后台）就停下循环，不空转耗电
    if ((meteors.length || dust.length) && !document.hidden) requestAnimationFrame(loop);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }
  // 阅读进度条（极光渐变）——同类只生效一个：谁先装谁生效
  if (!window.ymBarDone) {
    window.ymBarDone = true;
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0;z-index:2147482002;pointer-events:none;background:linear-gradient(90deg,#7c5cff,#2ee6a8,#37b6ff);';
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
