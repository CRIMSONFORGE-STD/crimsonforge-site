import { BED_HEIGHT, bedTop, createCoalBed } from './coalBed';

type Rgb = readonly [number, number, number];

interface Ember {
  x: number; y: number; vx: number; vy: number;
  /** 0 longe, 1 no plano da logo, 2 perto da câmera (fora de foco). */
  layer: 0 | 1 | 2;
  r: number; pace: number;
  /** Temperatura: 1 quase branca, 0 apagada; abaixo disso é cinza se desfazendo. */
  T: number; cool: number;
  rot: number; spin: number; ph: number; age: number;
}
interface Spark {
  x: number; y: number; vx: number; vy: number; life: number; decay: number;
}

const TAU = Math.PI * 2;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.75;

/* ---------- Cor pela temperatura: cinza, carmesim, laranja, quase branco ---------- */
const RAMP: readonly (readonly [number, Rgb])[] = [
  [0, [58, 44, 46]], [0.18, [110, 22, 30]], [0.38, [214, 48, 38]],
  [0.6, [255, 112, 40]], [0.82, [255, 186, 92]], [1, [255, 240, 206]],
];
const heatColor = (t: number): Rgb => {
  const i = Math.max(1, RAMP.findIndex(([stop]) => stop >= t));
  const [t0, a] = RAMP[i - 1]!;
  const [t1, b] = RAMP[i]!;
  const k = (t - t0) / (t1 - t0);
  const mix = (c: 0 | 1 | 2) => Math.round(a[c] + (b[c] - a[c]) * k);
  return [mix(0), mix(1), mix(2)];
};
const rgba = ([r, g, b]: Rgb, a: number) => `rgba(${r},${g},${b},${a})`;

const LEVELS = 16;
const level = (t: number) => Math.round(clamp(t) * (LEVELS - 1));

/** Brilhos prontos em imagens: mais leve do que criar um degradê por brasa a cada quadro. */
function createSprites() {
  const colors = Array.from({ length: LEVELS }, (_, i) => heatColor(i / (LEVELS - 1)));
  const radial = (stops: [number, string][]) => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    if (g) {
      const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      for (const [o, color] of stops) fill.addColorStop(o, color);
      g.fillStyle = fill;
      g.fillRect(0, 0, 64, 64);
    }
    return c;
  };
  return {
    core: colors.map((c) => rgba(c, 1)),
    glow: colors.map((c) => radial([[0, rgba(c, 0.95)], [0.16, rgba(c, 0.5)], [0.45, rgba(c, 0.13)], [1, rgba(c, 0)]])),
    blur: colors.map((c) => radial([[0, rgba(c, 0.5)], [0.6, rgba(c, 0.4)], [0.85, rgba(c, 0.14)], [1, rgba(c, 0)]])),
  };
}

/** Corrente de ar em redemoinhos: suave, contínua e sem se repetir. */
const air = (x: number, y: number, t: number): [number, number] => {
  const a = x * 0.006 + t * 0.25;
  const b = y * 0.008 - t * 0.2;
  const c = 0.7 * Math.cos(x * 0.013 - t * 0.4 + y * 0.011);
  return [-Math.sin(a) * Math.sin(b) + c, -Math.cos(a) * Math.cos(b) - c];
};

const sparkColor = (t: number) => {
  if (t > 0.7) return `rgba(255,244,214,${t})`;
  if (t > 0.4) return `rgba(255,176,82,${t})`;
  return `rgba(224,64,56,${t})`;
};

/**
 * Forja do topo: leito de carvão aceso na base, brasas que se soltam dele e faíscas da martelada.
 * As velocidades são por segundo, então o movimento é igual em telas de 60, 120 ou 144 Hz.
 * Devolve a função que encerra tudo.
 */
