import { site, pages, pageMetadata, siteSchema, indexing } from "./lib/seo";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import StructuredData from "./components/structured-data";
import "./globals.css";
import "./halftone.css";
import "./oniki.css";

const sans = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });

export const metadata: Metadata = {
  ...pageMetadata(pages.home),
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  robots: indexing,
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101010",
};

// Flags anything that isn't a Mac desktop (Windows, Linux, phones, iPads) before hydration,
// so the homepage can show the waitlist instead of the macOS download.
const platformScript = `(function(){try{var n=navigator,p=(n.userAgentData&&n.userAgentData.platform)||n.platform||"",mac=/mac/i.test(p)||/Macintosh/.test(n.userAgent);if(mac&&n.maxTouchPoints>1)mac=false;if(!mac)document.documentElement.setAttribute("data-nap-platform","other")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`oniki h-full antialiased ${sans.variable}`}
    >
      <body className="min-h-full flex flex-col"><Script id="nap-platform" strategy="beforeInteractive">{platformScript}</Script><StructuredData data={siteSchema()} />{children}</body>
    </html>
  );
}
