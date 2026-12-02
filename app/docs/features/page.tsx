import DocPage, { Keys, Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import styles from "../docs.module.css";

export const metadata = pageMetadata(pages.features);

export default function Features() {
  return (
    <DocPage page={pages.features} title="Features" lead="The parts of Nap you’ll use every day.">
      <h2 id="threads">Spaces and threads</h2>
      <p>Each project is a space. Each task is a thread inside it. The sidebar shows what’s running, what’s finished, and what needs you.</p>
      <Shot name="parallel" caption="Several projects, each with its own threads." narrow />
      <h2 id="conversation">Conversations</h2>
      <p>Replies, commands and file edits appear in order, so you can see how an agent got its answer.</p>
      <Shot name="conversation" caption="A review, with every command it ran." />
      <h2 id="queue">Queue</h2>
      <p>Keep typing while an agent works. Messages wait above the composer, where you can edit, remove or send them. Press <Keys of="⌘ ⇧ ↵" /> to steer the agent with one now.</p>
      <Shot name="queue" caption="Messages waiting their turn." />
      <h2 id="review">Review and worktrees</h2>
      <p>Press <Keys of="⌘ D" /> to see what changed. To run agents side by side, start each thread in its own Git worktree: a separate folder and branch. Ports, databases and credentials are still shared.</p>
      <h2 id="more">Also built in</h2>
      <dl className={styles.grid}>
        <div><dt>Terminals</dt><dd>Press <Keys of="⌘ J" /> to open one.</dd></div>
        <div><dt>Project actions</dt><dd>Save the commands you run often.</dd></div>
        <div><dt>Source control</dt><dd>Commit, push and open pull requests.</dd></div>
        <div><dt>Files and browser</dt><dd>Search the project and preview a running site.</dd></div>
        <div><dt>Usage</dt><dd>See plan limits where the agent reports them.</dd></div>
        <div><dt>Appearance</dt><dd>Change themes, fonts and colours.</dd></div>
      </dl>
    </DocPage>
  );
}
