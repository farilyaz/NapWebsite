import type { ReactNode } from "react";
import Link from "next/link";
import StructuredData from "../components/structured-data";
import images from "../lib/image-assets.json";
import { pages, docSchema, type Page } from "../lib/seo";
import { macDownloadUrl } from "../lib/releases";
import styles from "./docs.module.css";

const links: readonly (readonly [string, Page])[] = [
  ["Overview", pages.docs], ["Getting started", pages.start], ["Your agents", pages.agents],
  ["Features", pages.features], ["Shortcuts", pages.shortcuts], ["Troubleshooting", pages.troubleshooting],
];

function NavLinks({ page }: { page: Page }) {
  return (
    <ul>
      {links.map(([label, target]) => (
        <li key={target.path}>
          <Link href={target.path} prefetch={false} aria-current={target === page ? "page" : undefined}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

type Props = { page: Page; title: string; lead: string; meta?: ReactNode; children: ReactNode };

export default function DocPage({ page, title, lead, meta, children }: Props) {
  const index = links.findIndex(([, target]) => target === page);
  const next = index >= 0 ? links[index + 1] : undefined;
  return (
    <div className={styles.shell}>
      <StructuredData data={docSchema(page)} />
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} prefetch={false} aria-label="Nap Docs, back to the homepage">
          <strong>Nap</strong> <span>Docs</span>
        </Link>
        <a className={`${styles.download} ${styles.forMac}`} href={macDownloadUrl}>Download</a>
        <Link className={`${styles.download} ${styles.forOthers}`} href="/waitlist" prefetch={false}>Join the Waitlist</Link>
      </header>
      <div className={styles.columns}>
        <nav className={styles.sidebar} aria-label="Docs"><NavLinks page={page} /></nav>
        <details className={styles.mobileNav}>
          <summary>{index >= 0 ? links[index][0] : "Menu"}</summary>
          <nav aria-label="Docs menu"><NavLinks page={page} /></nav>
        </details>
        <main id="content" className={styles.content}>
          {meta && <div className={styles.meta}>{meta}</div>}
          <h1>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          {children}
          {next && <Link className={styles.next} href={next[1].path} prefetch={false}>Next: {next[0]}</Link>}
        </main>
      </div>
    </div>
  );
}

const shots = {
  workspace: { file: "nap-task-workspace-1448.webp", alt: "The Nap window: spaces and threads on the left, a Codex conversation in the middle, project files on the right." },
  parallel: { file: "nap-blog-parallel.webp", alt: "Nap’s sidebar with threads grouped under the spaces sndbx, GTX and fx." },
  conversation: { file: "nap-blog-conversation.webp", alt: "A Codex security review in Nap, showing the request and each command it ran." },
  queue: { file: "nap-blog-queue.webp", alt: "Queued follow-up messages above Nap’s composer and model picker." },
} as const;

export function Shot({ name, caption, narrow }: { name: keyof typeof shots; caption: string; narrow?: boolean }) {
  const { file, alt } = shots[name];
  const image = images[file];
  return (
    <figure className={narrow ? styles.narrow : undefined}>
      <a href={image.src} aria-label={`Open full-size image: ${caption}`}>
        <img src={image.src} width={image.width} height={image.height} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
