import DocPage, { Code, Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.review);

export default function Page() {
  return (
    <DocPage page={pages.review} title="Review changes" lead="Read what the agent did, then commit and push it.">
      <h2 id="updates">The Updates panel</h2>
      <p>Open <strong>Updates</strong> on the right. It lists every changed file with lines added and removed, and updates as the agent works.</p>
      <Shot name="changes" alt="The Updates panel with two changed files and the Commit and push button." />
      <p><strong>Open</strong> shows the space’s files in an editor or Finder, for a closer look or to run it yourself. If something’s wrong, ask for the correction in the same conversation.</p>
      <h2 id="checklist">A short checklist</h2>
      <ul>
        <li>Is every changed file part of the task?</li>
        <li>Were tests changed to fit the code, or the code to fit the tests?</li>
        <li>Were any dependencies, lockfiles or config files touched?</li>
        <li>Are errors handled, or just hidden?</li>
        <li>Did the agent run the checks it says it ran?</li>
      </ul>
      <h2 id="commit">Commit and push</h2>
      <p><strong>Commit and push</strong> sends the space’s branch to GitHub. Your main branch isn’t changed. Merge through a pull request, or with Git.</p>
      <h2 id="github">GitHub</h2>
      <p>Nap uses the GitHub CLI. If it can’t reach your account, sign in from a terminal:</p>
      <Code>{`gh auth login`}</Code>
    </DocPage>
  );
}
