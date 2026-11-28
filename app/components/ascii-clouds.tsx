"use client";

import { useEffect, useRef } from "react";

// Soft shading inside a cloud, light → dense.
const INSIDE = " .·:;";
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

// A cumulus is a stack of round lobes on a flat base, listed back to front:
// a big crown behind, two shoulders, small outer lobes and a low middle lobe in front.
// Units are fractions of the cloud's size; y is up-negative from the base.
function cumulus(rand: () => number): Puff[] {
  const flip = rand() < 0.5 ? -1 : 1;
  const j = (v: number, a: number) => v + (rand() - 0.5) * a;
  const parts: [number, number, number][] = [
    [0.1, -0.36, 0.25], [-0.26, -0.22, 0.2], [0.4, -0.18, 0.18],
    [-0.52, -0.1, 0.12], [0.64, -0.08, 0.1], [-0.05, -0.12, 0.16],
  ];
  return parts.map(([x, y, r]) => ({ x: j(x, 0.07) * flip, y: j(y, 0.04), r: j(r, 0.04) }));
}

const LIGHT = (() => { const l = [-0.45, -0.72, 0.53]; const m = Math.hypot(...l); return l.map((v) => v / m); })();

export default function AsciiClouds({ className, theme = "light" }: { className?: string; theme?: "light" | "dark" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ink = theme === "dark" ? "245,245,245" : "12,12,12";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noise = makeNoise(29);
    let seed = 17;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    // x, y (base line) are fractions of the viewport; s is the cloud's width-ish scale.
    const clouds: Cloud[] = [
      { x: 0.15, y: 0.31, s: 0.25, speed: 5, puffs: cumulus(rand) },
      { x: 0.83, y: 0.28, s: 0.29, speed: 4, puffs: cumulus(rand) },
      { x: 0.5, y: 0.13, s: 0.1, speed: 6.5, puffs: cumulus(rand) },
      { x: 0.93, y: 0.66, s: 0.13, speed: 5.5, puffs: cumulus(rand) },
      { x: 0.06, y: 0.72, s: 0.1, speed: 6, puffs: cumulus(rand) },
    ];
    // The cloud bank: a row of domes rising from below the bottom edge.
    const bank: Puff[] = Array.from({ length: 26 }, (_, i) => ({ x: i / 26 + (rand() - 0.5) * 0.015, y: 0.01 + rand() * 0.05, r: 0.05 + rand() * 0.05 }));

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

    // Which lobe (if any) covers a point. Returns an id (cloud * 64 + lobe, or
    // 10000 + bank lobe) and leaves that lobe's centre/radius in lx/ly/lr.
    let lx = 0, ly = 0, lr = 1;
    const lobeAt = (x: number, y: number, t: number) => {
      const unit = width < height ? width * 1.6 : Math.min(width, height * 1.5, 1300);
      let id = -1;
      for (let ci = 0; ci < clouds.length; ci++) {
        const c = clouds[ci];
        const s = c.s * unit;
        const period = width + s * 3;
        const bx = ((((c.x * width + t * c.speed) + s * 1.5) % period) + period) % period - s * 1.5;
        const by = c.y * height;
        if (y > by || y < by - s * 0.7 || x < bx - s * 0.8 || x > bx + s * 0.8) continue;
        for (let pi = 0; pi < c.puffs.length; pi++) {
          const p = c.puffs[pi];
          const cx = bx + p.x * s, cy = by + p.y * s, r = p.r * s;
          const dx = x - cx, dy = y - cy;
          if (dx * dx + dy * dy < r * r) { id = ci * 64 + pi; lx = cx; ly = cy; lr = r; }
        }
      }
      if (id >= 0) return id;
      const bankUnit = width < height ? width * 1.5 : Math.min(width, height * 1.6, 1500);
      if (y > height - bankUnit * 0.12) {
        const period = width * 1.2;
        for (let pi = 0; pi < bank.length; pi++) {
          const p = bank[pi];
          const cx = ((((p.x * period + t * 3) % period) + period) % period) - width * 0.1;
          const cy = height + p.y * bankUnit, r = p.r * bankUnit;
          const dx = x - cx, dy = y - cy;
          if (dx * dx + dy * dy < r * r) { id = 10000 + pi; lx = cx; ly = cy; lr = r; }
        }
      }
      return id;
    };

    // Picks the glyph for a cell and sets gCh / gA (gA = 0 means draw nothing).
    let gCh = "", gA = 0;
    const group = (id: number) => (id >= 10000 ? -2 : Math.floor(id / 64));
    // A neighbour counts as an edge if it's outside the cloud (silhouette) or
    // in a lobe of the same cloud that sits behind this one (inner scallop).
    const edgeKind = (id: number, other: number) => {
      if (other < 0) return 2;
      if (other < id && group(other) === group(id)) return 1;
      return 0;
    };
    const glyph = (x: number, y: number, t: number) => {
      gA = 0;
      const id = lobeAt(x, y, t);
      if (id < 0) return;
      const cx = lx, cy = ly, r = lr;
      const up = edgeKind(id, lobeAt(x, y - LINE, t));
      const down = edgeKind(id, lobeAt(x, y + LINE, t));
      const left = edgeKind(id, lobeAt(x - cellW, y, t));
      const right = edgeKind(id, lobeAt(x + cellW, y, t));
      const strength = Math.max(up, down, left, right);

      if (strength > 0) {
        // Inner scallops only along the upper half of a lobe.
        if (strength === 1 && y > cy + r * 0.2) return;
        // Rounded corners like classic ASCII clouds: .--.  (    )  (___)
        if (up && left) gCh = up === 2 && left === 2 ? "." : "(";
        else if (up && right) gCh = up === 2 && right === 2 ? "." : ")";
        else if (down && left) gCh = "(";
        else if (down && right) gCh = ")";
        else if (left && right) gCh = "|";
        else if (left) gCh = "(";
        else if (right) gCh = ")";
        else if (up) gCh = "-";
        else gCh = "_";
        gA = strength === 2 ? (theme === "dark" ? 0.88 : 0.75) : 0.4;
        return;
      }

      // Inside: light from the top-left, so shadow gathers bottom-right.
      const hx = (x - cx) / r, hy = (y - cy) / r;
      const h = Math.sqrt(Math.max(0, 1 - hx * hx - hy * hy));
      const lambert = Math.max(0, hx * LIGHT[0] + hy * LIGHT[1] + h * LIGHT[2]);
      const amount = theme === "dark" ? lambert ** 2 * 0.55 : (1 - lambert) ** 2 * 0.6;
      if (amount < 0.2) return;
      const n = noise(x / 9, y / 9, t * 0.3);
      gCh = INSIDE[Math.min(INSIDE.length - 1, Math.max(0, Math.floor(amount * INSIDE.length + (n - 0.5))))];
      if (gCh !== " ") gA = 0.16 + amount * 0.45;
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

          if (fadeIn > 0.02) glyph(x, y, t); else gA = 0;
          if (gA > 0) {
            ctx.fillStyle = `rgba(${ink},${(gA * fadeIn).toFixed(2)})`;
            ctx.fillText(gCh, x, y);
          } else if (revealed && reveal[i] > 0.02) {
            // The hidden text: a slowly shimmering field of characters.
            const n = noise(col * 0.31, row * 0.47, t * 0.7);
            const ch = HIDDEN[Math.floor(n * HIDDEN.length * 1.5) % HIDDEN.length];
            const alpha = reveal[i] * 0.5 * (0.3 + 0.7 * fadeIn);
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
  }, [theme]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
