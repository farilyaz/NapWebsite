import DocPage, { Keys } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.shortcuts);

function Shortcut({ action, keys }: { action: string; keys: string[] }) {
  return <tr><td>{action}</td><td>{keys.map((combo) => <Keys key={combo} of={combo} />)}</td></tr>;
}

export default function Shortcuts() {
  return (
    <DocPage page={pages.shortcuts} title="Shortcuts" lead="The defaults. Change any of them in Settings → Keybindings.">
      <h2 id="threads">Threads</h2>
      <table><tbody>
        <Shortcut action="New thread" keys={["⌘ N"]} />
        <Shortcut action="Previous or next thread" keys={["⌘ ⇧ [", "⌘ ⇧ ]"]} />
        <Shortcut action="Jump to the first thread" keys={["⌘ 1"]} />
        <Shortcut action="Pin thread" keys={["⌘ ⇧ P"]} />
        <Shortcut action="Settle thread" keys={["⌘ ⇧ S"]} />
        <Shortcut action="Back or forward" keys={["⌘ [", "⌘ ]"]} />
      </tbody></table>
      <h2 id="composer">Composer</h2>
      <table><tbody>
        <Shortcut action="Choose a model" keys={["⌘ ⇧ M"]} />
        <Shortcut action="Change effort" keys={["⌘ ⇧ E"]} />
        <Shortcut action="Change mode" keys={["⌘ ⇧ A"]} />
        <Shortcut action="Choose a branch" keys={["⌘ ⇧ G"]} />
        <Shortcut action="Stash the draft" keys={["⌘ S"]} />
        <Shortcut action="Steer with a queued message" keys={["⌘ ⇧ ↵"]} />
      </tbody></table>
      <h2 id="panels">Panels</h2>
      <table><tbody>
        <Shortcut action="Show or hide changes" keys={["⌘ D"]} />
        <Shortcut action="Show or hide the terminal" keys={["⌘ J"]} />
      </tbody></table>
      <h2 id="terminal">In a terminal</h2>
      <table><tbody>
        <Shortcut action="New terminal" keys={["⌘ N"]} />
        <Shortcut action="Split terminal" keys={["⌘ D"]} />
        <Shortcut action="Close terminal" keys={["⌘ W"]} />
      </tbody></table>
    </DocPage>
  );
}
