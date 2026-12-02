import Link from "next/link";
import DocPage, { Keys, Code, Note, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.worktrees);

export default function Page() {
  return (
    <DocPage page={pages.worktrees} title="Git worktrees" lead="Give each thread its own folder and branch, so agents can work side by side.">
      <p>A Git worktree is a second checkout of the same repository. Threads in separate worktrees can edit the same file without overwriting each other, and you bring the branches together when they’re ready.</p>
      <h2 id="choose">Local checkout or worktree?</h2>
      <Ref head={["", "Local checkout", "Worktree"]} rows={[
        [<>Files</>, <>Your current folder</>, <>A new folder</>],
        [<>Branch</>, <>The one you have checked out</>, <>A new branch</>],
        [<>Uncommitted work</>, <>Visible to the agent</>, <>Not included</>],
        [<>Dependencies</>, <>Already installed</>, <>Need installing</>],
        [<>Good for</>, <>Quick edits, questions, pairing</>, <>Parallel or long-running tasks</>],
      ]} />
      <h2 id="create">Create one</h2>
      <p>Press <Keys of="⌘ ⇧ X" /> in a new thread to choose its workspace, and <Keys of="⌘ ⇧ G" /> to choose the base branch. <Keys of="⌘ ⇧ L" /> picks the previous worktree again. To start a thread in your current checkout, press <Keys of="⌘ ⇧ N" />.</p>
      <p>New threads use your local checkout by default. Change that in <strong>Settings → General → New threads</strong>, per project, or for everyone on the repository in <Link href={pages.napJson.path} prefetch={false}>nap.json</Link>.</p>
      <h2 id="location">Where they live</h2>
      <Code>{`~/.nap/userdata/worktrees/<repository>/<branch>`}</Code>
      <p>They’re ordinary worktrees. <code>git worktree list</code> shows them, and you can open them in any editor.</p>
      <h2 id="base">Base branch</h2>
      <p>A worktree starts from a commit, so commit anything the agent needs first. Turn on <strong>Start from origin</strong> to use the latest matching branch on origin instead of your local copy.</p>
      <h2 id="setup">Set up automatically</h2>
      <p>A fresh worktree has no <code>node_modules</code>, build output or untracked files such as <code>.env</code>. Add a script that runs on creation:</p>
      <Code>{`{
  "scripts": [
    {
      "name": "Setup",
      "command": "npm ci && cp \\"$NAP_PROJECT_ROOT/.env\\" .env",
      "runOnWorktreeCreate": true,
      "async": false
    }
  ]
}`}</Code>
      <p><code>NAP_PROJECT_ROOT</code> is your main checkout. <code>async: false</code> holds the agent until the script ends.</p>
      <Note><p>Copying <code>.env</code> gives the agent whatever secrets are in it. Use development credentials.</p></Note>
      <h2 id="submodules">Submodules</h2>
      <p>New worktrees initialize submodules recursively by default. Set <code>worktreeSubmodules</code> to <code>top-level</code> or <code>none</code> to change that.</p>
      <h2 id="shared">What’s still shared</h2>
      <p>Worktrees separate files, and nothing else. Ports, databases, caches, containers and credentials are shared. Give each dev server its own port, and don’t run two migrations against one database.</p>
      <h2 id="merge">Bring the work together</h2>
      <ol>
        <li>Review the first branch on its own and run its tests.</li>
        <li>Merge it.</li>
        <li>Update the next branch from the base, rerun its tests, then merge that.</li>
      </ol>
      <p>A clean merge only means the text combined. Test the result.</p>
      <h2 id="cleanup">Clean up</h2>
      <p>Cleanup is off by default. In <strong>Settings → Storage</strong> you can remove worktrees that are old, merged, unchanged, or belong to a deleted thread. Nap leaves a worktree alone if it has uncommitted changes, an open terminal, or a thread that’s still active.</p>
    </DocPage>
  );
}
