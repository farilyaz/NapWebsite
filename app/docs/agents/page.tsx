import DocPage, { Keys } from "../doc-page";
import CopyCommand from "../copy-command";
import { pages, pageMetadata } from "../../lib/seo";
import styles from "../docs.module.css";

export const metadata = pageMetadata(pages.agents);

const agents = [
  { name: "Claude Code", logo: "/claude-code-logo-5a6c64a5.webp", docs: "https://code.claude.com/docs", command: "claude auth login" },
  { name: "Codex", logo: "/codex-logo-3366e2d2.webp", docs: "https://developers.openai.com/codex/cli", command: "codex login" },
  { name: "Cursor", logo: "/cursor-logo-8bc30dd7.webp", docs: "https://cursor.com/docs/cli/overview", command: "agent login" },
];

export default function Agents() {
  return (
    <DocPage page={pages.agents} title="Your agents" lead="Nap runs the agents you already use. Your accounts, plans and limits stay the same.">
      <h2 id="sign-in">Install and sign in</h2>
      <p>Install the agent’s command-line tool, then run its login command once in a terminal.</p>
      <div style={{ marginTop: 20 }}>
        {agents.map((agent) => (
          <div key={agent.name} className={styles.agent}>
            <div className={styles.agentName}>
              <img src={agent.logo} width={26} height={26} alt="" />
              <p><strong>{agent.name}</strong><a href={agent.docs} aria-label={`${agent.name} install guide`}>Install guide</a></p>
            </div>
            <CopyCommand command={agent.command} />
          </div>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>Then open <strong>Settings → Providers</strong> in Nap and refresh. You can add the same agent twice to keep two accounts apart.</p>
      <h2 id="models">Models</h2>
      <p>Press <Keys of="⌘ ⇧ M" /> to choose a model and <Keys of="⌘ ⇧ E" /> to change its effort. Some agents lock the model once a conversation starts. If yours does, open a new thread.</p>
      <h2 id="approvals">Approvals</h2>
      <p>Agents can edit files and run commands on your Mac. When one asks permission you can approve it, decline it, or always allow it for that session. Read the request first.</p>
    </DocPage>
  );
}
