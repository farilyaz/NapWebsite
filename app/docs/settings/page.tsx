import Link from "next/link";
import DocPage, { Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.settings);

export default function Page() {
  return (
    <DocPage page={pages.settings} title="Settings" lead="What each page controls, and the defaults worth knowing.">
      <h2 id="scope">Global and project settings</h2>
      <p>Many settings have a global value and an optional override for each project. The project’s value wins. Reset it to inherit again.</p>
      <h2 id="pages">Pages</h2>
      <Ref head={["Page", "What’s there"]} rows={[
        [<>General</>, <>New threads, worktrees, follow-ups, settling, notifications, background activity, diagnostics</>],
        [<>Appearance</>, <>Theme, accent color, fonts, chat width, diff colors and layout</>],
        [<>Providers</>, <>Agents, accounts, models, paths and custom options</>],
        [<>Source control</>, <>Git hosts, commit and pull request writing, merging, fetching</>],
        [<>Keybindings</>, <><Link href={pages.shortcuts.path} prefetch={false}>Keyboard shortcuts</Link></>],
        [<>Projects</>, <>Per-project overrides and actions</>],
        [<>Integrations</>, <>Connected tools, including the browser and devices</>],
        [<>Snap shot</>, <><Link href={`${pages.browser.path}#screenshots`} prefetch={false}>Screenshot capture</Link></>],
        [<>Storage</>, <>Cleanup for worktrees, artifacts and logs</>],
        [<>Archived</>, <>Archived threads</>],
      ]} />
      <h2 id="defaults">Defaults</h2>
      <Ref head={["Setting", "Default"]} rows={[
        [<>New threads</>, <>Local checkout</>],
        [<>Agent access</>, <>Full access. See <Link href={`${pages.security.path}#access`} prefetch={false}>Security</Link></>],
        [<>Follow-up behavior</>, <>Queue</>],
        [<>Auto-settle inactive threads</>, <>After 3 days</>],
        [<>Auto-settle merged threads</>, <>On</>],
        [<>Continue threads after restarts</>, <>Off</>],
        [<>Response streaming</>, <>As it’s written</>],
        [<>Provider update checks</>, <>On</>],
        [<>Agent browser access</>, <>On</>],
        [<>Agent device access</>, <>Off</>],
        [<>Automatically pull</>, <>Off</>],
        [<>Background activity</>, <>Balanced</>],
        [<>Worktree, artifact and log cleanup</>, <>Off</>],
      ]} />
      <h2 id="background">Background activity</h2>
      <p>Choose <strong>Balanced</strong>, <strong>Performance</strong> or <strong>Battery saver</strong> to decide how often Nap fetches from Git and checks providers. Setting your own intervals turns this into a custom profile. An interval of 0 turns that check off.</p>
      <h2 id="text-generation">Text generation model</h2>
      <p>Nap uses a model to write thread titles, branch names and commit text. This uses your provider account. You can choose a separate, cheaper model for it.</p>
    </DocPage>
  );
}
