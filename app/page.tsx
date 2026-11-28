import type { Viewport } from "next";
import { Geist_Mono, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StructuredData from "./components/structured-data";
import AsciiClouds from "./components/ascii-clouds";
import NapDownloadCta from "./components/nap-download-cta";
import { pages, pageMetadata, homeSchema } from "./lib/seo";
import "./contrast.css";
import styles from "./home-white.module.css";

const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-instrument" });

export const metadata = pageMetadata(pages.home);
export const viewport: Viewport = { themeColor: "#000000" };

export default function Home() {
  return (
    <main className={`contrast-page ${styles.page} ${mono.variable} ${serif.variable}`}>
      <StructuredData data={homeSchema()} />
      <AsciiClouds className={styles.clouds} theme="dark" />
      <section className={styles.hero} aria-labelledby="nap-title">
        <div className={styles.onboard}>
          <span>Onboard Your Agents</span>
          <ul aria-label="Supported agents">
            <li><img src="/codex-logo-3366e2d2.webp" alt="Codex" width={16} height={16} /></li>
            <li><img src="/claude-code-logo-5a6c64a5.webp" alt="Claude Code" width={16} height={16} /></li>
            <li><img className={styles.cursorLogo} src="/cursor-logo-8bc30dd7.webp" alt="Cursor" width={16} height={16} /></li>
          </ul>
        </div>
        <h1 id="nap-title">Your coding agents,<br /><em>all together.</em></h1>
        <p className={styles.sub}>Nap brings Claude Code, Codex, and Cursor into one native Mac app.</p>
        <div className={styles.cta}>
          <span className={styles.forMac}><NapDownloadCta location="hero" /></span>
          <span className={styles.forOthers}>
            <Link className={styles.waitlist} href="/waitlist" prefetch={false}>
              Join the Waitlist <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </span>
        </div>
      </section>
    </main>
  );
}
