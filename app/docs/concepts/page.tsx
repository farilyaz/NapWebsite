import Link from "next/link";
import DocPage, { Keys, Ref, Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.concepts);

export default function Page() {
  return (
    <DocPage page={pages.concepts} title="Core concepts" lead="How work is organized in Nap.">
      <Shot name="workspace" alt="A space in Nap, with the sidebar, the conversation and the Updates panel." />
      <h2 id="model">The model</h2>
      <Ref head={["Term", "What it is"]} rows={[
        [<>Project</>, <>A repository on your Mac, linked to GitHub.</>],
        [<>Space</>, <>One piece of work in a project. It has its own conversation, branch and copy of the files.</>],
        [<>Agent</>, <>Claude Code, Codex or Cursor, doing the work in a space.</>],
        [<>Lead</>, <>A ready-made role, such as CTO or Security Lead, that you can give a task.</>],
        [<>Turn</>, <>One round of work. You send a message, the agent works, and the turn ends.</>],
      ]} />
      <h2 id="spaces">Spaces</h2>
      <p>Each space starts in a new isolated copy of your project. Nap names it, gives it a branch, and lists it in the sidebar with the project underneath. Your own checkout isn’t touched. <Link href={pages.worktrees.path} prefetch={false}>How isolated copies work</Link>.</p>
      <p>Keep a space to a single task. The agent’s context stays relevant and the changes stay small enough to review. Start another when the goal changes.</p>
      <h2 id="parallel">Work in parallel</h2>
      <p>Spaces keep running while you look at another one. Start several, and check each as it finishes.</p>
      <h2 id="layout">The window</h2>
      <Ref head={["Area", "What’s there"]} rows={[
        [<>Left</>, <>Leads and spaces. Settings and Create are at the bottom.</>],
        [<>Middle</>, <>The conversation and the composer.</>],
        [<>Right</>, <>Updates, Terminal and Run scripts, with Artifacts below.</>],
      ]} />
      <h2 id="attention">When a space needs you</h2>
      <p>Watch for <strong>Pending Approval</strong>, when an agent wants permission, and <strong>Awaiting Input</strong>, when it has asked a question.</p>
      <h2 id="organize">Pin and archive</h2>
      <p>Press <Keys of="⌘ ⇧ P" /> to pin a space to the top. Archive it when you’re done. <strong>Settings → Restore chats</strong> brings archived ones back.</p>
    </DocPage>
  );
}
