import Link from "next/link";
import DocPage, { Keys, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.terminals);

export default function Page() {
  return (
    <DocPage page={pages.terminals} title="Terminals and actions" lead="Run commands beside a thread, and save the ones you repeat.">
      <h2 id="terminals">Terminals</h2>
      <p>Press <Keys of="⌘ J" /> to show or hide the terminal. It opens in the thread’s workspace, so a thread in a worktree gets a terminal in that worktree.</p>
      <Ref head={["Action", "Keys"]} rows={[
        [<>Show or hide</>, <><Keys of="⌘ J" /></>],
        [<>New terminal</>, <><Keys of="⌘ N" /></>],
        [<>Split</>, <><Keys of="⌘ D" /></>],
        [<>Split vertically</>, <><Keys of="⌘ ⇧ D" /></>],
        [<>Close</>, <><Keys of="⌘ W" /></>],
      ]} />
      <p>Apart from <Keys of="⌘ J" />, these apply while a terminal has focus. Elsewhere <Keys of="⌘ N" /> starts a thread and <Keys of="⌘ D" /> shows changes.</p>
      <h2 id="actions">Project actions</h2>
      <p>An action is a saved command, such as your dev server or test suite. Add one from the project’s actions menu, give it a name, command and icon, and run it from there.</p>
      <ul>
        <li><strong>Run on worktree creation</strong> turns an action into a setup script. The agent starts right away, or waits until it finishes.</li>
        <li><strong>Preview URL</strong> opens a page in Nap’s browser when the action runs.</li>
        <li><strong>Shortcut</strong> binds a key to it.</li>
      </ul>
      <h2 id="share">Share actions</h2>
      <p>Put actions in <Link href={pages.napJson.path} prefetch={false}>nap.json</Link> to share them through Git. Teammates can import them when they open the repository in Nap.</p>
      <h2 id="env">Variables in scripts</h2>
      <Ref head={["Variable", "Value"]} rows={[
        [<><code key="c">NAP_PROJECT_ROOT</code></>, <>Path to the project’s main checkout</>],
        [<><code key="c">NAP_WORKTREE_PATH</code></>, <>Path to the worktree, when there is one</>],
      ]} />
    </DocPage>
  );
}
