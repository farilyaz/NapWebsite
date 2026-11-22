import sharp from "sharp";

// Preserve the original logo silhouette while removing its grey gradient.
const alpha = await sharp("public/nap-ghost-header.png")
  .extractChannel("alpha")
  .raw()
  .toBuffer();
const silhouette = await sharp({ create: { width: 340, height: 379, channels: 3, background: "#ffffff" } })
  .joinChannel(alpha, { raw: { width: 340, height: 379, channels: 1 } })
  .png()
  .toBuffer();
const ghost = await sharp(silhouette).resize(110, 123).png().toBuffer();

await sharp({ create: { width: 180, height: 180, channels: 3, background: "#000000" } })
  .composite([{ input: ghost, gravity: "centre" }])
  .png()
  .toFile("app/apple-icon.png");
