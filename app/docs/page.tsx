import Link from "next/link";
import DocPage from "./doc-page";
import { pages, pageMetadata } from "../lib/seo";
import styles from "./docs.module.css";

export const metadata = pageMetadata(pages.docs);

export default function Page() {
  return (
    <DocPage page={pages.docs} title="Introduction" lead="Nap is a Mac app for working with Claude Code, Codex and Cursor in one place.">
      <p>Nap runs the coding agents you already have on your own Mac. You open a project, start a thread, and describe a task. The agent works in your real files with its own command-line tool and your own account. Nap gives you one place to follow along, queue the next step, run several threads at once, and review the result before you commit it.</p>
      <p>New here? Start with the <Link href={pages.start.path} prefetch={false}>Quickstart</Link>. It takes about five minutes.</p>
      <h2 id="start">Get started</h2>
      <ul className={styles.index}>
        <li><Link href={pages.start.path} prefetch={false}><strong>Quickstart</strong>Install Nap and finish your first task.</Link></li>
        <li><Link href={pages.agents.path} prefetch={false}><strong>Connect agents</strong>Set up Claude Code, Codex and Cursor.</Link></li>
        <li><Link href={pages.concepts.path} prefetch={false}><strong>Core concepts</strong>Projects, spaces, threads and their states.</Link></li>
      </ul>
      <h2 id="guides">Guides</h2>
      <ul className={styles.index}>
        <li><Link href={pages.composer.path} prefetch={false}><strong>Composer and queue</strong>Prompts, models, follow-ups and steering.</Link></li>
        <li><Link href={pages.worktrees.path} prefetch={false}><strong>Git worktrees</strong>Run threads in parallel without collisions.</Link></li>
        <li><Link href={pages.review.path} prefetch={false}><strong>Review changes</strong>Diffs, commits and pull requests.</Link></li>
        <li><Link href={pages.terminals.path} prefetch={false}><strong>Terminals and actions</strong>Save and run the commands you use most.</Link></li>
        <li><Link href={pages.browser.path} prefetch={false}><strong>Browser and screenshots</strong>Preview your app and capture what you see.</Link></li>
      </ul>
      <h2 id="reference">Reference</h2>
      <ul className={styles.index}>
        <li><Link href={pages.napJson.path} prefetch={false}><strong>nap.json</strong>Share scripts and defaults with your team.</Link></li>
        <li><Link href={pages.shortcuts.path} prefetch={false}><strong>Keyboard shortcuts</strong>Every default, and how to change it.</Link></li>
        <li><Link href={pages.settings.path} prefetch={false}><strong>Settings</strong>What each page controls.</Link></li>
        <li><Link href={pages.data.path} prefetch={false}><strong>Files and data</strong>Where everything lives on disk.</Link></li>
      </ul>
      <h2 id="help">Help</h2>
      <ul className={styles.index}>
        <li><Link href={pages.security.path} prefetch={false}><strong>Security and privacy</strong>Agent access and the analytics we collect.</Link></li>
        <li><Link href={pages.troubleshooting.path} prefetch={false}><strong>Troubleshooting</strong>Fixes for common problems.</Link></li>
        <li><Link href={pages.faq.path} prefetch={false}><strong>FAQ</strong>Short answers to common questions.</Link></li>
      </ul>
    </DocPage>
  );
}
