"use client";

import { useEffect, useRef } from "react";

// Sparse → dense. Most of a cloud lives in the light half of this ramp.
const RAMP = " .:-=+*#%@";
const FONT_SIZE = 10;
const LINE = 12;
// The hidden layer the cursor uncovers.
const HIDDEN = ".:-=+*#%@";
const CURSOR_RADIUS = 120;
const REVEAL_FADE = 0.9; // seconds for a revealed patch to fade back out

type Puff = { x: number; y: number; r: number };
type Cloud = { x: number; y: number; s: number; speed: number; puffs: Puff[] };

function makeNoise(seed: number) {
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
  const h = (x: number, y: number, z: number) => perm[(perm[(perm[x & 255] + y) & 255] + z) & 255] / 255;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  return (x: number, y: number, z: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const u = fade(x - xi), v = fade(y - yi), w = fade(z - zi);
    return lerp(
      lerp(lerp(h(xi, yi, zi), h(xi + 1, yi, zi), u), lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v),
      lerp(lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v),
      w,
    );
  };
}

// A cumulus: a dome of puffs, biggest in the middle, sitting on a flat base.
function cumulus(rand: () => number, n: number): Puff[] {
  return Array.from({ length: n }, (_, i) => {
    const u = n === 1 ? 0 : i / (n - 1) - 0.5;
    const r = (0.3 + rand() * 0.3) * (1 - Math.abs(u) * 0.9);
    return { x: u * 1.35 + (rand() - 0.5) * 0.14, y: -r * (0.45 + rand() * 0.6), r };
  });
}

