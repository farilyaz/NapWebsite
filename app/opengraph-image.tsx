import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cloud } from "./lib/ascii-cloud";

export const alt = "Nap — An app that supports your nap schedule. Your agents work while you don’t.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (file: string) => readFile(join(process.cwd(), "assets", file));

const clouds = [
  { left: -40, top: -10, cols: 46, rows: 17, seed: 3, opacity: 0.55 },
  { left: 860, top: 10, cols: 42, rows: 16, seed: 8, opacity: 0.5 },
  { left: 40, top: 420, cols: 40, rows: 16, seed: 5, opacity: 0.45 },
  { left: 820, top: 425, cols: 48, rows: 17, seed: 11, opacity: 0.5 },
];

export default async function SocialImage() {
  const [bold, medium, mono, mark] = await Promise.all([
    asset("Geist-Bold.woff"), asset("Geist-Medium.woff"), asset("GeistMono-Medium.woff"), asset("nap-ghost-mark-256.png"),
  ]);
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", color: "#ffffff", fontFamily: "Geist", background: "linear-gradient(180deg, #0e3478 0%, #1d55a8 55%, #4886d2 100%)" }}>
      {clouds.map((c) => (
        <div key={c.seed} style={{ position: "absolute", left: c.left, top: c.top, display: "flex", whiteSpace: "pre", fontFamily: "Geist Mono", fontSize: 13, lineHeight: 1, letterSpacing: 0.5, color: `rgba(255,255,255,${c.opacity})` }}>
          {cloud(c.cols, c.rows, c.seed)}
        </div>
      ))}

      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 34 }}>
        <img src={markSrc} width={72} height={72} alt="" />
        <span style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1.5 }}>Nap</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 76, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.08, textShadow: "0 2px 24px rgba(6,24,64,0.35)" }}>
        <span>An app that supports</span>
        <span>your nap schedule.</span>
      </div>

      <div style={{ display: "flex", marginTop: 26, fontSize: 36, fontWeight: 500, color: "rgba(255,255,255,0.88)", letterSpacing: -0.5 }}>
        Your agents work while you don’t.
      </div>

      <div style={{ display: "flex", alignItems: "center", marginTop: 40, padding: "14px 30px", borderRadius: 999, background: "#ffffff", color: "#0d2b4d", fontSize: 26, fontWeight: 500 }}>
        Download for macOS · nap.cx
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
