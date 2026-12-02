import Link from "next/link";
import DocPage, { Code, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.data);

export default function Page() {
  return (
    <DocPage page={pages.data} title="Files and data" lead="Where Nap keeps things on your Mac, and how to back up or reset them.">
      <h2 id="layout">Folder layout</h2>
      <p>Everything lives in <code>~/.nap/userdata</code>:</p>
      <Ref head={["Path", "Contents"]} rows={[
        [<><code key="c">state.sqlite</code></>, <>Projects, threads and messages</>],
        [<><code key="c">settings.json</code></>, <>Settings</>],
        [<><code key="c">desktop-settings.json</code></>, <>Settings for the Mac app itself</>],
        [<><code key="c">keybindings.json</code></>, <>Keyboard shortcuts</>],
        [<><code key="c">themes/</code></>, <>Themes</>],
        [<><code key="c">attachments/</code></>, <>Files and images you attached</>],
        [<><code key="c">worktrees/</code></>, <>Worktrees Nap created</>],
        [<><code key="c">browser-artifacts/</code></>, <>Browser screenshots and captures</>],
        [<><code key="c">logs/</code></>, <>App, agent and terminal logs</>],
        [<><code key="c">caches/</code></>, <>Cached provider and pull request status</>],
        [<><code key="c">secrets/</code></>, <>Stored credentials. Only your macOS user can open this folder</>],
      ]} />
      <p>Agents keep their own sign-ins and history in their own folders, outside Nap.</p>
      <h2 id="backup">Back up</h2>
      <p>Quit Nap first so the database isn’t being written, then copy the folder:</p>
      <Code>{`cp -R ~/.nap ~/nap-backup`}</Code>
      <p>The copy includes your messages, attachments and stored credentials, so keep it private.</p>
      <h2 id="reset">Reset settings</h2>
      <p>Quit Nap and rename the file you want to reset. Nap writes a new one when it opens.</p>
      <Code>{`mv ~/.nap/userdata/keybindings.json ~/.nap/userdata/keybindings.old.json`}</Code>
      <h2 id="uninstall">Uninstall</h2>
      <ol>
        <li>Commit or push anything you need from Nap’s worktrees.</li>
        <li>Quit Nap and delete it from Applications.</li>
        <li>To remove your data as well, delete <code>~/.nap</code>. This can’t be undone.</li>
      </ol>
      <p>Your projects are not stored there, so they aren’t affected. Run <code>git worktree prune</code> in a repository to clear references to deleted worktrees.</p>
      <h2 id="environment">Environment variables</h2>
      <p>Set these before Nap starts.</p>
      <Ref head={["Variable", "Effect"]} rows={[
        [<><code key="c">NAP_HOME</code></>, <>Use a different folder instead of <code key="c">~/.nap</code></>],
        [<><code key="c">NAP_DISABLE_AUTO_UPDATE</code></>, <>Set to <code key="c">true</code> to stop automatic updates</>],
        [<><code key="c">NAP_DISABLE_ANALYTICS</code></>, <>Set to <code key="c">true</code> to turn off <Link href={`${pages.security.path}#analytics`} prefetch={false}>analytics</Link></>],
      ]} />
      <p>Apps opened from Finder don’t read your shell profile. Set the variable for your login session, then open Nap:</p>
      <Code>{`launchctl setenv NAP_DISABLE_ANALYTICS true`}</Code>
      <p>This lasts until you restart your Mac.</p>
    </DocPage>
  );
}
