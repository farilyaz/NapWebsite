import Link from "next/link";
import DocPage, { Ref, Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.terminals);

export default function Page() {
  return (
    <DocPage page={pages.terminals} title="Terminal and scripts" lead="Run commands beside a space, and save the ones you repeat.">
      <h2 id="terminal">Terminal</h2>
      <p>Open <strong>Terminal</strong> on the right. It starts in the space’s own copy, so anything you run uses that branch and those files.</p>
      <h2 id="scripts">Run scripts</h2>
      <p>Open <strong>Run scripts</strong> to save the commands you use most, such as your dev server or test suite. Add a setup script, or choose <strong>Add script</strong> from the menu.</p>
      <Shot name="script" alt="The dialog for adding a script, with a name and a command." />
      <h2 id="share">Share scripts</h2>
      <p>Put scripts in <Link href={pages.napJson.path} prefetch={false}>nap.json</Link> to share them through Git, run them when a space is created, or open a preview.</p>
      <h2 id="env">Variables in scripts</h2>
      <Ref head={["Variable", "Value"]} rows={[
        [<><code key="c">NAP_PROJECT_ROOT</code></>, <>Path to the project’s main checkout</>],
        [<><code key="c">NAP_WORKTREE_PATH</code></>, <>Path to the space’s copy</>],
      ]} />
    </DocPage>
  );
}
