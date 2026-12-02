import Link from "next/link";
import DocPage, { Keys, Note } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.browser);

export default function Page() {
  return (
    <DocPage page={pages.browser} title="Browser and screenshots" lead="See your app next to the thread that’s changing it.">
      <h2 id="preview">Preview your app</h2>
      <p>Nap has a built-in browser. Start your dev server from a <Link href={pages.terminals.path} prefetch={false}>terminal or action</Link>, then open its address. Give an action a preview URL to open it automatically.</p>
      <p>Set the default zoom, viewport, appearance and profile in <strong>Settings</strong>. You can also choose whether links open there or in your usual browser.</p>
      <h2 id="agents">Let agents use the browser</h2>
      <p>Agents can use this browser to load a page, look at it and interact with it. This is on by default. Turn it off everywhere or per project with <strong>Agent browser access</strong>. The change applies the next time the agent’s session starts. Your own use of the browser isn’t affected.</p>
      <Note><p>If you sign in to a site in a shared browser profile, an agent with access can act as you there. Use test accounts.</p></Note>
      <h2 id="devices">Simulators</h2>
      <p>Nap can also show iOS simulators and Android emulators. Support for this is off by default, and letting agents control them is a separate setting, also off.</p>
      <h2 id="screenshots">Screenshots</h2>
      <p>Press both <Keys of="⇧" /> <Keys of="⇧" /> keys together to capture the window in front and add it to a thread. macOS asks for permission the first time.</p>
      <p>Nap can include the window’s text with the image, so the agent can read it. Turn off <strong>Include app text</strong> if you’d rather send only the picture. The shortcut, sound and animation are in <strong>Settings → Snap shot</strong>.</p>
    </DocPage>
  );
}
