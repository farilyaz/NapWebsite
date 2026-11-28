import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist_Mono, Instrument_Serif } from "next/font/google";
import AsciiClouds from "../components/ascii-clouds";
import images from "../lib/image-assets.json";
import WaitlistForm from "./waitlist-form";
import "../contrast.css";
import styles from "../home-white.module.css";
import "./waitlist.css";

const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-instrument" });

export const metadata: Metadata = {
  title: { absolute: "Nap | Waitlist" },
  description: "Join the Nap waitlist for updates when Nap reaches your platform.",
  alternates: { canonical: "/waitlist" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function WaitlistPage() {
  return (
    <main className={`contrast-page ${styles.page} ${mono.variable} ${serif.variable} nap-waitlist-page`}>
      <AsciiClouds className={styles.clouds} />
      <div className="nap-waitlist-card">
        <Link href="/" className="nap-waitlist-home" aria-label="Nap home">
          <img src={images["nap-ghost-icon-192.png"].src} width={44} height={44} alt="" />
        </Link>
        <WaitlistForm />
      </div>
    </main>
  );
}
