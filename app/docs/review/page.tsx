import DocPage, { Keys, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.review);

export default function Page() {
  return (
    <DocPage page={pages.review} title="Review changes" lead="Read what the agent did, then commit, push and open a pull request.">
      <h2 id="diff">Read the diff</h2>
      <p>Press <Keys of="⌘ D" /> to show or hide changes. Layout, colors, word wrap and whitespace are set in <strong>Settings</strong>.</p>
      <p>Select code or add a comment to send it back to the agent as context, then ask for the correction in the same thread.</p>
      <h2 id="checklist">A short checklist</h2>
      <ul>
        <li>Is every changed file part of the task?</li>
        <li>Were tests changed to fit the code, or the code to fit the tests?</li>
        <li>Were any dependencies, lockfiles or config files touched?</li>
        <li>Are errors handled, or just hidden?</li>
        <li>Did the agent run the checks it says it ran? Its commands are in the thread.</li>
      </ul>
      <h2 id="commit">Commit and push</h2>
      <p>Commit and push from inside Nap. It can write the commit message, branch name and pull request text for you. Choose the model and the writing style in <strong>Settings → Source control</strong>: Conventional Commits, your repository’s conventions, or your own instructions. Pull request templates can be followed too.</p>
      <h2 id="pull-requests">Pull requests</h2>
      <p>Open a pull request from a thread and follow its status there. <Keys of="⌘ ⇧ K" /> copies its number. When it merges, the thread settles by default.</p>
      <h2 id="hosts">Connect your Git host</h2>
      <p>Nap uses your existing command-line tools where it can. Sign in once, then rescan in <strong>Settings → Source control</strong>.</p>
      <Ref head={["Host", "How to connect"]} rows={[
        [<>GitHub</>, <><code key="c">gh auth login</code></>],
        [<>GitLab</>, <><code key="c">glab auth login</code></>],
        [<>Azure DevOps</>, <><code key="c">az login</code></>],
        [<>Bitbucket</>, <>Add credentials in <strong>Settings → Source control</strong></>],
        [<>Forgejo, Gitea, Codeberg</>, <>Set up in <strong>Settings → Source control</strong></>],
      ]} />
      <h2 id="sync">Stay up to date</h2>
      <p>Nap can fetch remote branches in the background. It can also pull your default branch when the checkout has no local changes or commits. <strong>Automatically pull</strong> is off by default.</p>
    </DocPage>
  );
}
