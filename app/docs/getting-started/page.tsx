import Link from "next/link";
import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import { macDownloadUrl } from "../../lib/releases";

export const metadata = pageMetadata(pages.start);

export default function GettingStarted() {
  return (
    <DocPage page={pages.start} title="Getting started" lead="From download to your first task in a few minutes.">
      <h2 id="requirements">What you need</h2>
      <ul>
        <li>A Mac with Apple silicon (M1 or newer), running macOS 13 or later.</li>
        <li>At least one agent: Claude Code, Codex or Cursor, with your own account for it.</li>
        <li>Git, if you want branches, worktrees and code review.</li>
      </ul>
      <p>On Windows, Linux or an Intel Mac? <Link href="/waitlist" prefetch={false}>Join the waitlist</Link>.</p>
      <h2 id="install">Install Nap</h2>
      <ol>
        <li><a href={macDownloadUrl}>Download Nap for macOS</a>.</li>
        <li>Open the downloaded file and drag Nap into Applications.</li>
        <li>Open Nap from Applications. It is signed and notarized by Apple’s Developer ID process.</li>
      </ol>
      <h2 id="connect">Connect an agent</h2>
      <p>Open Settings and go to Providers to see which agents Nap found on your Mac. If one is missing or signed out, follow the steps in <Link href={pages.agents.path}>Your agents</Link>.</p>
      <h2 id="project">Open a project</h2>
      <p>Choose a folder on your Mac, or clone a repository from GitHub. Each project gets its own space in the sidebar.</p>
      <h2 id="first-task">Send your first task</h2>
      <ol>
        <li>Press <kbd>⌘ N</kbd> to start a thread.</li>
        <li>Pick an agent and model next to the send button.</li>
        <li>Describe what you want. Start small, in a project you know well.</li>
        <li>When it finishes, press <kbd>⌘ D</kbd> to look through the changes before you keep them.</li>
      </ol>
      <p>Then do what the app is named after.</p>
    </DocPage>
  );
}
