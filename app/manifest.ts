import type { MetadataRoute } from "next";
import { site } from "./lib/seo";
import images from "./lib/image-assets.json";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#1d55a8",
    theme_color: "#0e3478",
    icons: [
      { src: images["nap-ghost-icon-192.png"].src, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: images["nap-ghost-icon-512.png"].src, sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
