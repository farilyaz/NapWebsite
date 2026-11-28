import type { MetadataRoute } from "next";
import { site, pages, isIndexable } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  // The site is a single page now; retired pages 308-redirect to it.
  return [{ url: new URL(pages.home.path, site.url).toString() }];
}
