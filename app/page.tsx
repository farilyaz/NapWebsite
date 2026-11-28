import type { Viewport } from "next";
import StructuredData from "./components/structured-data";
import NapDownloadCta from "./components/nap-download-cta";
import { pages, pageMetadata, homeSchema } from "./lib/seo";
import "./contrast.css";
import styles from "./home-white.module.css";

export const metadata = pageMetadata(pages.home);
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Home() {
  return (
    <main className={`contrast-page ${styles.page}`}>
      <StructuredData data={homeSchema()} />
      <section className={styles.hero} aria-labelledby="nap-title">
        <h1 id="nap-title">Your coding agents, all&nbsp;together.</h1>
        <p>Nap brings Claude Code, Codex, and Cursor into one native Mac app.</p>
        <div className={styles.cta}>
          <NapDownloadCta location="hero" />
        </div>
      </section>
    </main>
  );
}