export function startForge(cv: HTMLCanvasElement, host: HTMLElement): () => void {
  const ctx = cv.getContext('2d');
  const bloom = document.createElement('canvas');
  const bloomCtx = bloom.getContext('2d');
  if (!ctx || !bloomCtx) return () => {};

  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const logo = host.querySelector('img');
  const copy = host.querySelector('.hero-copy');
  const sprites = createSprites();
  const embers: Ember[] = [];
  const sparks: Spark[] = [];
  let W = 0, H = 0, scale = 1;
  let origin = { x: 0, y: 0 };
  let text: { l: number; t: number; r: number; b: number } | null = null;
  let clock = 0, last = 0;
  let flash = 0, flare = 0, wave = 0, bedAlpha = 0, crackle = 1;
  let raf: number | null = null;
  let strikeTimer: number | undefined;
  let onScreen = true;

  const fit = () => {
    const r = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(r.width);
    const h = Math.round(r.height);
    if (w !== W || h !== H || cv.width !== Math.round(w * dpr)) {
      W = w;
      H = h;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = W < 600 ? 0.6 : 0.8;
    }
    if (logo) {
      const i = logo.getBoundingClientRect();
      origin = { x: i.left - r.left + i.width * 0.5, y: i.top - r.top + i.height * 0.8 };
    } else {
      origin = { x: W * 0.7, y: H * 0.75 };
    }
    if (copy) {
      const c = copy.getBoundingClientRect();
      text = { l: c.left - r.left - 10, t: c.top - r.top, r: c.right - r.left, b: c.bottom - r.top };
    }
  };

  /* ---------- Brasas ---------- */
  const addEmber = (x: number, y: number, boost = 0, extra: Partial<Ember> = {}) => {
    const d = Math.random();
    const layer = d < 0.4 ? 0 : d < 0.96 ? 1 : 2;
    embers.push({
      x, y, layer,
      vx: rand(-14, 14), vy: -rand(20, 60) - boost,
      r: layer === 0 ? rand(0.45, 0.85) : layer === 1 ? rand(0.8, 1.7) : rand(2.4, 3.8),
      pace: layer === 0 ? rand(0.5, 0.75) : layer === 1 ? rand(0.85, 1.2) : rand(1.35, 1.7),
      T: rand(0.82, 1), cool: rand(0.13, 0.3),
      rot: rand(0, TAU), spin: rand(-3, 3), ph: rand(0, 60), age: 0,
      ...extra,
    });
  };
  /** Um ponto qualquer na superfície do carvão, na posição horizontal `x`. */
  const bedY = (x: number) => H - bedTop((x - origin.x) / scale) * scale * rand(0.5, 1);
  const emberTarget = () => Math.max(34, Math.round(W / 10));

  const move = (dt: number) => {
    clock += dt;
    const wind = Math.sin(clock * 0.21) * 9 + Math.sin(clock * 0.53 + 2) * 6;
    const k = Math.min(1, dt * 2);
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i]!;
      const [ax, ay] = air(e.x, e.y, clock);
      const lift = e.T > 0.1 ? 22 + 74 * e.T : -9; // quente sobe; fria perde força e desce
      e.vx += ((wind + ax * 30) * e.pace - e.vx) * k;
      e.vy += ((ay * 20 - lift) * e.pace - e.vy) * k;
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.T -= e.cool * dt;
      e.age += dt;
      e.rot += e.spin * dt;
      if (e.T < -0.12 || e.y < -30 || e.x < -40 || e.x > W + 40) embers.splice(i, 1);
    }
    // estalos: de vez em quando um carvão solta um punhado de fagulhas
    crackle -= dt;
    if (crackle < 0) {
      crackle = rand(0.5, 1.9);
      const x = clamp(origin.x + gauss() * 330 * scale, 0, W);
      const y = bedY(x);
      const dir = rand(-60, 60);
      for (let i = 0, n = rand(3, 10); i < n; i++) {
        addEmber(x + rand(-3, 3), y, rand(60, 230), {
          layer: 1, r: rand(0.5, 1.3), vx: dir + rand(-50, 50), cool: rand(0.3, 0.75),
        });
      }
    }
    // nascem aos poucos, a maioria perto da logo
    if (embers.length < emberTarget() && Math.random() < dt * emberTarget() * 0.28) {
      const x = clamp(Math.random() < 0.72 ? origin.x + gauss() * 300 * scale : Math.random() * W, 0, W);
      addEmber(x, bedY(x), rand(0, 70));
    }
  };

  const drawEmbers = () => {
    for (const e of embers) {
      const pulse = 0.8 + 0.2 * Math.sin(clock * 5.3 + e.ph) * Math.sin(clock * 8.9 + e.ph * 2.3);
      let a = clamp(e.age / 0.7) * pulse * clamp(e.y / 70 + 0.15);
      // atrás do texto as brasas ficam discretas, para não atrapalhar a leitura
      if (text && e.x > text.l && e.x < text.r && e.y > text.t && e.y < text.b) a *= 0.45;

      if (e.T <= 0.1) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = a * clamp((e.T + 0.12) / 0.22) * 0.5;
        ctx.fillStyle = '#8b7376';
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.rot);
        ctx.fillRect(-e.r * 0.7, -e.r * 0.3, e.r * 1.4, e.r * 0.6);
        ctx.restore();
        continue;
      }

      ctx.globalCompositeOperation = 'lighter';
      if (e.layer === 2) {
        const s = e.r * 6.5;
        ctx.globalAlpha = a * 0.4 * clamp(e.T * 1.6);
        ctx.drawImage(sprites.blur[level(0.3 + e.T * 0.28)]!, e.x - s / 2, e.y - s / 2, s, s);
        continue;
      }
      // o halo fica laranja; só o miolo embranquece
      const s = e.r * (7 + 5 * e.T);
      ctx.globalAlpha = a * (e.layer ? 1 : 0.75);
      ctx.drawImage(sprites.glow[level(Math.min(0.66, e.T * (0.86 + 0.14 * pulse)))]!, e.x - s / 2, e.y - s / 2, s, s);
      const color = sprites.core[level(e.T + 0.16)]!;
      if (Math.hypot(e.vx, e.vy) > 30) {
        // em movimento: um risco curto, como o borrão de uma foto
        ctx.strokeStyle = color;
        ctx.lineWidth = e.r * 1.15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(e.x - e.vx * 0.04, e.y - e.vy * 0.04);
        ctx.lineTo(e.x, e.y);
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(e.x, e.y, e.r, e.r * 0.6, e.rot, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  /* ---------- Leito de carvão ---------- */
  const drawBed = (dt: number) => {
    flare = Math.max(0, flare - dt * 0.7);
    wave += dt * 560;

    // luz que o leito joga no ar
    const lum = 0.225 + 0.025 * Math.sin(clock * 0.95) + 0.2 * flare;
    ctx.globalCompositeOperation = 'lighter';
    ctx.save();
    ctx.translate(origin.x, H - 20 * scale);
    ctx.scale(Math.max(W * 0.5, 260), 230 * scale);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(226,80,36,${lum})`);
    g.addColorStop(0.35, `rgba(170,38,40,${lum * 0.45})`);
    g.addColorStop(0.7, `rgba(140,28,40,${lum * 0.12})`);
    g.addColorStop(1, 'rgba(140,28,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 1.1);
    ctx.restore();
    ctx.globalCompositeOperation = 'source-over';

    if (!bed?.ready()) return;
    bedAlpha = still ? 1 : Math.min(1, bedAlpha + dt * 1.6);
    const h = BED_HEIGHT * scale;
    const dpr = cv.width / W;
    const state = { ox: origin.x, scale, t: clock + 20, flare, wave, flash: Math.max(0, flash) };

    // primeiro só a luz, reduzida: vira o halo em volta das partes mais quentes
    const bw = Math.ceil(W / 7);
    const bh = Math.ceil(h / 7);
    if (bloom.width !== bw || bloom.height !== bh) {
      bloom.width = bw;
      bloom.height = bh;
    }
    bed.draw(W, h, dpr, state, true);
    bloomCtx.globalCompositeOperation = 'copy';
    bloomCtx.drawImage(bed.canvas, 0, 0, bw, bh);

    bed.draw(W, h, dpr, state, false);
    ctx.globalAlpha = bedAlpha;
    ctx.drawImage(bed.canvas, 0, H - h, W, h);

    // várias cópias deslocadas: desfoque suave em qualquer navegador
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.085 * bedAlpha;
    for (let n = 0; n < 10; n++) {
      const d = 3 + n * 2.6;
      ctx.drawImage(bloom, Math.cos(n * 2.4) * d - 6, H - h + Math.sin(n * 2.4) * d * 0.7 - 6 - n * 0.8, W + 12, h + 8);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };

  /* ---------- Martelada ---------- */
  const strike = () => {
    flash = 1;
    flare = 1;
    wave = 0;
    for (let i = 0, n = rand(70, 110); i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
      const sp = rand(3, 12);
      sparks.push({
        x: origin.x, y: origin.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 1, decay: rand(0.012, 0.037),
      });
    }
    // o golpe empurra o ar: as brasas próximas são sopradas e reacendem
    const reach = Math.min(420, W * 0.6);
    for (const e of embers) {
      const dx = e.x - origin.x;
      const dy = e.y - origin.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d > reach || e.T < 0.1) continue;
      const p = (1 - d / reach) ** 2;
      e.vx += (dx / d) * p * 340;
      e.vy += (dy / d) * p * 260 - p * 60;
      e.T = Math.min(1, e.T + p * 0.45);
    }
    for (let i = 0; i < 12; i++) {
      addEmber(origin.x + rand(-34, 34), origin.y + rand(-8, 8), rand(20, 110), { vx: rand(-90, 90) });
    }
    for (let i = 0; i < 18; i++) {
      const x = origin.x + gauss() * 150 * scale;
      addEmber(x, bedY(x), rand(60, 200));
    }
  };

  const drawSparks = (dt: number) => {
    const f = dt * 60; // os valores abaixo foram ajustados por quadro, a 60 Hz
    const drag = 0.985 ** f;
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]!;
      const px = s.x;
      const py = s.y;
      s.vx *= drag;
      s.vy = (s.vy + 0.22 * f) * drag;
      s.x += s.vx * f;
      s.y += s.vy * f;
      s.life -= s.decay * f;
      if (s.life <= 0 || s.y > H + 20) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = sparkColor(s.life);
      ctx.lineWidth = 1 + s.life * 1.6;
      ctx.beginPath();
      ctx.moveTo(px - s.vx, py - s.vy);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }
  };

  const paint = (dt: number) => {
    fit();
    if (W === 0 || H === 0) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    if (!still) move(dt);
    drawBed(dt);
    if (flash > 0) {
      const g = ctx.createRadialGradient(origin.x, origin.y, 0, origin.x, origin.y, 260);
      g.addColorStop(0, `rgba(255,190,120,${0.45 * flash})`);
      g.addColorStop(1, 'rgba(192,54,74,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = g;
      ctx.fillRect(origin.x - 260, origin.y - 260, 520, 520);
      flash -= dt * 3.6;
    }
    drawEmbers();
    drawSparks(dt);
    ctx.globalCompositeOperation = 'source-over';
  };

  const loop = (time: number) => {
    const dt = last ? Math.min(0.05, (time - last) / 1000) : 1 / 60;
    last = time;
    paint(dt);
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (raf !== null) return;
    last = 0;
    raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null;
  };
  const beat = () => {
    if (!document.hidden && onScreen) strike();
    strikeTimer = window.setTimeout(beat, rand(2200, 3800));
  };

  const bed = createCoalBed(() => {
    if (still) paint(0);
  });

  /** Refaz as brasas já espalhadas no ar, como se a forja estivesse acesa há alguns segundos. */
  const scatter = () => {
    fit();
    embers.length = 0;
    for (let i = 0; i < 300; i++) move(1 / 30);
  };
  scatter();

  // Movimento reduzido: uma imagem parada, refeita só quando o topo muda de tamanho
  if (still) {
    paint(0);
    const redraw = () => {
      scatter();
      paint(0);
    };
    const resize = 'ResizeObserver' in window ? new ResizeObserver(redraw) : null;
    resize?.observe(host);
    return () => {
      resize?.disconnect();
      bed?.dispose();
    };
  }

  const seen =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          onScreen = entries[entries.length - 1]?.isIntersecting ?? true;
          if (onScreen) play();
          else pause();
        })
      : null;
  seen?.observe(host);
  strikeTimer = window.setTimeout(beat, 700);
  play();

  return () => {
    seen?.disconnect();
    pause();
    window.clearTimeout(strikeTimer);
    bed?.dispose();
  };
}
