import Link from "next/link";
import DocPage, { Code } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.troubleshooting);

export default function Troubleshooting() {
  return (
    <DocPage page={pages.troubleshooting} title="Troubleshooting" lead="Quick fixes for the usual problems.">
      <h2 id="open">Nap won’t open</h2>
      <p>You need Apple silicon and macOS 13 or later. Open Nap from Applications, not from the disk image. If macOS says it’s damaged, delete it and <Link href="/" prefetch={false}>download it again</Link>.</p>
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
      <h2 id="setup-script">A setup script fails</h2>
      <p>Run the command yourself in a terminal inside the worktree. Common causes are a missing <code>.env</code>, a tool that isn’t on <code>PATH</code>, or a path that assumes your main checkout. Use <code>NAP_PROJECT_ROOT</code> to refer to that. See <Link href={`${pages.worktrees.path}#setup`} prefetch={false}>Set up automatically</Link>.</p>
      <h2 id="ports">A port is already in use</h2>
      <p>Another worktree’s dev server probably has it. Find out what’s using it:</p>
      <Code>{`lsof -i :3000`}</Code>
      <h2 id="model-locked">I can’t change the model</h2>
      <p>The provider fixed it when the conversation started. Open a new thread.</p>
      <h2 id="shortcut">A shortcut does nothing</h2>
      <p>Check what has focus: some shortcuts change while a terminal is active. Then look in <strong>Settings → Keybindings</strong> for a conflict. Nap skips invalid rules in <code>keybindings.json</code>.</p>
      <h2 id="screenshot">Screenshots don’t work</h2>
      <p>Allow Nap in <strong>System Settings → Privacy &amp; Security</strong>, then quit and reopen it.</p>
      <h2 id="disk">Nap is using a lot of disk space</h2>
      <p>Worktrees are usually the cause, because each has its own dependencies. Turn on cleanup in <strong>Settings → Storage</strong>, or check the folder:</p>
      <Code>{`du -sh ~/.nap/userdata/*`}</Code>
      <h2 id="logs">Find the logs</h2>
      <p>They’re in <code>~/.nap/userdata/logs</code>. <strong>Diagnostics</strong> in <strong>Settings → General</strong> shows recent failures and processes. Logs can contain prompts, paths and code, so read them before you share any.</p>
      <h2 id="updates">An update won’t install</h2>
      <p>Quit Nap, <Link href="/" prefetch={false}>download the latest version</Link> and replace the copy in Applications. Leave the <code>.nap</code> folder in your home folder alone: your data is there.</p>
      <h2 id="help">Still stuck?</h2>
      <p>Message <a href="https://x.com/napdotcx">@napdotcx</a> on X with your Nap and macOS versions, the agent you used, and what happened. Remove passwords, keys and private code first.</p>
    </DocPage>
  );
}
