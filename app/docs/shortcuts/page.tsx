import DocPage from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.shortcuts);

export default function Shortcuts() {
  return (
    <DocPage page={pages.shortcuts} title="Keyboard shortcuts" lead="The defaults. Change any of them in Settings, then Keybindings.">
      <h2 id="threads">Threads</h2>
      <table><thead><tr><th>Action</th><th>Keys</th></tr></thead><tbody>
        <tr><td>New thread</td><td><kbd>⌘ N</kbd></td></tr>
        <tr><td>Previous or next thread</td><td><kbd>⌘ ⇧ [</kbd> <kbd>⌘ ⇧ ]</kbd></td></tr>
        <tr><td>Jump to a thread by position</td><td><kbd>⌘ 1</kbd> and up</td></tr>
        <tr><td>Pin thread</td><td><kbd>⌘ ⇧ P</kbd></td></tr>
        <tr><td>Settle thread</td><td><kbd>⌘ ⇧ S</kbd></td></tr>
        <tr><td>Copy a reference to the thread</td><td><kbd>⌘ ⇧ C</kbd></td></tr>
        <tr><td>Back or forward</td><td><kbd>⌘ [</kbd> <kbd>⌘ ]</kbd></td></tr>
      </tbody></table>
      <h2 id="composer">Composer</h2>
      <table><thead><tr><th>Action</th><th>Keys</th></tr></thead><tbody>
        <tr><td>Open the model picker</td><td><kbd>⌘ ⇧ M</kbd></td></tr>
        <tr><td>Change effort</td><td><kbd>⌘ ⇧ E</kbd></td></tr>
        <tr><td>Change mode</td><td><kbd>⌘ ⇧ A</kbd></td></tr>
        <tr><td>Choose a workspace</td><td><kbd>⌘ ⇧ X</kbd></td></tr>
        <tr><td>Choose a branch</td><td><kbd>⌘ ⇧ G</kbd></td></tr>
        <tr><td>Stash the draft</td><td><kbd>⌘ S</kbd></td></tr>
        <tr><td>Steer with a queued message</td><td><kbd>⌘ ⇧ ↵</kbd></td></tr>
      </tbody></table>
      <h2 id="panels">Changes and terminals</h2>
      <table><thead><tr><th>Action</th><th>Keys</th></tr></thead><tbody>
        <tr><td>Show or hide the diff</td><td><kbd>⌘ D</kbd></td></tr>
        <tr><td>Show or hide the terminal</td><td><kbd>⌘ J</kbd></td></tr>
        <tr><td>New terminal (in a terminal)</td><td><kbd>⌘ N</kbd></td></tr>
        <tr><td>Split the terminal (in a terminal)</td><td><kbd>⌘ D</kbd></td></tr>
        <tr><td>Close the terminal (in a terminal)</td><td><kbd>⌘ W</kbd></td></tr>
      </tbody></table>
      <p>Some keys do different things in a terminal. If a shortcut surprises you, check which panel has focus.</p>
    </DocPage>
  );
}
