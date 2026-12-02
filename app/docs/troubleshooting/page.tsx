import Link from "next/link";
import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import { macDownloadUrl } from "../../lib/releases";

export const metadata = pageMetadata(pages.troubleshooting);

export default function Troubleshooting() {
  return (
    <DocPage page={pages.troubleshooting} title="Troubleshooting" lead="Quick fixes for the usual problems.">
      <h2 id="open">Nap won’t open</h2>
      <p>You need Apple silicon and macOS 13 or later. Open Nap from Applications, not from the disk image. If macOS says it’s damaged, delete it and <a href={macDownloadUrl}>download it again</a>.</p>
      <h2 id="missing">An agent is missing</h2>
      <ol>
        <li>In a terminal, run <code>claude --version</code>, <code>codex --version</code> or <code>agent --version</code>.</li>
        <li>If it isn’t found, <Link href={pages.agents.path} prefetch={false}>install it</Link>.</li>
        <li>If it works, refresh <strong>Settings → Providers</strong> and check that the agent is on. You can also set its path there.</li>
      </ol>
      <h2 id="signed-out">An agent is signed out</h2>
      <p>Run its <Link href={`${pages.agents.path}#sign-in`} prefetch={false}>login command</Link> again, then refresh it in <strong>Settings → Providers</strong>.</p>
      <h2 id="stuck">A thread is stuck</h2>
      <p>Look for “Pending Approval” or “Awaiting Input”: it may be waiting for you. Check your usage limits too. Otherwise stop the thread and send a follow-up, or restart Nap.</p>
      <h2 id="worktree">A worktree won’t start</h2>
      <p>The project must be a Git repository with a base branch selected. New worktrees leave out uncommitted changes, so commit what the agent needs. You may also need to install dependencies in the new folder.</p>
      <h2 id="pull-requests">Pull requests don’t work</h2>
      <p>For GitHub, run <code>gh auth login</code> in a terminal, then try again.</p>
      <h2 id="updates">An update won’t install</h2>
      <p>Quit Nap, <a href={macDownloadUrl}>download the latest version</a> and replace the copy in Applications. Leave the <code>.nap</code> folder in your home folder alone: your data is there.</p>
      <h2 id="help">Still stuck?</h2>
      <p>Message <a href="https://x.com/napdotcx">@napdotcx</a> on X with your Nap and macOS versions, the agent you used, and what happened. Remove passwords, keys and private code first.</p>
    </DocPage>
  );
}
