import type { Metadata } from "next";
import { macDownloadUrl } from "./releases";
import images from "./image-assets.json";

export const pageTitle = (label: string) => `Nap | ${label}`;
export const isIndexable = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
const brandKeywords = ["Nap", "Nap Code", "nap.cx"];

export const site = {
  name: "Nap",
  alternateName: "Nap Code",
  url: "https://www.nap.cx",
  title: pageTitle("The Interface For All Your Agents"),
  description: "Nap is a native AI coding app for Mac. Bring your coding agents into one workspace to open projects, chat with agents, and review code changes.",
  image: "/opengraph-image",
  logo: images["nap-ghost-icon-256.png"].src,
};

export const pages = {
  home: {
    path: "/", title: site.title,
    description: "Download Nap for macOS. Bring Claude Code, Codex, and Cursor into one native workspace for projects, agent conversations, and code review.",
    keywords: ["nap download", "download nap", "nap agents", "nap codes", "nap code download", "nap for mac", "nap macos download", "nap AI coding agents", "AI coding app for Mac", "AI coding workspace", "coding agent interface", "agentic coding", "Claude Code", "Codex", "Cursor"],
  },
};

type Page = (typeof pages)[keyof typeof pages];
const absolute = (path: string) => new URL(path, site.url).toString();
const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export const indexing: Metadata["robots"] = {
  index: isIndexable,
  follow: true,
  googleBot: { index: isIndexable, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

export function pageMetadata(page: Page): Metadata {
  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: [...brandKeywords, ...page.keywords],
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: site.name,
      locale: "en_US",
      images: [{ url: site.image, width: 1200, height: 630, type: "image/png", alt: "Nap — An app that supports your nap schedule. Your agents work while you don’t." }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@nap_cx",
      creator: "@nap_cx",
      title: page.title,
      description: page.description,
      images: [{ url: site.image, alt: "Nap — An app that supports your nap schedule." }],
    },
  };
}

// Shared entity definitions describe Nap to search engines and AI crawlers.
// Only published facts belong here.
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": organizationId, name: site.name, alternateName: site.alternateName, url: site.url, logo: { "@type": "ImageObject", url: absolute(site.logo), width: 256, height: 256 }, sameAs: ["https://x.com/nap_cx"] },
      { "@type": "WebSite", "@id": websiteId, name: site.name, alternateName: [site.alternateName, "nap.cx"], url: site.url, description: site.description, publisher: { "@id": organizationId }, inLanguage: "en" },
    ],
  };
}

function webPageSchema(page: Page, type = "WebPage") {
  return {
    "@type": type, "@id": `${absolute(page.path)}#webpage`, url: absolute(page.path),
    name: page.title, description: page.description, inLanguage: "en",
    isPartOf: { "@id": websiteId }, publisher: { "@id": organizationId },
  };
}

function softwareSchema() {
  return { "@type": "SoftwareApplication", "@id": `${site.url}/#app`, name: site.name, alternateName: site.alternateName, url: site.url, applicationCategory: "DeveloperApplication", applicationSubCategory: "AI coding agent workspace", operatingSystem: "macOS", description: site.description, disambiguatingDescription: "Nap at nap.cx is a native Mac workspace for AI coding agents, project conversations, and code review.", image: absolute(site.image), screenshot: absolute("/nap-task-workspace-1448-c180acb5.webp"), downloadUrl: macDownloadUrl, publisher: { "@id": organizationId }, featureList: ["Native coding agent interface", "Project conversations", "Agent selection", "Code change review"], potentialAction: { "@type": "DownloadAction", name: "Download Nap for macOS", target: macDownloadUrl } };
}

export function homeSchema() {
  const appId = `${site.url}/#app`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...webPageSchema(pages.home), mainEntity: { "@id": appId }, about: { "@id": appId } },
      softwareSchema(),
    ],
  };
}
