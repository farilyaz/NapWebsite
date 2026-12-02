// ASCII clouds in the same style as the homepage: puffy blobs of value noise
// drawn with a sparse → dense character ramp.
const RAMP = " .:-=+*#%@";
function hash(x: number, y: number, seed: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number, seed: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, seed), b = hash(xi + 1, yi, seed), c = hash(xi, yi + 1, seed), d = hash(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function cloud(cols: number, rows: number, seed: number) {
  const puffs = Array.from({ length: 6 }, (_, i) => ({
    x: 0.18 + 0.64 * hash(i, 1, seed),
    y: 0.5 + 0.2 * hash(i, 2, seed),
    r: 0.2 + 0.14 * hash(i, 3, seed),
  }));
  const lines: string[] = [];
  for (let row = 0; row < rows; row++) {
    let line = "";
    for (let col = 0; col < cols; col++) {
      const x = col / cols, y = row / rows;
      let d = 0;
      for (const p of puffs) {
        const dx = (x - p.x) / p.r, dy = ((y - p.y) * 0.7) / p.r;
        d = Math.max(d, 1 - Math.sqrt(dx * dx + dy * dy));
      }
      d *= y > 0.78 ? Math.max(0, 1 - (y - 0.78) * 5) : 1; // flat-ish base
      const v = d * (0.75 + 0.5 * noise(col * 0.35, row * 0.7, seed)) - 0.12;
      line += v <= 0 ? " " : RAMP[Math.min(RAMP.length - 1, 1 + Math.floor(v * 1.3 * (RAMP.length - 1)))];
    }
    lines.push(line);
  }
  return lines.join("\n");
}