// `ink` is the characters' RGB and `strength` scales their opacity: white
// characters need more weight than black ones to read on the blue sky.
export default function AsciiClouds({ className, ink = "255,255,255", strength = 1.9 }: { className?: string; ink?: string; strength?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noise = makeNoise(29);
    let seed = 17;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    // Positions are fractions of the viewport; s scales with the viewport.
    const clouds: Cloud[] = [
      { x: 0.15, y: 0.3, s: 0.2, speed: 5, puffs: cumulus(rand, 7) },
      { x: 0.8, y: 0.26, s: 0.23, speed: 4, puffs: cumulus(rand, 8) },
      { x: 0.47, y: 0.12, s: 0.09, speed: 6.5, puffs: cumulus(rand, 5) },
      { x: 0.93, y: 0.64, s: 0.11, speed: 5.5, puffs: cumulus(rand, 5) },
      { x: 0.05, y: 0.7, s: 0.085, speed: 6, puffs: cumulus(rand, 4) },
    ];
    // The cloud bank along the bottom edge, made of overlapping round tops.
    const bank: Puff[] = Array.from({ length: 16 }, (_, i) => ({
      x: i / 16 + (rand() - 0.5) * 0.03,
      y: 0,
      r: 0.1 + rand() * 0.11,
    }));

    let width = 0, height = 0, cols = 0, rows = 0, cellW = 7.5;
    let reveal = new Float32Array(0);
    let revealed = false;
    const stamps: number[] = [];
    const mouse = { x: -9999, y: -9999 };
    let raf = 0, last = 0, running = true;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `400 ${FONT_SIZE}px ${getComputedStyle(canvas).fontFamily || "monospace"}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      cellW = Math.max(6, ctx.measureText("M").width + 0.6);
      cols = Math.ceil(width / cellW) + 1;
      rows = Math.ceil(height / LINE) + 1;
      const n = cols * rows;
      reveal = new Float32Array(n);
    };

    // Cloud density at a point, 0 = clear sky.
    const density = (x: number, y: number, t: number) => {
      // Portrait screens get relatively bigger clouds so they still read as clouds.
      const unit = width < height ? width * 1.6 : Math.min(width, height * 1.5);
      let d = 0;

      for (let k = 0; k < clouds.length; k++) {
        const c = clouds[k];
        const s = c.s * unit;
        // Each cloud sways slowly around its home spot instead of crossing and
        // wrapping the screen, so the sky stays evenly covered at all times.
        const sway = width * 0.05;
        const bx = c.x * width + Math.sin((t * c.speed) / sway + k * 1.7) * sway;
        const by = c.y * height + s * 0.35;
        if (y > by + s * 0.1 || y < by - s * 1.2 || x < bx - s * 1.1 || x > bx + s * 1.1) continue;
        let f = 0;
        for (const p of c.puffs) {
          const dx = (x - (bx + p.x * s)) / (p.r * s);
          const dy = (y - (by + p.y * s)) / (p.r * s);
          const q = 1 - (dx * dx + dy * dy);
          if (q > 0) f += q * q;
        }
        const under = (y - (by - s * 0.06)) / (s * 0.16);
        if (under > 0) f *= Math.max(0, 1 - under);
        const lit = 0.45 + 0.55 * Math.min(1, Math.max(0, (y - (by - s * 0.9)) / (s * 0.9)));
        d = Math.max(d, f * lit);
      }

      // Bottom bank.
      const bankY = height * 1.02;
      const bankUnit = Math.max(Math.min(height, width * 0.7), height * 0.42) * 0.95;
      if (y > bankY - bankUnit * 0.4) {
        const period = width * 1.25;
        let f = 0;
        for (const p of bank) {
          const px = ((((p.x * period + t * 3) % period) + period) % period) - width * 0.125;
          const r = p.r * bankUnit;
          const dx = (x - px) / (r * 1.25), dy = (y - bankY) / r;
          const q = 1 - (dx * dx + dy * dy);
          if (q > 0) f += q * q;
        }
        const lit = 0.4 + 0.6 * Math.min(1, Math.max(0, (y - (bankY - bankUnit * 0.3)) / (bankUnit * 0.3)));
        d = Math.max(d, f * lit);
      }

      // Soft tone curve so dense cores stay rare.
      d = 1 - Math.exp(-1.5 * d);
      if (d < 0.04) return 0;
      // Fluffy, slowly churning edges.
      d += (noise(x / 30, y / 22, t * 0.12) - 0.5) * 0.5 * Math.min(1, 4 * d * (1 - d) + 0.15);
      return d;
    };

    const draw = (now: number, dt: number) => {
      const t = reduceMotion ? 0 : (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2, cy = height / 2;
      const rx = Math.min(width * 0.34, 430), ry = Math.min(height * 0.2, 175);
      // Uncover the hidden layer along the cursor's path.
      if (stamps.length) {
        for (let k = 0; k < stamps.length; k += 2) {
          const sx = stamps[k], sy = stamps[k + 1];
          const c0 = Math.max(0, Math.floor((sx - CURSOR_RADIUS) / cellW)), c1 = Math.min(cols - 1, Math.ceil((sx + CURSOR_RADIUS) / cellW));
          const r0 = Math.max(0, Math.floor((sy - CURSOR_RADIUS) / LINE)), r1 = Math.min(rows - 1, Math.ceil((sy + CURSOR_RADIUS) / LINE));
          for (let row = r0; row <= r1; row++) {
            for (let col = c0; col <= c1; col++) {
              const dx = col * cellW + cellW / 2 - sx, dy = row * LINE + LINE / 2 - sy;
              const dist = Math.sqrt(dx * dx + dy * dy) / CURSOR_RADIUS;
              if (dist >= 1) continue;
              const i = row * cols + col;
              const f = (1 - dist) ** 1.6;
              if (f > reveal[i]) reveal[i] = f;
            }
          }
        }
        stamps.length = 0;
        revealed = true;
      }
      const decay = Math.exp(-dt / REVEAL_FADE * 2.2);
      let anyRevealed = false;

      for (let row = 0; row < rows; row++) {
        const y = row * LINE + LINE / 2;
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const x = col * cellW + cellW / 2;

          // Fade (not erase) characters near the copy so the hero stays calm.
          const ex = (x - cx) / rx, ey = (y - cy) / ry;
          const fadeIn = Math.min(1, Math.max(0, (Math.sqrt(ex * ex + ey * ey) - 0.85) * 1.4));

          const d = fadeIn > 0.02 ? density(x, y, t) : 0;
          if (d > 0.06) {
            const v = Math.min(0.999, d);
            const ch = RAMP[Math.min(RAMP.length - 1, Math.max(1, Math.floor(v * (RAMP.length - 1)) + 1))];
            const alpha = Math.min(1, (0.14 + 0.62 * v * v) * strength) * fadeIn;
            ctx.fillStyle = `rgba(${ink},${alpha.toFixed(2)})`;
            ctx.fillText(ch, x, y);
          } else if (revealed && reveal[i] > 0.02) {
            // The hidden text: a slowly shimmering field of characters.
            const n = noise(col * 0.31, row * 0.47, t * 0.7);
            const ch = HIDDEN[Math.floor(n * HIDDEN.length * 1.5) % HIDDEN.length];
            const alpha = Math.min(1, reveal[i] * 0.5 * strength) * (0.3 + 0.7 * fadeIn);
            if (alpha > 0.015) {
              ctx.fillStyle = `rgba(${ink},${alpha.toFixed(3)})`;
              ctx.fillText(ch, x, y);
            }
          }

          if (revealed && reveal[i] > 0) {
            reveal[i] *= decay;
            if (reveal[i] < 0.01) reveal[i] = 0;
            else anyRevealed = true;
          }
        }
      }
      revealed = anyRevealed;
    };

    const loop = (now: number) => {
      if (!running) return;
      if (now - last > 30) { draw(now, Math.min(0.05, (now - last) / 1000)); last = now; }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      if (reduceMotion) return;
      // Stamp points along the path so fast moves leave a continuous reveal.
      if (mouse.x > -9000) {
        const steps = Math.min(30, Math.ceil(Math.hypot(x - mouse.x, y - mouse.y) / 14));
        for (let k = 1; k <= steps; k++) stamps.push(mouse.x + ((x - mouse.x) * k) / steps, mouse.y + ((y - mouse.y) * k) / steps);
      } else stamps.push(x, y);
      mouse.x = x; mouse.y = y;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    const onVisibility = () => {
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };

    resize();
    draw(performance.now(), 0);
    document.fonts?.ready.then(() => { resize(); draw(performance.now(), 0); });
    const ro = new ResizeObserver(() => { resize(); draw(performance.now(), 0); });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ink, strength]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
