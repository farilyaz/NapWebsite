import DocPage, { Keys, Code, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.shortcuts);

export default function Page() {
  return (
    <DocPage page={pages.shortcuts} title="Keyboard shortcuts" lead="Every default, and how to change it.">
      <h2 id="threads">Threads</h2>
      <Ref head={["Action", "Keys", "Command"]} rows={[
        [<>New thread</>, <><Keys of="⌘ N" /> <Keys of="⌘ ⇧ O" /></>, <><code key="c">chat.new</code></>],
        [<>New thread in the local checkout</>, <><Keys of="⌘ ⇧ N" /></>, <><code key="c">chat.newLocal</code></>],
        [<>Previous thread</>, <><Keys of="⌘ ⇧ [" /></>, <><code key="c">thread.previous</code></>],
        [<>Next thread</>, <><Keys of="⌘ ⇧ ]" /></>, <><code key="c">thread.next</code></>],
        [<>Jump to thread 1 to 9</>, <><Keys of="⌘ 1" /></>, <><code key="c">thread.jump.1</code></>],
        [<>Pin</>, <><Keys of="⌘ ⇧ P" /></>, <><code key="c">thread.pin</code></>],
        [<>Settle</>, <><Keys of="⌘ ⇧ S" /></>, <><code key="c">thread.settle</code></>],
        [<>Undo</>, <><Keys of="⌘ Z" /></>, <><code key="c">thread.undo</code></>],
        [<>Copy a reference to the thread</>, <><Keys of="⌘ ⇧ C" /></>, <><code key="c">thread.copyReference</code></>],
        [<>Back</>, <><Keys of="⌘ [" /></>, <><code key="c">navigation.back</code></>],
        [<>Forward</>, <><Keys of="⌘ ]" /></>, <><code key="c">navigation.forward</code></>],
      ]} />
      <h2 id="composer">Composer</h2>
      <Ref head={["Action", "Keys", "Command"]} rows={[
        [<>Choose a model</>, <><Keys of="⌘ ⇧ M" /></>, <><code key="c">modelPicker.toggle</code></>],
        [<>Previous provider, in the picker</>, <><Keys of="⌘ ⇧ ↑" /></>, <><code key="c">modelPicker.previousProvider</code></>],
        [<>Next provider, in the picker</>, <><Keys of="⌘ ⇧ ↓" /></>, <><code key="c">modelPicker.nextProvider</code></>],
        [<>Effort</>, <><Keys of="⌘ ⇧ E" /></>, <><code key="c">composer.effort</code></>],
        [<>Mode</>, <><Keys of="⌘ ⇧ A" /></>, <><code key="c">composer.mode</code></>],
        [<>Workspace</>, <><Keys of="⌘ ⇧ X" /></>, <><code key="c">composer.workspace</code></>],
        [<>Branch</>, <><Keys of="⌘ ⇧ G" /></>, <><code key="c">composer.branch</code></>],
        [<>Previous worktree</>, <><Keys of="⌘ ⇧ L" /></>, <><code key="c">composer.previousWorktree</code></>],
        [<>Stash the draft</>, <><Keys of="⌘ S" /></>, <><code key="c">composer.stash</code></>],
        [<>Steer with a queued message</>, <><Keys of="⌘ ⇧ ↵" /></>, <><code key="c">thread.steerQueuedMessage</code></>],
      ]} />
      <h2 id="panels">Panels and appearance</h2>
      <Ref head={["Action", "Keys", "Command"]} rows={[
        [<>Show or hide changes</>, <><Keys of="⌘ D" /></>, <><code key="c">diff.toggle</code></>],
        [<>Show or hide the terminal</>, <><Keys of="⌘ J" /></>, <><code key="c">terminal.toggle</code></>],
        [<>Copy the pull request number</>, <><Keys of="⌘ ⇧ K" /></>, <><code key="c">pullRequest.copyNumber</code></>],
        [<>Cycle appearance</>, <><Keys of="⌘ ⌥ ⇧ A" /></>, <><code key="c">appearance.cycle</code></>],
      ]} />
      <h2 id="terminal">While a terminal has focus</h2>
      <Ref head={["Action", "Keys", "Command"]} rows={[
        [<>New terminal</>, <><Keys of="⌘ N" /></>, <><code key="c">terminal.new</code></>],
        [<>Split</>, <><Keys of="⌘ D" /></>, <><code key="c">terminal.split</code></>],
        [<>Split vertically</>, <><Keys of="⌘ ⇧ D" /></>, <><code key="c">terminal.splitVertical</code></>],
        [<>Close</>, <><Keys of="⌘ W" /></>, <><code key="c">terminal.close</code></>],
      ]} />
      <h2 id="customize">Change a shortcut</h2>
      <p>Use <strong>Settings → Keybindings</strong>, or edit the file directly:</p>
      <Code>{`~/.nap/userdata/keybindings.json`}</Code>
      <p>It’s a JSON array of up to 256 rules:</p>
      <Code>{`[
  { "key": "mod+k", "command": "commandPalette.toggle" },
  { "key": "mod+shift+t", "command": "script.test.run", "when": "!terminalFocus" }
]`}</Code>
      <h2 id="syntax">Key syntax</h2>
      <p>Join keys with <code>+</code>. The modifiers are <code>mod</code> (⌘ on a Mac), <code>cmd</code> or <code>meta</code>, <code>ctrl</code> or <code>control</code>, <code>alt</code> or <code>option</code>, and <code>shift</code>. Use one other key per shortcut.</p>
      <h2 id="when">Conditions</h2>
      <p>The optional <code>when</code> limits where a rule applies. Combine conditions with <code>!</code>, <code>{"&&"}</code>, <code>||</code> and parentheses.</p>
      <Ref head={["Condition", "True when"]} rows={[
        [<><code key="c">terminalFocus</code></>, <>A terminal has focus</>],
        [<><code key="c">editableFocus</code></>, <>A text field has focus</>],
        [<><code key="c">modelPickerOpen</code></>, <>The model picker is open</>],
      ]} />
      <h2 id="commands">More commands you can bind</h2>
      <p>Useful ones include <code key="c">sidebar.toggle</code>, <code key="c">commandPalette.toggle</code>, <code key="c">filePicker.toggle</code>, <code key="c">projectSearch.toggle</code>, <code key="c">rightPanel.toggle</code>, <code key="c">preview.toggle</code>, <code key="c">usage.open</code>, <code key="c">thread.stop</code>, <code key="c">editor.openFavorite</code>. Bind a project action with <code>script.&lt;id&gt;.run</code>.</p>
      <p>Nap skips invalid rules and reports them. Missing defaults are added back at startup.</p>
    </DocPage>
  );
}
