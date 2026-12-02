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
  docs: {
    path: "/docs", title: pageTitle("Docs"),
    description: "Nap documentation: install the Mac app, connect Claude Code, Codex, and Cursor, learn the features, and fix common problems.",
    keywords: ["Nap docs", "Nap documentation", "Nap help"],
  },
  start: {
    path: "/docs/getting-started", title: pageTitle("Getting Started"),
    description: "Install Nap on your Mac, open a project, connect a coding agent, and send your first task. What you need and what to do, step by step.",
    keywords: ["install Nap", "Nap setup", "Nap getting started"],
  },
  agents: {
    path: "/docs/agents", title: pageTitle("Set Up Your Agents"),
    description: "Connect Claude Code, Codex, and Cursor to Nap. How signing in works, how to switch models, and how approvals keep you in control.",
    keywords: ["Nap Claude Code", "Nap Codex", "Nap Cursor"],
  },
  features: {
    path: "/docs/features", title: pageTitle("Features"),
    description: "A tour of the Nap workspace: spaces and threads, queued follow-ups, worktrees, code review, terminals, source control, and more.",
    keywords: ["Nap features", "Nap worktrees", "Nap code review"],
  },
  shortcuts: {
    path: "/docs/shortcuts", title: pageTitle("Keyboard Shortcuts"),
    description: "The default keyboard shortcuts in Nap for threads, the composer, models, code changes, and terminals, and how to change them.",
    keywords: ["Nap shortcuts", "Nap keybindings"],
  },
  troubleshooting: {
    path: "/docs/troubleshooting", title: pageTitle("Troubleshooting"),
    description: "Fix common problems in Nap: installing the app, an agent that is missing or signed out, worktrees, updates, and getting help.",
    keywords: ["Nap troubleshooting", "Nap not working", "Nap support"],
  },
  design: {
    path: "/docs/design", title: pageTitle("Images & Design"),
    description: "Nap screenshots, the ghost logo, and the brand colours. Download them for an article, a video, or a post about Nap.",
    keywords: ["Nap logo", "Nap screenshots", "Nap press kit"],
  },
  about: {
    path: "/docs/about", title: pageTitle("About"),
    description: "What Nap is and who it is for: one Mac app for working with your coding agents, from the first prompt to the reviewed change.",
    keywords: ["about Nap", "what is Nap", "Nap app"],
  },
  blog: {
    path: "/docs/blog", title: pageTitle("Blog"),
    description: "Notes from the people making Nap: why we built it, how to work with coding agents in parallel, and what comes next.",
    keywords: ["Nap blog", "coding agents blog"],
  },
  vision: {
    path: "/docs/blog/why-we-made-nap", title: pageTitle("Why We Made This App"),
    headline: "Why we made this app", published: "2026-11-01",
    description: "Why we are building Nap: a calmer home for coding agents today, and a long-term vision for cloud workspaces, continuity, and more thoughtful collaboration.",
    keywords: ["why Nap", "Nap vision", "cloud coding workspace"],
  },
  parallel: {
    path: "/docs/blog/parallel-coding-agents", title: pageTitle("Parallel Coding Agents"),
    headline: "How to run parallel coding agents", published: "2026-10-30",
    description: "Learn how to divide coding tasks, isolate agents with Git worktrees, and review parallel changes. A practical guide from Nap, the AI coding app for Mac.",
    keywords: ["Nap parallel agents", "parallel coding agents", "Git worktrees"],
  },
  ade: {
    path: "/docs/blog/nap-agentic-development-environment", title: pageTitle("Agentic Development Environment for Mac"),
    headline: "Nap and the agentic development environment", published: "2026-10-30",
    description: "What is an agentic development environment? Explore how the Nap app brings coding agents, project conversations, and code review into one Mac workspace.",
    keywords: ["Nap ADE", "agentic development environment", "AI coding workspace for Mac"],
  },
};

export type Page = (typeof pages)[keyof typeof pages];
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
      site: "@napdotcx",
      creator: "@napdotcx",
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
      { "@type": "Organization", "@id": organizationId, name: site.name, alternateName: site.alternateName, url: site.url, logo: { "@type": "ImageObject", url: absolute(site.logo), width: 256, height: 256 }, sameAs: ["https://x.com/napdotcx"] },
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

export const blogPosts = [pages.vision, pages.parallel, pages.ade];

export function docSchema(page: Page) {
  const webPage = webPageSchema(page, page === pages.about ? "AboutPage" : page === pages.blog ? "CollectionPage" : "WebPage");
  if (!("published" in page)) return { "@context": "https://schema.org", "@graph": [webPage] };
  return {
    "@context": "https://schema.org",
    "@graph": [webPage, {
      "@type": "BlogPosting", "@id": `${absolute(page.path)}#article`, headline: page.headline,
      description: page.description, datePublished: page.published, url: absolute(page.path),
      image: absolute(site.image), inLanguage: "en", mainEntityOfPage: { "@id": webPage["@id"] },
      author: { "@id": organizationId }, publisher: { "@id": organizationId },
    }],
  };
}
