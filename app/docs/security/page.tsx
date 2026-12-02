import Link from "next/link";
import DocPage, { Note, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.security);

export default function Page() {
  return (
    <DocPage page={pages.security} title="Security and privacy" lead="What agents can do, what leaves your Mac, and what you control.">
      <h2 id="access">What agents can access</h2>
      <Note><p><strong>Agents have full access by default.</strong> They can edit files and run commands on your Mac as you, without asking first. Don’t use it with code or prompts you don’t trust.</p></Note>
      <p>Nap passes its access mode to the agent, so the details depend on which agent you use.</p>
      <h2 id="approvals">Approvals</h2>
      <p>If an agent asks for permission, you can allow it, decline it, or always allow it for that session. Read the whole command, including what it deletes, installs or sends over the network.</p>
      <h2 id="disk">Full disk access</h2>
      <p>This macOS permission is off unless you grant it. It stops repeated folder prompts, and also lets agents reach protected files such as mail and messages. Leave it off if you don’t need it.</p>
      <h2 id="worktrees">A worktree is not a sandbox</h2>
      <p>Worktrees stop agents from overwriting each other’s files. They don’t stop a command from reaching the rest of your Mac. For untrusted code, use a virtual machine or a separate macOS user.</p>
      <h2 id="prompt-injection">Untrusted content</h2>
      <p>Web pages, issues, dependencies and files can contain text written to mislead an agent. Keep production credentials out of reach, and review the diff.</p>
      <h2 id="leaves">What leaves your Mac</h2>
      <ul>
        <li><strong>Your agent’s provider</strong> receives your prompts and the code the agent reads, under your agreement with them.</li>
        <li><strong>GitHub</strong> receives what you push, and requests for pull requests.</li>
        <li><strong>Nap</strong> receives the analytics below, and checks for updates.</li>
      </ul>
      <p>Threads and settings are stored <Link href={pages.data.path} prefetch={false}>on your Mac</Link>.</p>
      <h2 id="analytics">Analytics</h2>
      <p>The Mac app sends usage events to PostHog, tied to a random install ID. IP-based location lookup and personal profiles are turned off.</p>
      <Ref head={["Event", "What it includes"]} rows={[
        [<>App opened, first opened</>, <>App version, processor type, platform</>],
        [<>Active time</>, <>Seconds in use, with the same details</>],
        [<>Agent turn started</>, <>Provider, app version, platform</>],
        [<>Agent turn finished</>, <>Provider, model, outcome, token counts, whether subagents ran</>],
        [<>Download linked</>, <>A token that connects the install to the website download, when you arrive through such a link</>],
      ]} />
      <p>These events don’t contain prompts, replies, code, file names or project names.</p>
      <p>To opt out, set <code>NAP_DISABLE_ANALYTICS</code> to <code>true</code>. See <Link href={`${pages.data.path}#environment`} prefetch={false}>Environment variables</Link>.</p>
      <h2 id="credentials">Credentials</h2>
      <p>Agents use their own sign-in, and Nap doesn’t ask for those passwords. For GitHub, Nap uses the GitHub CLI’s sign-in.</p>
      <h2 id="report">Report a problem</h2>
      <p>Message <a href="https://x.com/napdotcx">@napdotcx</a> on X. Don’t post the details of a vulnerability publicly.</p>
    </DocPage>
  );
}
