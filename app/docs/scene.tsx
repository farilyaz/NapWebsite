import type { ReactNode } from "react";
import { cloud } from "../lib/ascii-cloud";
import styles from "./scene.module.css";

// Illustrations of Nap drawn in code: an app window floating in the homepage sky.
const Agent = ({ name }: { name: "claude" | "codex" | "cursor" }) => {
  const src = { claude: "/claude-code-logo-5a6c64a5.webp", codex: "/codex-logo-3366e2d2.webp", cursor: "/cursor-logo-8bc30dd7.webp" }[name];
  return <img className={name === "cursor" ? styles.cursor : undefined} src={src} width={15} height={15} alt="" />;
};

function Threads() {
  const rows = [
    { space: "storefront" },
    { agent: "claude", name: "Rebuild the checkout", state: "Working", live: true, on: true },
    { agent: "codex", name: "Fix flaky login test", state: "Done" },
    { space: "api" },
    { agent: "cursor", name: "Add rate limits", state: "Working", live: true },
    { agent: "codex", name: "Review the auth module", state: "Needs you" },
  ] as const;
  return (
    <div className={styles.threads}>
      {rows.map((row) => "space" in row
        ? <p key={row.space} className={styles.space}>{row.space}</p>
        : <p key={row.name} className={"on" in row ? styles.on : undefined}><Agent name={row.agent} /><span>{row.name}</span><i className={"live" in row ? styles.live : undefined}>{row.state}</i></p>)}
    </div>
  );
}

function Conversation() {
  return (
    <div className={styles.chat}>
      <p className={styles.ask}>Rebuild the checkout so it fits on one page.</p>
      <p className={styles.who}><Agent name="claude" />Claude Code</p>
      <p>I’ll start with the current flow, then move the payment step.</p>
      <ul className={styles.steps}>
        <li>Read checkout/page.tsx</li>
        <li>Edited checkout/payment.tsx <b>+48</b> <s>−112</s></li>
        <li>Ran npm test</li>
      </ul>
      <p>All three steps now share one page, and the tests pass.</p>
    </div>
  );
}

function Composer() {
  return (
    <div className={styles.composer}>
      <p>Ask for a follow-up</p>
      <div><span><Agent name="claude" />Claude Code</span><b aria-hidden="true">↑</b></div>
    </div>
  );
}

function Queue() {
  return (
    <div className={styles.queue}>
      <p><i>1</i>Update the tests for the new page</p>
      <p><i>2</i>Check it on a phone</p>
      <p><i>3</i>Open a pull request</p>
      <Composer />
    </div>
  );
}

const scenes: Record<string, { alt: string; body: ReactNode; size: string }> = {
  workspace: {
    alt: "Illustration of Nap: projects and threads on the left, a conversation with an agent on the right.",
    body: <div className={styles.split}><Threads /><div><Conversation /><Composer /></div></div>, size: "wide",
  },
  threads: { alt: "Illustration of two spaces, each with its own threads and their status.", body: <Threads />, size: "small" },
  conversation: { alt: "Illustration of a conversation: a request, the agent’s steps and its reply.", body: <Conversation />, size: "medium" },
  queue: { alt: "Illustration of three queued messages above the composer.", body: <Queue />, size: "medium" },
};

export default function Scene({ name }: { name: "workspace" | "threads" | "conversation" | "queue" }) {
  const { alt, body, size } = scenes[name];
  return (
    <div className={styles.scene} role="img" aria-label={alt}>
      <pre className={styles.left}>{cloud(46, 17, 3)}</pre>
      <pre className={styles.right}>{cloud(48, 17, 11)}</pre>
      <div className={`${styles.window} ${styles[size]}`}>{body}</div>
    </div>
  );
}
