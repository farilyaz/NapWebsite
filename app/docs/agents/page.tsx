import Link from "next/link";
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
    <DocPage page={pages.agents} title="Connect agents" lead="Nap runs the agents you already use. Your accounts, plans and limits stay the same.">
      <h2 id="sign-in">Install and sign in</h2>
      <p>Install the agent’s command-line tool, then run its login command once in a terminal.</p>
      <div style={{ marginTop: 20 }}>
        {agents.map((agent) => (
          <div key={agent.name} className={styles.agent}>
            <div className={styles.agentName}>
              <img src={agent.logo} width={24} height={24} alt="" />
              <p><strong>{agent.name}</strong><a href={agent.docs} aria-label={`${agent.name} install guide`}>Install guide</a></p>
            </div>
            <CopyCommand command={agent.command} />
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16 }}>Reopen Nap and press <Keys of="⌘ ⇧ M" />. The agent’s models should be in the list.</p>
      <h2 id="discovery">How Nap finds an agent</h2>
      <p>Nap looks on your <code>PATH</code> first, then in the usual install folders:</p>
      <ul>
        <li><code>~/.local/bin</code> and <code>~/.npm-global/bin</code></li>
        <li><code>/opt/homebrew/bin</code> and <code>/usr/local/bin</code></li>
      </ul>
      <p>If yours is somewhere else, add a link to it in one of those folders. Run <code>which claude</code>, <code>which codex</code> or <code>which agent</code> to find it.</p>
      <h2 id="models">Models</h2>
      <p>Press <Keys of="⌘ ⇧ M" /> to choose a model and <Keys of="⌘ ⇧ E" /> to change its effort. Set your usual one in <Link href={pages.settings.path} prefetch={false}>Settings</Link>.</p>
      <h2 id="configuration">Your existing setup</h2>
      <p>Agents run through their own tools, so each keeps its own configuration.</p>
      <h2 id="updates">Updates</h2>
      <p>Nap checks for new versions of your agents by default and can install them in the background while no agent is working.</p>
      <h2 id="choose">Which agent should I use?</h2>
      <p>Try the same small task with each one you have, in separate spaces, and compare the diffs. That tells you more about your codebase than any benchmark.</p>
    </DocPage>
  );
}
