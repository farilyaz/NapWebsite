import type { Viewport } from "next";

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return children;
}
