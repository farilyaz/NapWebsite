import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const retiredPaths = [
  "/apply", "/signing-test",
  "/bet", "/download", "/enterprise",
  "/wishlist", "/mobile-wishlist",
];

// The old about page and blog now live under /docs. First match wins.
const movedPaths = [
  ["/about", "/docs/about"],
  ["/docs/browser", "/docs/terminals"],
  ["/docs/features", "/docs/concepts"],
  ["/blogs", "/docs/blog"],
  ["/blogs/:slug(why-we-made-nap|parallel-coding-agents|nap-agentic-development-environment)", "/docs/blog/:slug"],
  ["/blogs/:path*", "/docs/blog"],
];

const nextConfig: NextConfig = {
  experimental: {
    // Small stylesheets arrive with HTML instead of blocking first paint on another request.
    inlineCss: true,
  },
  async redirects() {
    const legacyHostRedirects = ["nap-code.com", "www.nap-code.com"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://www.nap.cx/:path*",
      permanent: true,
    }));
    return [
      ...legacyHostRedirects,
      ...movedPaths.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Retired pages (some still ranked in search) permanently redirect home so their link equity carries over.
      ...retiredPaths.map((source) => ({ source, destination: "/", permanent: true })),
    ];
  },
  async headers() {
    // Only content-versioned files get immutable caching; HTML stays revalidatable.
    return readdirSync(join(process.cwd(), "public"))
      .filter((file) => /-[a-f0-9]{8}\.(?:webp|png|svg|mp4)$/.test(file))
      .map((file) => ({
        source: `/${file}`,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      }));
  },
};

export default nextConfig;
