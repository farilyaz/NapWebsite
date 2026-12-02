import Link from "next/link";
import DocPage, { Code, Note } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.worktrees);

export default function Page() {
  return (
    <DocPage page={pages.worktrees} title="Git worktrees" lead="Every space is an isolated copy of your project, made with a Git worktree.">
      <p>A Git worktree is a second checkout of the same repository, with its own folder and branch. Two agents can edit the same file in different spaces without overwriting each other.</p>
      <h2 id="location">Where they live</h2>
      <Code>{`~/.nap/userdata/worktrees/<project>/<space>`}</Code>
      <p>They’re ordinary worktrees. <code>git worktree list</code> shows them, and you can open them in any editor. Use <strong>Open</strong> in the Updates panel.</p>
      <h2 id="base">Base branch</h2>
      <p>By default a space starts from the latest matching branch on origin, not your local copy. Push anything the agent needs first, or turn off <strong>Start from origin</strong> in <Link href={pages.settings.path} prefetch={false}>Settings</Link>. Uncommitted work is never included.</p>
      <h2 id="setup">Set up automatically</h2>
      <p>A fresh copy has no <code>node_modules</code>, build output or untracked files such as <code>.env</code>. Add a setup script to <Link href={pages.napJson.path} prefetch={false}>nap.json</Link>:</p>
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
      <p>New copies initialize submodules recursively by default. Set <code>worktreeSubmodules</code> in <code>nap.json</code> to <code>top-level</code> or <code>none</code> to change that.</p>
      <h2 id="shared">What’s still shared</h2>
      <p>Worktrees separate files, and nothing else. Ports, databases, caches, containers and credentials are shared. Give each dev server its own port, and don’t run two migrations against one database.</p>
      <h2 id="merge">Bring the work together</h2>
      <ol>
        <li>Review the first branch on its own and run its tests.</li>
        <li>Merge it.</li>
        <li>Update the next branch from the base, rerun its tests, then merge that.</li>
      </ol>
      <p>A clean merge only means the text combined. Test the result.</p>
      <h2 id="disk">Disk space</h2>
      <p>Each copy has its own dependencies, so they add up. Check with <code>du -sh ~/.nap/userdata/worktrees/*</code>.</p>
    </DocPage>
  );
}
