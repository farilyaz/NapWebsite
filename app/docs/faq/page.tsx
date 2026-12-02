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
      <p>The agents are the same. Nap adds one view of every thread, a queue, worktrees, diffs, approvals and pull requests.</p>
      <h3>Does it replace my editor?</h3>
      <p>No. Agents change your real files, so keep using the editor you like.</p>
      <h2 id="agents">Agents</h2>
      <h3>Can I use more than one agent in a project?</h3>
      <p>Yes. Each thread uses one, and different threads can use different ones.</p>
      <h3>Can I use two accounts for the same agent?</h3>
      <p>Yes. Add it twice in <strong>Settings → Providers</strong>. See <Link href={`${pages.agents.path}#accounts`} prefetch={false}>Connect agents</Link>.</p>
      <h3>Why can’t I change the model in this thread?</h3>
      <p>Some providers fix the model once a conversation starts. Open a new thread.</p>
      <h3>Can I see my usage?</h3>
      <p>Yes, where the provider reports it.</p>
      <h2 id="work">Working</h2>
      <h3>Do I need Git?</h3>
      <p>You can open any folder, but changes, branches, worktrees and pull requests need a Git repository.</p>
      <h3>Can agents work while my Mac sleeps?</h3>
      <p>No. They run on your Mac, so it has to be awake.</p>
      <h3>Will two agents overwrite each other?</h3>
      <p>They can if they share a checkout. Give each thread a <Link href={pages.worktrees.path} prefetch={false}>worktree</Link>.</p>
      <h3>What happens to threads when I quit?</h3>
      <p>Their history stays. Running work stops. <strong>Continue threads after restarts</strong> can resume it, and is off by default.</p>
      <h2 id="data">Data</h2>
      <h3>Where are my threads stored?</h3>
      <p>On your Mac, in <code>~/.nap</code>. See <Link href={pages.data.path} prefetch={false}>Files and data</Link>.</p>
      <h3>Does Nap collect my code?</h3>
      <p>Nap’s analytics don’t include code or prompts. Your agent’s provider does receive what the agent reads. See <Link href={pages.security.path} prefetch={false}>Security and privacy</Link>.</p>
    </DocPage>
  );
}
