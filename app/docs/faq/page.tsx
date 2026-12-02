import Link from "next/link";
import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.faq);

export default function Page() {
  return (
    <DocPage page={pages.faq} title="FAQ" lead="Short answers to common questions.">
      <h2 id="general">General</h2>
      <h3>Does Nap include an AI model?</h3>
      <p>No. It runs Claude Code, Codex and Cursor with your own accounts. Your plans, limits and bills stay with them.</p>
      <h3>Which platforms does it support?</h3>
      <p>Macs with Apple silicon, on macOS 13 or later. For anything else, <Link href="/waitlist" prefetch={false}>join the waitlist</Link>.</p>
      <h3>How is this different from a terminal?</h3>
      <p>The agents are the same. Nap adds one view of all your work, an isolated copy for each task, a queue, and a place to review changes.</p>
      <h3>Does it replace my editor?</h3>
      <p>No. Open any space in the editor you like. Keep using the one you have.</p>
      <h2 id="agents">Agents</h2>
      <h3>Can I use more than one agent in a project?</h3>
      <p>Yes. Different spaces can use different agents.</p>
      <h3>Why can’t I change the model in this thread?</h3>
      <p>Some providers fix the model once a conversation starts. Create a new space.</p>
      <h3>Can I see my usage?</h3>
      <p>Settings shows your token use for the month and the day.</p>
      <h2 id="work">Working</h2>
      <h3>Do I need GitHub?</h3>
      <p>Yes. Nap opens repositories linked to GitHub. If a folder isn’t linked, Nap offers to create a private repository for it.</p>
      <h3>Can agents work while my Mac sleeps?</h3>
      <p>No. They run on your Mac, so it has to be awake.</p>
      <h3>Will two agents overwrite each other?</h3>
      <p>No. Each space has its own <Link href={pages.worktrees.path} prefetch={false}>copy of the files</Link>. Ports and databases are still shared.</p>
      <h3>What happens to my work when I quit?</h3>
      <p>Its history stays. Running work stops. <strong>Continue threads after restarts</strong> can resume it, and is off by default.</p>
      <h2 id="data">Data</h2>
      <h3>Where is my work stored?</h3>
      <p>On your Mac, in <code>~/.nap</code>. See <Link href={pages.data.path} prefetch={false}>Files and data</Link>.</p>
      <h3>Does Nap collect my code?</h3>
      <p>Nap’s analytics don’t include code or prompts. Your agent’s provider does receive what the agent reads. See <Link href={pages.security.path} prefetch={false}>Security and privacy</Link>.</p>
    </DocPage>
  );
}
