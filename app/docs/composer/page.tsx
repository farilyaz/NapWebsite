import Link from "next/link";
import DocPage, { Keys, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.composer);

export default function Page() {
  return (
    <DocPage page={pages.composer} title="Composer and queue" lead="Write a prompt, choose how it runs, and line up what comes next.">
      <h2 id="models">Models and effort</h2>
      <p>Press <Keys of="⌘ ⇧ M" /> to open the model picker. Inside it, <Keys of="⌘ ⇧ ↑" /> and <Keys of="⌘ ⇧ ↓" /> move between providers. Press <Keys of="⌘ ⇧ E" /> to change effort, when the model supports it.</p>
      <p>Some providers don’t allow a different model once a conversation has started. In that case, start a new thread. Set the model new threads use in <strong>Settings → Providers</strong> or per project.</p>
      <h2 id="context">Add context</h2>
      <ul>
        <li>Type <code>@</code> to mention a file or folder.</li>
        <li>Drop or paste files and images. A message holds up to 100 attachments.</li>
        <li>Capture another window with <Link href={`${pages.browser.path}#screenshots`} prefetch={false}>a screenshot</Link>.</li>
        <li>Type <code>/</code> for commands and your agent’s skills.</li>
      </ul>
      <h2 id="slash">Slash commands</h2>
      <Ref head={["Command", "What it does"]} rows={[
        [<><code key="c">/model</code></>, <>Switch the response model for this thread.</>],
        [<><code key="c">/mcp</code></>, <>Check connected MCP servers.</>],
        [<><code key="c">/plan</code></>, <>Switch the thread into plan mode, if plan mode is turned on.</>],
        [<><code key="c">/default</code></>, <>Switch back to normal build mode.</>],
      ]} />
      <p>Commands from your agent, such as its skills, also appear in this menu.</p>
      <h2 id="queue">Queue follow-ups</h2>
      <p>You can keep sending messages while an agent works. By default they queue above the composer and go out one at a time as each turn ends. Until then you can edit, remove or send any of them.</p>
      <p>Queue work that builds on the current task, such as “run the tests” or “update the docs”. If a message would change the direction, steer instead.</p>
      <h2 id="steer">Steer a running agent</h2>
      <p>Press <Keys of="⌘ ⇧ ↵" /> to send a queued message into the running turn. To make steering the default, change <strong>Follow-up behavior</strong> in <strong>Settings → General</strong>.</p>
      <h2 id="stash">Stash a draft</h2>
      <p>Press <Keys of="⌘ S" /> to put a draft aside and start another. The stash holds 20 prompts. When it’s full, the oldest is removed.</p>
      <h2 id="prompts">Prompts that work</h2>
      <ul>
        <li><strong>Name the outcome.</strong> “The form rejects empty emails” beats “improve validation”.</li>
        <li><strong>Point at the code.</strong> Mention the files you already know matter.</li>
        <li><strong>Set limits.</strong> Say what must not change.</li>
        <li><strong>Say how to check it.</strong> Give the test command or the steps.</li>
      </ul>
    </DocPage>
  );
}
