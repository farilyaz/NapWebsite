import Link from "next/link";
import DocPage, { Shot } from "./doc-page";
import { pages, pageMetadata } from "../lib/seo";
import styles from "./docs.module.css";

export const metadata = pageMetadata(pages.docs);

export default function DocsHome() {
  return (
    <DocPage page={pages.docs} title="Nap docs" lead="Everything you need to get Nap running, and everything to try when it isn’t.">
      <Shot name="workspace" caption="Your spaces on the left, the conversation in the middle, the project on the right." />
      <h2 id="start">Where to start</h2>
      <ul className={styles.list}>
        <li><Link href={pages.start.path}><strong>Getting started</strong>Install Nap, open a project and send a first task.</Link></li>
        <li><Link href={pages.agents.path}><strong>Your agents</strong>Connect Claude Code, Codex and Cursor.</Link></li>
        <li><Link href={pages.features.path}><strong>Features</strong>Threads, queues, worktrees, code review and terminals.</Link></li>
        <li><Link href={pages.shortcuts.path}><strong>Shortcuts</strong>The default keys, and how to change them.</Link></li>
        <li><Link href={pages.troubleshooting.path}><strong>Troubleshooting</strong>An agent is missing, an update is stuck, something looks wrong.</Link></li>
      </ul>
      <h2 id="more">More about Nap</h2>
      <ul className={styles.list}>
        <li><Link href={pages.about.path}><strong>About</strong>What Nap is and who it’s for.</Link></li>
        <li><Link href={pages.blog.path}><strong>Blog</strong>Why we made it, and guides to working with agents.</Link></li>
        <li><Link href={pages.design.path}><strong>Images & design</strong>Screenshots, logos and colours you can use.</Link></li>
      </ul>
    </DocPage>
  );
}
