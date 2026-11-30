"use client";

import { useState } from "react";
import { macDownloadUrl } from "../lib/releases";
import images from "../lib/image-assets.json";

type Props = { compact?: boolean; appearance?: "dark" | "light"; location: "header" | "hero" | "closing" | "guide" };

export default function NapDownloadCta({ compact = false, appearance = "dark", location }: Props) {
  const [openUrl, setOpenUrl] = useState<string>();

  function trackDownload() {
    const token = globalThis.crypto?.randomUUID?.();
    if (!token) return;
    setOpenUrl(`nap://attribution?token=${token}`);
    void import("../lib/analytics")
      .then(({ initializeAnalytics }) => initializeAnalytics())
      .then((analytics) => analytics?.capture("nap_download_clicked", {
        attribution_token: token,
        download_location: location,
      }))
      .catch(() => { /* The download works if analytics is unavailable. */ });
  }

  return (
    <>
      <a href={macDownloadUrl} onClick={trackDownload} className={`nap-mac-download${compact ? " nap-nav-download" : ""}${appearance === "light" ? " nap-mac-download-light" : ""}`} data-download-location={location} aria-label="Download Nap for macOS">
        <span>{compact ? "Download" : "Download for macOS"}</span>
        <img src={images["apple-mark.svg"].src} width={15} height={18} alt="" aria-hidden="true" />
      </a>
      {openUrl && <a className="nap-open-app" href={openUrl}>Open Nap after installing</a>}
    </>
  );
}
