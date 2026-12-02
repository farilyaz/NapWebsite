import DocPage, { Code, Ref } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.napJson);

export default function Page() {
  return (
    <DocPage page={pages.napJson} title="nap.json" lead="An optional file at the root of your repository that shares project settings with everyone who opens it in Nap.">
      <h2 id="example">Example</h2>
      <Code>{`{
  "$schema": "nap://app/schema/nap.json",
  "iconPath": "assets/logo.svg",
  "defaultThreadEnvMode": "worktree",
  "worktreeSubmodules": "top-level",
  "scripts": [
    {
      "name": "Setup",
      "command": "npm ci",
      "icon": "configure",
      "runOnWorktreeCreate": true,
      "async": false
    },
    {
      "name": "Dev server",
      "command": "npm run dev",
      "previewUrl": "http://localhost:3000",
      "autoOpenPreview": true
    },
    { "name": "Test", "command": "npm test", "icon": "test" }
  ]
}`}</Code>
      <p>Every field is optional. Within a script, <code>name</code> and <code>command</code> are required.</p>
      <h2 id="fields">Fields</h2>
      <Ref head={["Field", "Type", "Default", "Description"]} rows={[
        [<><code key="c">$schema</code></>, <>string</>, <></>, <>Schema address, usually <code key="c">nap://app/schema/nap.json</code>.</>],
        [<><code key="c">iconPath</code></>, <>string</>, <></>, <>Path to the project icon, relative to the repository. Up to 512 characters.</>],
        [<><code key="c">defaultThreadEnvMode</code></>, <>“local” or “worktree”</>, <><code key="c">local</code></>, <>Where new work starts. Spaces use an isolated copy.</>],
        [<><code key="c">worktreeSubmodules</code></>, <>“recursive”, “top-level” or “none”</>, <><code key="c">recursive</code></>, <>Which submodules a new worktree initializes.</>],
        [<><code key="c">scripts</code></>, <>array</>, <></>, <>Shared scripts. Up to 50.</>],
      ]} />
      <h2 id="scripts">Scripts</h2>
      <Ref head={["Field", "Type", "Default", "Description"]} rows={[
        [<><code key="c">name</code></>, <>string</>, <>required</>, <>Name shown in Run scripts.</>],
        [<><code key="c">command</code></>, <>string</>, <>required</>, <>Shell command, run in a Nap terminal.</>],
        [<><code key="c">icon</code></>, <>string</>, <><code key="c">play</code></>, <>One of <code key="c">play</code>, <code key="c">test</code>, <code key="c">lint</code>, <code key="c">configure</code>, <code key="c">build</code>, <code key="c">debug</code>.</>],
        [<><code key="c">runOnWorktreeCreate</code></>, <>boolean</>, <><code key="c">false</code></>, <>Run after a worktree is created for a new thread.</>],
        [<><code key="c">async</code></>, <>boolean</>, <><code key="c">true</code></>, <>For scripts that run on creation. <code key="c">false</code> holds the agent until the script exits.</>],
        [<><code key="c">previewUrl</code></>, <>string</>, <></>, <>Opens in the built-in browser when the script runs.</>],
        [<><code key="c">autoOpenPreview</code></>, <>boolean</>, <><code key="c">false</code></>, <>Open the preview as soon as the script starts.</>],
      ]} />
      <h2 id="precedence">Precedence</h2>
      <p>For <code>defaultThreadEnvMode</code> and <code>worktreeSubmodules</code>, the first value found wins:</p>
      <ol>
        <li>The project’s setting in Nap</li>
        <li>Your setting for all projects</li>
        <li><code>nap.json</code></li>
        <li>The built-in default</li>
      </ol>
      <h2 id="safety">Before you run shared scripts</h2>
      <p>Scripts run shell commands with your permissions. Read them before you import them from a repository you don’t know, just as you would with <code>package.json</code> scripts.</p>
    </DocPage>
  );
}
