import DocPage, { Keys, Code, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.shortcuts);

export default function Page() {
  return (
    <DocPage page={pages.shortcuts} title="Keyboard shortcuts" lead="The main ones, and how to change them.">
      <h2 id="defaults">Defaults</h2>
      <Ref head={["Action", "Keys", "Command"]} rows={[
        [<>New space</>, <><Keys of="⌘ N" /></>, <><code key="c">chat.new</code></>],
        [<>Previous space</>, <><Keys of="⌘ ⇧ [" /></>, <><code key="c">thread.previous</code></>],
        [<>Next space</>, <><Keys of="⌘ ⇧ ]" /></>, <><code key="c">thread.next</code></>],
        [<>Jump to space 1 to 9</>, <><Keys of="⌘ 1" /></>, <><code key="c">thread.jump.1</code></>],
        [<>Pin</>, <><Keys of="⌘ ⇧ P" /></>, <><code key="c">thread.pin</code></>],
        [<>Back</>, <><Keys of="⌘ [" /></>, <><code key="c">navigation.back</code></>],
        [<>Forward</>, <><Keys of="⌘ ]" /></>, <><code key="c">navigation.forward</code></>],
        [<>Choose a model</>, <><Keys of="⌘ ⇧ M" /></>, <><code key="c">modelPicker.toggle</code></>],
        [<>Choose effort</>, <><Keys of="⌘ ⇧ E" /></>, <><code key="c">composer.effort</code></>],
      ]} />
      <h2 id="customize">Change a shortcut</h2>
      <p>Edit this file. It’s a JSON array of up to 256 rules:</p>
      <Code>{`~/.nap/userdata/keybindings.json`}</Code>
      <Code>{`[
  { "key": "mod+shift+t", "command": "script.test.run" },
  { "key": "mod+alt+n", "command": "chat.new", "when": "!terminalFocus" }
]`}</Code>
      <p>Nap skips invalid rules, and adds missing defaults back at startup.</p>
      <h2 id="syntax">Key syntax</h2>
      <p>Join keys with <code>+</code>. The modifiers are <code>mod</code> (⌘ on a Mac), <code>cmd</code> or <code>meta</code>, <code>ctrl</code> or <code>control</code>, <code>alt</code> or <code>option</code>, and <code>shift</code>. Use one other key per shortcut.</p>
      <h2 id="when">Conditions</h2>
      <p>The optional <code>when</code> limits where a rule applies. Combine conditions with <code>!</code>, <code>{"&&"}</code>, <code>||</code> and parentheses.</p>
      <Ref head={["Condition", "True when"]} rows={[
        [<><code key="c">terminalFocus</code></>, <>A terminal has focus</>],
        [<><code key="c">editableFocus</code></>, <>A text field has focus</>],
        [<><code key="c">modelPickerOpen</code></>, <>The model picker is open</>],
      ]} />
      <h2 id="scripts">Bind a script</h2>
      <p>Use <code>script.&lt;id&gt;.run</code> as the command. An ID has up to 24 lowercase letters, numbers and dashes.</p>
    </DocPage>
  );
}
