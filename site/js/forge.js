/* CrimsonForge Interactive — brasas e faíscas (martelo em aço aquecido)
   Canvas atrás do topo da página. Respeita prefers-reduced-motion e pausa com a aba oculta. */
(function () {
  'use strict';

  var cv = document.getElementById('forge-canvas');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  if (!ctx) return;

  var host = cv.parentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var embers = [], sparks = [];
  var W = 0, H = 0, flash = 0, origin = { x: 0, y: 0 };
  var raf = null, strikeTimer = null, onScreen = true;

  function fit() {
    var r = host.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (Math.round(r.width) !== W || Math.round(r.height) !== H) {
      W = Math.round(r.width); H = Math.round(r.height);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var img = host.querySelector('img');
    if (img) {
      var ir = img.getBoundingClientRect();
      origin = { x: ir.left - r.left + ir.width * 0.5, y: ir.top - r.top + ir.height * 0.8 };
    } else {
      origin = { x: W * 0.7, y: H * 0.75 };
    }
  }

  function ember(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.25 + Math.random() * 0.7),
      r: 0.8 + Math.random() * 2.2,
      life: 1, decay: 0.0015 + Math.random() * 0.003,
      ph: Math.random() * 6.28
    };
  }

  function strike() {
    flash = 1;
    var n = 70 + Math.floor(Math.random() * 40), i;
    for (i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
      var sp = 3 + Math.random() * 9;
      sparks.push({
        x: origin.x, y: origin.y, px: origin.x, py: origin.y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 1, decay: 0.012 + Math.random() * 0.025
      });
    }
    for (i = 0; i < 10; i++) {
      var e = ember(false);
      e.x = origin.x + (Math.random() - 0.5) * 60; e.y = origin.y;
      e.vy = -(0.8 + Math.random() * 1.4); e.r = 1.5 + Math.random() * 2;
      embers.push(e);
    }
  }

  function color(t) {
    if (t > 0.7) return 'rgba(255,244,214,' + t + ')';
    if (t > 0.4) return 'rgba(255,176,82,' + t + ')';
    return 'rgba(224,64,56,' + t + ')';
  }

  function emberTarget() { return Math.max(24, Math.round(W / 22)); }

  function draw(time) {
    fit();
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    if (flash > 0) {
      var g0 = ctx.createRadialGradient(origin.x, origin.y, 0, origin.x, origin.y, 260);
      g0.addColorStop(0, 'rgba(255,190,120,' + 0.45 * flash + ')');
      g0.addColorStop(1, 'rgba(192,54,74,0)');
      ctx.fillStyle = g0;
      ctx.fillRect(origin.x - 260, origin.y - 260, 520, 520);
      flash -= 0.06;
    }

    for (var i = embers.length - 1; i >= 0; i--) {
      var e = embers[i];
      e.x += e.vx + Math.sin(time / 900 + e.ph) * 0.25;
      e.y += e.vy;
      e.life -= e.decay;
      if (e.life <= 0 || e.y < -10) { embers.splice(i, 1); continue; }
      var fl = 0.6 + 0.4 * Math.sin(time / 120 + e.ph * 3);
      var a = Math.min(1, e.life * 1.4) * fl;
      var g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 4);
      g.addColorStop(0, 'rgba(255,190,110,' + a + ')');
      g.addColorStop(0.35, 'rgba(232,80,60,' + a * 0.6 + ')');
      g.addColorStop(1, 'rgba(192,54,74,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 4, 0, 6.283); ctx.fill();
    }

    ctx.lineCap = 'round';
    for (var j = sparks.length - 1; j >= 0; j--) {
      var s = sparks[j];
      s.px = s.x; s.py = s.y;
      s.vy += 0.22; s.vx *= 0.985; s.vy *= 0.985;
      s.x += s.vx; s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0 || s.y > H + 20) { sparks.splice(j, 1); continue; }
      ctx.strokeStyle = color(s.life);
      ctx.lineWidth = 1 + s.life * 1.6;
      ctx.beginPath(); ctx.moveTo(s.px - s.vx, s.py - s.vy); ctx.lineTo(s.x, s.y); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';

    if (!reduce) {
      while (embers.length < emberTarget()) embers.push(ember(false));
      raf = requestAnimationFrame(draw);
    }
  }

  function loop() {
    if (!document.hidden && onScreen) strike();
    strikeTimer = setTimeout(loop, 2200 + Math.random() * 1600);
  }

  fit();
  for (var k = 0, n = emberTarget(); k < n; k++) embers.push(ember(true));

  if (reduce) { draw(0); return; }

  // Não gasta CPU quando o topo não está visível
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen && !raf) raf = requestAnimationFrame(draw);
      if (!onScreen && raf) { cancelAnimationFrame(raf); raf = null; }
    }).observe(host);
  }

  strikeTimer = setTimeout(loop, 700);
  raf = requestAnimationFrame(draw);
})();
