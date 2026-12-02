import Link from "next/link";
import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import styles from "../docs.module.css";

export const metadata = pageMetadata(pages.about);

export default function About() {
  return (
    <DocPage page={pages.about} title="About Nap" lead="An app that supports your nap schedule. Your agents work while you don’t.">
      <p>Nap is a Mac app that puts your coding agents in one place. Open a project, describe what you want to build, fix or understand, pick an agent, and review what it changed.</p>
      <dl className={styles.facts}>
        <dt>Name</dt><dd>Nap, also known as Nap Code</dd>
        <dt>Platform</dt><dd>macOS 13 or later, Apple silicon</dd>
        <dt>Agents</dt><dd>Claude Code, Codex and Cursor</dd>
        <dt>Website</dt><dd>nap.cx</dd>
      </dl>
      <h2 id="why">Why it exists</h2>
      <p>Agents got good. Keeping track of them didn’t. Which conversation belongs to which project, what changed, and where you left off end up scattered across windows. Nap keeps the conversation and its results together. The longer story is in <Link href={pages.vision.path}>Why we made this app</Link>.</p>
      <h2 id="who">Who it’s for</h2>
      <p>People who build software with agents and want to stay in charge of the result. Nap doesn’t replace your agents or your judgement. It gives both somewhere better to work.</p>
      <h2 id="follow">Follow along</h2>
      <p>Product news is on X at <a href="https://x.com/napdotcx">@napdotcx</a>. Not on a Mac? <Link href="/waitlist" prefetch={false}>Join the waitlist</Link>.</p>
    </DocPage>
  );
}
