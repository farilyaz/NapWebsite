import Link from "next/link";
import DocPage, { Shot } from "./doc-page";
import { pages, pageMetadata } from "../lib/seo";
import styles from "./docs.module.css";

export const metadata = pageMetadata(pages.docs);

export default function DocsHome() {
  return (
    <DocPage page={pages.docs} title="Welcome to Nap" lead="One Mac app for Claude Code, Codex and Cursor. Give them work, follow along, and review what they changed.">
      <Shot name="workspace" caption="Projects on the left, the conversation in the middle, files on the right." />
      <ul className={styles.cards}>
        <li><Link href={pages.start.path} prefetch={false}><strong>Getting started</strong>Install Nap and send your first task.</Link></li>
        <li><Link href={pages.agents.path} prefetch={false}><strong>Your agents</strong>Sign in to the agents you use.</Link></li>
        <li><Link href={pages.features.path} prefetch={false}><strong>Features</strong>What Nap can do, at a glance.</Link></li>
        <li><Link href={pages.troubleshooting.path} prefetch={false}><strong>Troubleshooting</strong>Quick fixes, and how to reach us.</Link></li>
      </ul>
    </DocPage>
  );
}
