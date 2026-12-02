"use client";

import { useEffect, useState } from "react";
import styles from "./docs.module.css";

export default function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try { await navigator.clipboard.writeText(command); setCopied(true); } catch { /* The command stays selectable. */ }
  }

  return (
    <div className={styles.command}>
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label={`Copy ${command}`}><span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button>
    </div>
  );
}
