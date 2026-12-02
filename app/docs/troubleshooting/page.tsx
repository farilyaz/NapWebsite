import Link from "next/link";
import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import { macDownloadUrl } from "../../lib/releases";

export const metadata = pageMetadata(pages.troubleshooting);

export default function Troubleshooting() {
  return (
    <DocPage page={pages.troubleshooting} title="Troubleshooting" lead="Find what’s going wrong, try the fix, get back to bed.">
      <h2 id="wont-open">Nap won’t install or open</h2>
      <ul>
        <li>Check the Apple menu, then About This Mac. You need Apple silicon and macOS 13 or later. The current download doesn’t run on Intel Macs.</li>
        <li>Move Nap into Applications and open it from there, not from the disk image.</li>
        <li>If macOS says the file is damaged, delete it and <a href={macDownloadUrl}>download it again from nap.cx</a>.</li>
      </ul>
      <h2 id="agent-missing">An agent isn’t found</h2>
      <ol>
        <li>Open a terminal and run <code>claude --version</code>, <code>codex --version</code> or <code>agent --version</code>.</li>
        <li>If the command isn’t found, install that agent first. See <Link href={pages.agents.path}>Your agents</Link>.</li>
        <li>If it works, open Settings, then Providers, and refresh. Still missing? Set the path to the program there. <code>which claude</code> prints it.</li>
        <li>Check that the provider is switched on.</li>
      </ol>
      <h2 id="signed-out">An agent is signed out</h2>
      <p>Run its login command, then refresh it in Settings, then Providers.</p>
      <table><thead><tr><th>Agent</th><th>Command</th></tr></thead><tbody>
        <tr><td>Claude Code</td><td><code>claude auth login</code></td></tr>
        <tr><td>Codex</td><td><code>codex login</code></td></tr>
        <tr><td>Cursor</td><td><code>agent login</code></td></tr>
      </tbody></table>
      <h2 id="stuck">A thread looks stuck</h2>
      <ul>
        <li>Look for “Pending Approval” or “Awaiting Input”. The agent may be waiting for you.</li>
        <li>Check Usage limits. A plan that has run out will stop an agent.</li>
        <li>Stop the thread and send a follow-up. If that fails, quit Nap and open it again.</li>
      </ul>
      <h2 id="model">I can’t change the model</h2>
      <p>Some agents lock the model once a conversation starts. Open a new thread and pick it there.</p>
      <h2 id="worktree">A worktree won’t start</h2>
      <ul>
        <li>Make sure the project is a Git repository and that you’ve picked a base branch.</li>
        <li>A new worktree doesn’t include uncommitted changes. Commit them first if the agent needs them.</li>
        <li>Install the project’s dependencies in the new folder, or add a project action that does.</li>
      </ul>
      <h2 id="pull-requests">Pull requests don’t work</h2>
      <p>Run <code>gh auth status</code> in a terminal. If you’re signed out, run <code>gh auth login</code> and try again.</p>
      <h2 id="updates">An update won’t install</h2>
      <p>Quit Nap, <a href={macDownloadUrl}>download the latest version</a>, and replace the copy in Applications. Don’t delete the <code>.nap</code> folder in your home folder: Nap keeps its data there.</p>
      <h2 id="help">Get help</h2>
      <p>Message <a href="https://x.com/napdotcx">@napdotcx</a> on X with:</p>
      <ul>
        <li>your Nap version and macOS version</li>
        <li>which agent you were using</li>
        <li>what you did, what you expected, and what happened</li>
        <li>a screenshot, if it helps</li>
      </ul>
      <p>Diagnostics in Settings has logs and process details. Check anything you send for private code, passwords and API keys first, and never share login files.</p>
    </DocPage>
  );
}
