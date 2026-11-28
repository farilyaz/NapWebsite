import Link from "next/link";
import type { Metadata } from "next";
import { pageTitle } from "./lib/seo";
import images from "./lib/image-assets.json";
import styles from "./home-white.module.css";
import "./waitlist/waitlist.css";

export const metadata: Metadata = {
  title: { absolute: pageTitle("Page Not Found") },
  description: "Page not found. Head back home to explore Nap.",
  keywords: [],
  alternates: { canonical: null },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  openGraph: null,
  twitter: null,
};

// Same quiet card as the waitlist, without the clouds.
export default function NotFound() {
  return (
    <main className={`${styles.page} nap-waitlist-page`}>
      <div className="nap-waitlist-card">
        <Link href="/" className="nap-waitlist-home" aria-label="Nap home">
          <img src={images["nap-ghost-mark.png"].src} width={44} height={44} alt="" />
        </Link>
        <div className="nap-waitlist-success">
          <h1>Page not found.</h1>
          <p>The page you’re looking for isn’t here.</p>
          <Link href="/" className="nap-waitlist-back">Back to Nap</Link>
        </div>
      </div>
    </main>
  );
}
