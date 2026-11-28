"use client";

import { useEffect, useRef } from "react";

// Dense → sparse. Clouds are drawn from this ramp in black on white.
const RAMP = " .,:;-=+*x#%@";
// Light, airy glyphs the cursor scatters through the clouds.
const SPARKS = "·.:+*'`°";
const CELL_W = 9;
const CELL_H = 15;
const TRAIL_LIFE = 900; // ms
const CURSOR_RADIUS = 90; // px

// Small seeded value noise, enough for soft drifting clouds.
function makeNoise(seed = 7) {
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  let s = seed;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const fade = (t: number) => t * t * (3 - 2 * t);
  const hash = (x: number, y: number, z: number) => perm[(perm[(perm[x & 255] + y) & 255] + z) & 255] / 255;
  return (x: number, y: number, z: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
    return lerp(
      lerp(lerp(c(0, 0, 0), c(1, 0, 0), xf), lerp(c(0, 1, 0), c(1, 1, 0), xf), yf),
      lerp(lerp(c(0, 0, 1), c(1, 0, 1), xf), lerp(c(0, 1, 1), c(1, 1, 1), xf), yf),
      zf,
    );
  };
}

export default function AsciiClouds({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noise = makeNoise();
    const trail: { x: number; y: number; t: number }[] = [];
    let cols = 0, rows = 0, width = 0, height = 0;
    let raf = 0, last = 0, running = true;
    const start = performance.now();

    // Cumulus clouds: each is a cluster of round puffs on a flat base.
    let seed = 11;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const layout: [number, number, number][] = [
      // [x fraction, base y fraction, size]
      [0.08, 0.2, 1.1], [0.62, 0.14, 1.35], [0.38, 0.3, 0.7], [0.9, 0.4, 0.9],
      [0.02, 0.58, 0.85], [0.24, 0.9, 1.4], [0.7, 0.86, 1.2], [0.5, 0.66, 0.6],
    ];
    const clouds = layout.map(([fx, fy, size]) => {
      const n = 6 + Math.floor(rand() * 4);
      const puffs = Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1) - 0.5; // -0.5..0.5 along the base
        const r = (0.42 + rand() * 0.24) * (1 - Math.abs(u) * 1.0);
        return { ox: u * 1.25 + (rand() - 0.5) * 0.14, oy: -r * (0.6 + rand() * 0.5), r };
      });
      return { fx, fy, size, puffs, speed: 4 + rand() * 6 };
    });

    const fbm = (x: number, y: number, z: number) => {
      let v = 0, amp = 0.55, f = 1;
      for (let o = 0; o < 4; o++) { v += amp * noise(x * f, y * f, z * f); f *= 2.03; amp *= 0.5; }
      return v;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `500 ${CELL_H - 3}px ui-monospace, "SF Mono", Menlo, monospace`;
      ctx.textBaseline = "top";
      cols = Math.ceil(width / CELL_W) + 1;
      rows = Math.ceil(height / CELL_H) + 1;
    };

    // Grey levels bucketed so we only switch fillStyle a few times per frame.
    const LEVELS = 6;
    const buckets: string[][] = Array.from({ length: LEVELS }, () => []);
    const bucketPos: number[][] = Array.from({ length: LEVELS }, () => []);
    const sparkBuckets: { ch: string; x: number; y: number; a: number }[] = [];

    const draw = (now: number) => {
      const t = reduceMotion ? 0 : (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < LEVELS; i++) { buckets[i].length = 0; bucketPos[i].length = 0; }
      sparkBuckets.length = 0;

      while (trail.length && now - trail[0].t > TRAIL_LIFE) trail.shift();

      const cx = width / 2, cy = height / 2;
      const clearW = Math.min(width * 0.36, 380), clearH = Math.min(height * 0.24, 190);
      const r2 = CURSOR_RADIUS * CURSOR_RADIUS;

      for (let row = 0; row < rows; row++) {
        const y = row * CELL_H;
        for (let col = 0; col < cols; col++) {
          const x = col * CELL_W;

          // Cursor influence: strongest at the newest trail points.
          let touch = 0;
          for (let k = 0; k < trail.length; k++) {
            const p = trail[k];
            const dx = x - p.x, dy = y - p.y;
            const d2 = dx * dx + dy * dy;
            if (d2 > r2) continue;
            const life = 1 - (now - p.t) / TRAIL_LIFE;
            touch = Math.max(touch, (1 - d2 / r2) * life);
          }

          // Clouds: soft union of puffs, flat bottoms, fluffy noisy edges.
          let d = 0;
          for (const c of clouds) {
            const scale = c.size * Math.min(170, width * 0.14);
            const span = width + scale * 4;
            const bx = ((c.fx * span + t * c.speed) % span) - scale * 2;
            const by = c.fy * height;
            if (y > by + scale * 0.25 || y < by - scale * 1.6 || x < bx - scale * 1.5 || x > bx + scale * 1.5) continue;
            let f = 0;
            for (const p of c.puffs) {
              const dx = (x - (bx + p.ox * scale)) / (p.r * scale);
              const dy = (y - (by + p.oy * scale)) / (p.r * scale);
              const q = 1 - (dx * dx + dy * dy);
              if (q > 0) f += q * q;
            }
            // Flatten the underside.
            const under = (y - by) / (scale * 0.22);
            if (under > 0) f *= Math.max(0, 1 - under);
            // Lit from above: lighter tops, denser undersides.
            const shade = 0.55 + 0.5 * Math.min(1, Math.max(0, (y - (by - scale * 1.1)) / (scale * 1.1)));
            d = Math.max(d, f * shade);
          }
          d = Math.min(1, d * 0.85) + (fbm(x / 38, y / 30, t * 0.15) - 0.5) * 0.55;
          // Keep a calm pocket behind the hero copy.
          const ex = (x - cx) / clearW, ey = (y - cy) / clearH;
          const pocket = Math.min(1, Math.max(0, Math.sqrt(ex * ex + ey * ey) - 0.55) * 1.6);
          d = (d - 0.12) * pocket;
          // The cursor parts the cloud a little.
          d -= touch * 0.55;

          if (touch > 0.08) {
            const flick = noise(col * 0.9, row * 0.9, now * 0.006);
            if (flick > 0.45) {
              const ch = SPARKS[Math.floor(flick * 97 + touch * 13) % SPARKS.length];
              sparkBuckets.push({ ch, x, y, a: Math.min(0.55, touch * 0.7) * (0.35 + 0.65 * pocket) });
            }
            continue;
          }

          if (d <= 0.02) continue;
          const v = Math.min(0.999, d);
          const ch = RAMP[Math.floor(v * (RAMP.length - 1)) + 1] ?? RAMP[RAMP.length - 1];
          const level = Math.min(LEVELS - 1, Math.floor(v * LEVELS));
          buckets[level].push(ch);
          bucketPos[level].push(x, y);
        }
      }

      for (let i = 0; i < LEVELS; i++) {
        const chars = buckets[i];
        if (!chars.length) continue;
        ctx.fillStyle = `rgba(10,10,10,${0.18 + (i / (LEVELS - 1)) * 0.72})`;
        const pos = bucketPos[i];
        for (let j = 0; j < chars.length; j++) ctx.fillText(chars[j], pos[j * 2], pos[j * 2 + 1]);
      }
      for (const s of sparkBuckets) {
        ctx.fillStyle = `rgba(10,10,10,${s.a})`;
        ctx.fillText(s.ch, s.x, s.y);
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      // ~30fps is plenty for drifting clouds and keeps it light.
      if (now - last > 33) { draw(now); last = now; }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      trail.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: performance.now() });
      if (trail.length > 40) trail.shift();
      if (reduceMotion) draw(performance.now());
    };

    const onVisibility = () => {
      running = !document.hidden && !reduceMotion;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
