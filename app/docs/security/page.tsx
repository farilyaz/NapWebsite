import Link from "next/link";
import DocPage, { Keys, Note, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.security);

export default function Page() {
  return (
    <DocPage page={pages.security} title="Security and privacy" lead="What agents can do, what leaves your Mac, and what you control.">
      <h2 id="access">What agents can access</h2>
      <Note><p><strong>Agents have full access by default.</strong> They can edit files and run commands on your Mac as you, without asking first. Choose a more careful mode before working with code or prompts you don’t trust.</p></Note>
      <p>Press <Keys of="⌘ ⇧ A" /> to change the mode from the composer. Names can vary by agent. Nap passes your choice to the agent, so the details depend on which one you use.</p>
      <Ref head={["Mode", "What it means"]} rows={[
        [<>Approval required</>, <>The agent asks before actions that need permission.</>],
        [<>Auto-accept edits</>, <>File edits go ahead. Other actions still ask.</>],
        [<>Auto</>, <>The agent decides when to ask, where it supports that.</>],
        [<>Full access</>, <>The agent doesn’t ask.</>],
      ]} />
      <h2 id="approvals">Approvals</h2>
      <p>When an agent asks, you can allow it, decline it, or always allow it for that session. Read the whole command, including what it deletes, installs or sends over the network.</p>
      <h2 id="worktrees">A worktree is not a sandbox</h2>
      <p>Worktrees stop agents from overwriting each other’s files. They don’t stop a command from reaching the rest of your Mac. For untrusted code, use a virtual machine or a separate macOS user.</p>
      <h2 id="prompt-injection">Untrusted content</h2>
      <p>Web pages, issues, dependencies and files can contain text written to mislead an agent. Use approval mode for that work, keep production credentials out of reach, and review the diff.</p>
      <h2 id="leaves">What leaves your Mac</h2>
      <ul>
        <li><strong>Your agent’s provider</strong> receives your prompts and the code the agent reads, under your agreement with them.</li>
        <li><strong>Your Git host</strong> receives what you push, and requests for pull requests.</li>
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
      <p>Agents use their own sign-in, and Nap doesn’t ask for those passwords. Sensitive values you enter in provider settings are stored separately and aren’t shown again.</p>
      <h2 id="report">Report a problem</h2>
      <p>Message <a href="https://x.com/napdotcx">@napdotcx</a> on X. Don’t post the details of a vulnerability publicly.</p>
    </DocPage>
  );
}
