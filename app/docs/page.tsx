import Link from "next/link";
import DocPage, { Shot } from "./doc-page";
import { pages, pageMetadata } from "../lib/seo";
import styles from "./docs.module.css";

export const metadata = pageMetadata(pages.docs);

export default function Page() {
  return (
    <DocPage page={pages.docs} title="Introduction" lead="Nap is a Mac app for working with Claude Code, Codex and Cursor in one place.">
      <p>Nap runs the coding agents you already have on your own Mac. You open a project, create a space, and describe a task. Each space is an isolated copy of your project, so an agent can work without touching your own checkout. Nap gives you one place to follow along, queue the next step, run several at once, and review the result before you commit it.</p>
      <Shot name="workspace" alt="Nap: agents and spaces on the left, a new space with a prompt in the middle, changed files on the right." />
      <p>New here? Start with the <Link href={pages.start.path} prefetch={false}>Quickstart</Link>. It takes about five minutes.</p>
      <h2 id="start">Get started</h2>
      <ul className={styles.index}>
        <li><Link href={pages.start.path} prefetch={false}><strong>Quickstart</strong>Install Nap and finish your first task.</Link></li>
        <li><Link href={pages.agents.path} prefetch={false}><strong>Connect agents</strong>Set up Claude Code, Codex and Cursor.</Link></li>
        <li><Link href={pages.concepts.path} prefetch={false}><strong>Core concepts</strong>Projects, spaces and isolated copies.</Link></li>
      </ul>
      <h2 id="guides">Guides</h2>
      <ul className={styles.index}>
        <li><Link href={pages.composer.path} prefetch={false}><strong>Composer and queue</strong>Prompts, models and follow-ups.</Link></li>
        <li><Link href={pages.worktrees.path} prefetch={false}><strong>Git worktrees</strong>How isolated copies work.</Link></li>
        <li><Link href={pages.review.path} prefetch={false}><strong>Review changes</strong>Check the changes, then commit and push.</Link></li>
        <li><Link href={pages.terminals.path} prefetch={false}><strong>Terminal and scripts</strong>Save and run the commands you use most.</Link></li>
      </ul>
      <h2 id="reference">Reference</h2>
      <ul className={styles.index}>
        <li><Link href={pages.napJson.path} prefetch={false}><strong>nap.json</strong>Share scripts and defaults with your team.</Link></li>
        <li><Link href={pages.shortcuts.path} prefetch={false}><strong>Keyboard shortcuts</strong>The main ones, and how to change them.</Link></li>
        <li><Link href={pages.settings.path} prefetch={false}><strong>Settings</strong>What each one does.</Link></li>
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
