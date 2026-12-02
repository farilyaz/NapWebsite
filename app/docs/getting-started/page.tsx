import Link from "next/link";
import DocPage, { Keys, Code, Note, Shot } from "../doc-page";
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
        <li>Git, and the GitHub CLI signed in to your account</li>
      </ul>
      <p>On Windows, Linux or an Intel Mac? <Link href="/waitlist" prefetch={false}>Join the waitlist</Link>.</p>
      <h2 id="install">1. Install Nap</h2>
      <ol>
        <li><Link href="/" prefetch={false}>Download Nap</Link> and open the disk image.</li>
        <li>Drag Nap into Applications.</li>
        <li>Open it from Applications, not from the disk image.</li>
      </ol>
      <h2 id="github">2. Sign in to GitHub</h2>
      <p>Nap works with GitHub repositories. Sign in once in a terminal:</p>
      <Code>{`gh auth login`}</Code>
      <h2 id="connect">3. Connect an agent</h2>
      <p>If you already use Claude Code, Codex or Cursor in a terminal, its models should appear in Nap. If they don’t, see <Link href={pages.agents.path} prefetch={false}>Connect agents</Link>.</p>
      <h2 id="project">4. Open a project</h2>
      <p>Press <strong>+</strong> beside Spaces. Open a folder on your Mac, or clone a repository.</p>
      <Shot name="repos" alt="The menu beside Spaces, with the options to pick a project, open one, or clone a repository." />
      <Note><p><strong>Is your folder on GitHub yet?</strong> If it has no GitHub remote, Nap offers to create a private repository, link the folder and push the current branch. Press Create only if you want that.</p></Note>
      <h2 id="first-task">5. Send your first task</h2>
      <ol>
        <li>Press <strong>Create</strong> for a new space.</li>
        <li>Press <Keys of="⌘ ⇧ M" /> to choose a model.</li>
        <li>Describe one small task you can check, then send it.</li>
      </ol>
      <p>A good first prompt says what to change, where, and how to check it:</p>
      <Code>{`The date on the invoice page shows in US format.
Change it to the user's locale. The formatter is in src/lib/dates.js.
Run the tests when you're done.`}</Code>
      <h2 id="review">6. Review the result</h2>
      <p>Open <strong>Updates</strong> on the right to see what changed. See <Link href={pages.review.path} prefetch={false}>Review changes</Link>.</p>
    </DocPage>
  );
}
