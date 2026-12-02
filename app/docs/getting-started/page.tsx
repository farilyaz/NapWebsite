import Link from "next/link";
import DocPage, { Keys } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import { macDownloadUrl } from "../../lib/releases";

export const metadata = pageMetadata(pages.start);

export default function GettingStarted() {
  return (
    <DocPage page={pages.start} title="Getting started" lead="From download to your first task in a few minutes.">
      <h2 id="requirements">Requirements</h2>
      <ul>
        <li>A Mac with Apple silicon, on macOS 13 or later</li>
        <li>An account with Claude Code, Codex or Cursor</li>
        <li>Git, for branches, worktrees and code review</li>
      </ul>
      <p>On Windows, Linux or an Intel Mac? <Link href="/waitlist" prefetch={false}>Join the waitlist</Link>.</p>
      <h2 id="install">Install</h2>
      <ol>
        <li><a href={macDownloadUrl}>Download Nap</a> and open the file.</li>
        <li>Drag Nap into Applications, then open it from there.</li>
        <li>In <strong>Settings → Providers</strong>, check that your agent is ready. If it isn’t, see <Link href={pages.agents.path} prefetch={false}>Your agents</Link>.</li>
      </ol>
      <h2 id="first-task">Your first task</h2>
      <ol>
        <li>Open a project folder, or clone one from GitHub.</li>
        <li>Press <Keys of="⌘ N" /> to start a thread.</li>
        <li>Choose a model beside the send button, then describe the task.</li>
        <li>When the agent is done, press <Keys of="⌘ D" /> to review the changes.</li>
      </ol>
      <p>Start with something small, in a project you know well.</p>
    </DocPage>
  );
}
