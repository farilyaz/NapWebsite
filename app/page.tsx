import type { Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import StructuredData from "./components/structured-data";
import AsciiClouds from "./components/ascii-clouds";
import NapDownloadCta from "./components/nap-download-cta";
import images from "./lib/image-assets.json";
import { pages, pageMetadata, homeSchema } from "./lib/seo";
import styles from "./home-white.module.css";

const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });

export const metadata = pageMetadata(pages.home);
export const viewport: Viewport = { themeColor: "#0e3478" };

export default function Home() {
  return (
    <main className={`${styles.page} ${mono.variable}`}>
      <StructuredData data={homeSchema()} />
      <AsciiClouds className={styles.clouds} />
      <Link href="/" className={styles.logo} prefetch={false} aria-label="Nap"><img src={images["nap-ghost-mark.png"].src} width={28} height={28} alt="" /></Link>
      <nav className={styles.nav} aria-label="Main"><Link href={pages.docs.path} prefetch={false}>Docs</Link></nav>
      <section className={styles.hero} aria-labelledby="nap-title">
        <div className={styles.onboard}>
          <span>Onboard Your Agents</span>
          <ul aria-label="Supported agents">
            <li><img src="/codex-logo-3366e2d2.webp" alt="Codex" width={16} height={16} /></li>
            <li><img src="/claude-code-logo-5a6c64a5.webp" alt="Claude Code" width={16} height={16} /></li>
            <li><img className={styles.cursorLogo} src="/cursor-logo-8bc30dd7.webp" alt="Cursor" width={16} height={16} /></li>
          </ul>
        </div>
        <h1 id="nap-title"><strong>An app that supports your nap schedule.</strong> Your agents work while you don’t.</h1>
        <div className={styles.cta}>
          <span className={styles.forMac}><NapDownloadCta location="hero" /></span>
          <span className={styles.forOthers}>
            <Link className={styles.waitlist} href="/waitlist" prefetch={false}>
              Join the Waitlist <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </span>
        </div>
      </section>
    </main>
  );
}
