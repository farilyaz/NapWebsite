import Link from "next/link";
import DocPage, { Ref, Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(pages.settings);

export default function Page() {
  return (
    <DocPage page={pages.settings} title="Settings" lead="What each one does. Open Settings at the bottom of the sidebar.">
      <Shot name="settings" alt="Settings for the default model, full disk access, continuing threads, starting from origin and restoring chats." />
      <Ref head={["Setting", "Default", "What it does"]} rows={[
        [<>Model</>, <></>, <>The model and effort new spaces start with. Projects can override it.</>],
        [<>Full disk access permissions</>, <>Off</>, <>Lets agents work without repeated folder permission prompts. See <Link href={`${pages.security.path}#disk`} prefetch={false}>Security</Link>.</>],
        [<>Continue threads after restarts</>, <>Off</>, <>Resumes interrupted work after an update, crash or restart.</>],
        [<>Start from origin</>, <>On</>, <>Creates a space from the latest matching branch on origin instead of your local one.</>],
        [<>Restore chats</>, <></>, <>Brings back chats you archived.</>],
        [<>Theme</>, <>Dark</>, <>Dark, Light or System.</>],
      ]} />
      <p>Settings also shows your token use for the month and the day, and your most used model.</p>
      <h2 id="project">Project settings</h2>
      <p>Commit shared defaults to the repository in <Link href={pages.napJson.path} prefetch={false}>nap.json</Link>.</p>
    </DocPage>
  );
}
