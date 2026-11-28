import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const retiredPaths = [
  "/blogs", "/blogs/:path*",
  "/apply", "/signing-test",
  "/about", "/bet", "/docs", "/download", "/enterprise",
  "/wishlist", "/mobile-wishlist",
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
