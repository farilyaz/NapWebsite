// Builds every app icon from scripts/assets/nap-ghost.png.
// Run `node scripts/generate-icons.mjs && npm run optimize:images`.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const source = await readFile(resolve(root, "scripts/assets/nap-ghost.png"));

// Make the white surround transparent by flood-filling from the edges.
// The ghost's light-grey fill is enclosed by its outline, so it stays.
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
const seen = new Uint8Array(width * height);
const queue = [];
const isBg = (i) => data[i * 4] > 240 && data[i * 4 + 1] > 240 && data[i * 4 + 2] > 240;
for (let x = 0; x < width; x++) queue.push(x, (height - 1) * width + x);
for (let y = 0; y < height; y++) queue.push(y * width, y * width + width - 1);
while (queue.length) {
  const i = queue.pop();
  if (seen[i] || !isBg(i)) continue;
  seen[i] = 1;
  data[i * 4 + 3] = 0;
  const x = i % width, y = (i / width) | 0;
  if (x > 0) queue.push(i - 1);
  if (x < width - 1) queue.push(i + 1);
  if (y > 0) queue.push(i - width);
  if (y < height - 1) queue.push(i + width);
}
const ghost = await sharp(data, { raw: info }).png().trim({ threshold: 1 }).toBuffer();

const render = async (size, { padding, background }) => {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp(ghost).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: mark, gravity: "center" }]).png({ compressionLevel: 9 }).toBuffer();
};
const clear = { r: 0, g: 0, b: 0, alpha: 0 };

// Tab-sized icons: at 16–32px the thin outline blurs to light grey, so push
// every pixel to near-black outline or white fill to keep the ghost legible.
const renderSmall = async (size) => {
  const big = await render(size * 8, { padding: 0.02, background: clear });
  // Thicken the outline: a min-filter (erode the light pixels) at 8x scale.
  const { data: px, info: bi } = await sharp(big).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(px);
  const r = Math.max(1, Math.round(size / 10));
  for (let y = 0; y < bi.height; y++) for (let x = 0; x < bi.width; x++) {
    let dark = false;
    for (let dy = -r; dy <= r && !dark; dy++) for (let dx = -r; dx <= r && !dark; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= bi.width || yy >= bi.height) continue;
      const j = (yy * bi.width + xx) * 4;
      if (px[j + 3] > 128 && px[j] < 150) dark = true;
    }
    if (dark) { const i = (y * bi.width + x) * 4; out[i] = out[i + 1] = out[i + 2] = 10; out[i + 3] = 255; }
  }
  const shrunk = await sharp(out, { raw: bi }).resize(size, size, { kernel: "lanczos3" }).raw().toBuffer({ resolveWithObject: true });
  const { data: s } = shrunk;
  for (let i = 0; i < s.length; i += 4) if (s[i + 3] > 0 && s[i] > 120) s[i] = s[i + 1] = s[i + 2] = 255;
  return sharp(s, { raw: shrunk.info }).png({ compressionLevel: 9 }).toBuffer();
};
const white = { r: 255, g: 255, b: 255, alpha: 1 };

// favicon.ico: PNG-compressed entries at 16, 32 and 48.
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(icoSizes.map((s) => renderSmall(s)));
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((png, n) => {
  const e = 6 + n * 16, s = icoSizes[n];
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(png.length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += png.length;
});
await writeFile(resolve(root, "app/favicon.ico"), Buffer.concat([header, ...pngs]));
await writeFile(resolve(root, "app/icon.png"), await renderSmall(32));
await writeFile(resolve(root, "app/apple-icon.png"), await render(180, { padding: 0.14, background: white }));
for (const s of [192, 256, 512]) {
  await writeFile(resolve(root, `public/nap-ghost-icon-${s}.png`), await render(s, { padding: 0.12, background: white }));
}
// Background-free mark for in-page use (e.g. the waitlist logo).
await writeFile(resolve(root, "public/nap-ghost-mark.png"), await render(96, { padding: 0.04, background: clear }));
// Large transparent mark for the social card (app/opengraph-image.tsx).
await writeFile(resolve(root, "assets/nap-ghost-mark-256.png"), await render(256, { padding: 0.02, background: clear }));
console.log("icons written");
