import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.agents);

export default function Agents() {
  return (
    <DocPage page={pages.agents} title="Your agents" lead="Nap runs the agents you already use, with the accounts you already have.">
      <p>Nap is the app around the work. The thinking is done by Claude Code, Codex or Cursor, so each one’s plan, usage limits and model choices still apply.</p>
      <h2 id="sign-in">Install and sign in</h2>
      <p>Each agent has its own command-line tool. Install it from its maker, then sign in once in a terminal:</p>
      <h3 id="claude-code">Claude Code</h3>
      <p>Follow the <a href="https://code.claude.com/docs">Claude Code docs</a> to install it, then run:</p>
      <pre><code>claude auth login</code></pre>
      <h3 id="codex">Codex</h3>
      <p>Follow the <a href="https://developers.openai.com/codex/cli">Codex CLI docs</a> to install it, then run:</p>
      <pre><code>codex login</code></pre>
      <h3 id="cursor">Cursor</h3>
      <p>Follow the <a href="https://cursor.com/docs/cli/overview">Cursor CLI docs</a> to install it, then run:</p>
      <pre><code>agent login</code></pre>
      <p>Back in Nap, open Settings, then Providers, and refresh the status.</p>
      <h2 id="switch">Pick a model</h2>
      <p>Press <kbd>⌘ ⇧ M</kbd> to open the model picker and <kbd>⌘ ⇧ E</kbd> to change the effort level. Some agents don’t allow switching models once a conversation has started. If yours doesn’t, start a new thread.</p>
      <h2 id="approvals">Approvals</h2>
      <p>When an agent asks permission, you can approve it, decline it, or always allow that kind of request for the session. Threads waiting on you are marked “Pending Approval” in the sidebar.</p>
      <p>An agent can edit files and run commands on your Mac. Give it only the access a task needs, and read the request before you approve it.</p>
      <h2 id="multiple">More than one account</h2>
      <p>You can add a provider more than once in Settings, then Providers. That’s handy for keeping a work login and a personal login apart.</p>
    </DocPage>
  );
}
