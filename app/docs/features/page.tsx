import Link from "next/link";
import DocPage, { Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.features);

export default function Features() {
  return (
    <DocPage page={pages.features} title="Features" lead="A tour of the workspace, and what each part is for.">
      <h2 id="spaces">Spaces and threads</h2>
      <p>Every project has a space, and every task has a thread inside it. The sidebar shows which threads are working, finished or waiting for you. Pin the ones you need, settle the ones that are done, and archive the rest.</p>
      <Shot name="parallel" caption="Three projects, each with its own threads." narrow />
      <h2 id="conversation">One conversation per task</h2>
      <p>The request, the replies and every command the agent ran stay together, so you can see how it got to an answer. Attach files or images to a message when words aren’t enough.</p>
      <Shot name="conversation" caption="Commands and edits appear in line with the reply." />
      <h2 id="queue">Queue and steer</h2>
      <p>Keep typing while an agent works. Follow-ups wait in a queue above the composer, where you can edit, remove or send them right away. Press <kbd>⌘ ⇧ ↵</kbd> to steer with a queued message. Not ready to send? <kbd>⌘ S</kbd> stashes a draft for later.</p>
      <Shot name="queue" caption="Follow-ups wait their turn above the composer." />
      <h2 id="worktrees">Worktrees</h2>
      <p>Start a thread in its own Git worktree and it gets a separate folder and branch, so two agents don’t edit the same files. Worktrees don’t separate everything: ports, databases and credentials are still shared. Our <Link href={pages.parallel.path}>parallel agents guide</Link> covers the details.</p>
      <h2 id="review">Review the changes</h2>
      <p>Press <kbd>⌘ D</kbd> to open the diff. Read it like any other code review: what changed, whether it stayed on task, and whether the tests still pass.</p>
      <h2 id="source-control">Commit and pull requests</h2>
      <p>Commit, push and open pull requests without leaving Nap. GitHub features use the GitHub CLI, so sign in with <code>gh auth login</code> first.</p>
      <h2 id="terminal">Terminals and actions</h2>
      <p>Press <kbd>⌘ J</kbd> for a terminal in the project. Save commands you run often, like a dev server or test suite, as project actions. An action can also run on its own when a worktree is created.</p>
      <h2 id="preview">Files and previews</h2>
      <p>Browse and search the project’s files, and open a running site in the built-in browser next to the conversation.</p>
      <h2 id="usage">Usage limits</h2>
      <p>See how much of your agents’ plans you’ve used, where the provider reports it, so a limit doesn’t catch you mid-task.</p>
      <h2 id="yours">Make it yours</h2>
      <p>Themes, fonts, colours, notifications and shortcuts are all in Settings.</p>
    </DocPage>
  );
}
