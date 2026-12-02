import Link from "next/link";
import DocPage, { Keys, Code } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.start);

export default function Page() {
  return (
    <DocPage page={pages.start} title="Quickstart" lead="Install Nap, connect an agent, and finish your first task.">
      <h2 id="requirements">Requirements</h2>
      <ul>
        <li>A Mac with Apple silicon, on macOS 13 or later</li>
        <li>An account for at least one of Claude Code, Codex or Cursor</li>
        <li>That agent’s command-line tool, installed and signed in</li>
        <li>Git, for branches, worktrees and reviewing changes</li>
      </ul>
      <p>On Windows, Linux or an Intel Mac? <Link href="/waitlist" prefetch={false}>Join the waitlist</Link>.</p>
      <h2 id="install">1. Install Nap</h2>
      <ol>
        <li><Link href="/" prefetch={false}>Download Nap</Link> and open the disk image.</li>
        <li>Drag Nap into Applications.</li>
        <li>Open it from Applications, not from the disk image.</li>
      </ol>
      <h2 id="connect">2. Connect an agent</h2>
      <p>If you already use Claude Code, Codex or Cursor in a terminal, Nap should find it. Open <strong>Settings → Providers</strong> and check that it shows as ready. Otherwise follow <Link href={pages.agents.path} prefetch={false}>Connect agents</Link>.</p>
      <h2 id="project">3. Open a project</h2>
      <p>Add a folder from your Mac, or clone a repository by pasting its URL. A Git repository works best, because Nap can then show changes, switch branches and create worktrees.</p>
      <h2 id="first-task">4. Send your first task</h2>
      <ol>
        <li>Press <Keys of="⌘ N" /> to start a thread.</li>
        <li>Press <Keys of="⌘ ⇧ M" /> to choose a model.</li>
        <li>Describe one small, checkable task, then send it.</li>
      </ol>
      <p>A good first prompt says what to change, where, and how to check it:</p>
      <Code>{`The date on the invoice page shows in US format.
Change it to the user's locale. The formatter is in src/lib/dates.ts.
Run the tests in src/lib when you're done.`}</Code>
      <h2 id="review">5. Review the result</h2>
      <p>Press <Keys of="⌘ D" /> to see what changed. Ask for corrections in the same thread, and commit when you’re happy. See <Link href={pages.review.path} prefetch={false}>Review changes</Link>.</p>
      <h2 id="next">Next steps</h2>
      <ul>
        <li>Learn how <Link href={pages.concepts.path} prefetch={false}>spaces and threads</Link> are organized.</li>
        <li>Run two tasks at once with <Link href={pages.worktrees.path} prefetch={false}>Git worktrees</Link>.</li>
        <li>Share setup scripts with your team in <Link href={pages.napJson.path} prefetch={false}>nap.json</Link>.</li>
      </ul>
    </DocPage>
  );
}
