import Link from "next/link";
import DocPage, { Keys, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.concepts);

export default function Page() {
  return (
    <DocPage page={pages.concepts} title="Core concepts" lead="How work is organized in Nap, and what each state means.">
      <h2 id="model">The model</h2>
      <Ref head={["Term", "What it is"]} rows={[
        [<>Provider</>, <>An agent Nap can run: Claude Code, Codex or Cursor. You can add the same one more than once to keep accounts apart.</>],
        [<>Project</>, <>A folder on your Mac, usually a Git repository.</>],
        [<>Space</>, <>Where a project’s threads live in the sidebar.</>],
        [<>Thread</>, <>One conversation with one agent about one task. It keeps its messages, commands, approvals and file changes together.</>],
        [<>Workspace</>, <>The files a thread works in: your current checkout, or its own worktree.</>],
        [<>Turn</>, <>One round of work. You send a message, the agent works, and the turn ends.</>],
      ]} />
      <h2 id="threads">Threads</h2>
      <p>Keep a thread to a single task. The agent’s context stays relevant, the diff stays small, and you can tell when it’s finished. Start a new thread when the goal changes, not when the conversation gets long.</p>
      <p>Threads keep running while you look at another one, so you can start several and check each as it finishes. If they touch the same files, give each its own <Link href={pages.worktrees.path} prefetch={false}>worktree</Link>.</p>
      <h2 id="states">Thread states</h2>
      <Ref head={["State", "What to do"]} rows={[
        [<>Working</>, <>Nothing. You can queue a follow-up.</>],
        [<>Pending Approval</>, <>The agent wants to do something that needs your permission. Read it, then allow or decline.</>],
        [<>Awaiting Input</>, <>The agent asked you a question.</>],
        [<>Plan Ready</>, <>The agent proposed a plan. Read it before it starts building.</>],
      ]} />
      <h2 id="settle">Settle</h2>
      <p>Settling a thread marks it as done and moves it out of the way without deleting it. Press <Keys of="⌘ ⇧ S" />, or let Nap do it: by default, threads settle after three days without activity, and when their pull request is merged. Change both in <strong>Settings → General</strong>.</p>
      <h2 id="organize">Pin, snooze and archive</h2>
      <ul>
        <li><strong>Pin</strong> keeps a thread at hand. Press <Keys of="⌘ ⇧ P" />.</li>
        <li><strong>Snooze</strong> hides a thread until later. Sending it a message wakes it.</li>
        <li><strong>Archive</strong> removes it from the sidebar. Find it again in <strong>Settings → Archived</strong>.</li>
      </ul>
    </DocPage>
  );
}
