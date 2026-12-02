import Link from "next/link";
import DocPage, { Keys, Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.composer);

export default function Page() {
  return (
    <DocPage page={pages.composer} title="Composer and queue" lead="Write a prompt, choose how it runs, and line up what comes next.">
      <h2 id="models">Models and effort</h2>
      <p>Press <Keys of="⌘ ⇧ M" /> to open the model picker. Models are grouped by agent, and effort appears beside the one you select. <Keys of="⌘ ⇧ E" /> opens it too. The bolt in the composer switches fast mode, where the model supports it.</p>
      <Shot name="models" alt="The model picker, with Codex and Claude models and effort from Low to Ultra." />
      <p>Some agents don’t allow a different model once a conversation has started. In that case, create a new space. Set your usual model in <Link href={pages.settings.path} prefetch={false}>Settings</Link>.</p>
      <h2 id="prompts">Prompts that work</h2>
      <ul>
        <li><strong>Name the outcome.</strong> “The form rejects empty emails” beats “improve validation”.</li>
        <li><strong>Point at the code.</strong> Name the files you already know matter.</li>
        <li><strong>Set limits.</strong> Say what must not change.</li>
        <li><strong>Say how to check it.</strong> Give the test command or the steps.</li>
      </ul>
      <h2 id="attachments">Attachments</h2>
      <p>Paste or drop images and files into the composer. A message can hold up to 100.</p>
      <h2 id="queue">Queue follow-ups</h2>
      <p>You can keep sending messages while an agent works. By default they queue, and go out as each turn ends. Use <strong>Send now</strong> on a queued message if it can’t wait.</p>
      <p>Queue work that builds on the current task, such as “run the tests” or “update the docs”.</p>
      <h2 id="leads">Leads</h2>
      <p>CTO, Backend Lead, Security Lead and Designer sit at the top of the sidebar. Select one, pick a project and a model, and give it a task.</p>
      <Shot name="lead" alt="A prompt for the CTO lead, with the storefront project and a model selected." />
    </DocPage>
  );
}
