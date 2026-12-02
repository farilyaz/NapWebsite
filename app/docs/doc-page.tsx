import type { ReactNode } from "react";
import Link from "next/link";
import StructuredData from "../components/structured-data";
import images from "../lib/image-assets.json";
import { pages, docSchema, type Page } from "../lib/seo";
import { macDownloadUrl } from "../lib/releases";
import styles from "./docs.module.css";

const groups = [
  { title: "Docs", links: [["Overview", pages.docs], ["Getting started", pages.start], ["Your agents", pages.agents], ["Features", pages.features], ["Shortcuts", pages.shortcuts]] },
  { title: "Help", links: [["Troubleshooting", pages.troubleshooting]] },
  { title: "Nap", links: [["About", pages.about], ["Blog", pages.blog], ["Images & design", pages.design]] },
] as const;

const isCurrent = (target: Page, path: string) => path === target.path || (target === pages.blog && path.startsWith(`${pages.blog.path}/`));

const flat = groups.flatMap((group) => group.links.map(([label, page]) => ({ label, path: page.path })));

function NavLinks({ page }: { page: Page }) {
  return groups.map((group) => (
    <div key={group.title} className={styles.group}>
      <p>{group.title}</p>
      <ul>
        {group.links.map(([label, target]) => (
          <li key={target.path}>
            <Link href={target.path} prefetch={false} aria-current={isCurrent(target, page.path) ? "page" : undefined}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  ));
}

type Props = { page: Page; title: string; lead: string; meta?: ReactNode; children: ReactNode };

export default function DocPage({ page, title, lead, meta, children }: Props) {
  const index = flat.findIndex((item) => item.path === page.path);
  const previous = index > 0 ? flat[index - 1] : undefined;
  const next = index >= 0 ? flat[index + 1] : undefined;
  const label = index >= 0 ? flat[index].label : "Blog";
  return (
    <div className={styles.shell}>
      <StructuredData data={docSchema(page)} />
      <a className={styles.skip} href="#content">Skip to content</a>
      <div className={styles.sky}>
        <header className={styles.header}>
          <Link href="/" className={styles.brand} prefetch={false}>
            <img src={images["nap-ghost-mark.png"].src} width={30} height={30} alt="" />
            <span>Nap</span>
          </Link>
          <nav className={styles.top} aria-label="Site">
            <Link href={pages.blog.path} prefetch={false}>Blog</Link>
            <Link href={pages.about.path} prefetch={false}>About</Link>
            <a className={`${styles.download} ${styles.forMac}`} href={macDownloadUrl}>Download</a>
            <Link className={`${styles.download} ${styles.forOthers}`} href="/waitlist" prefetch={false}>Waitlist</Link>
          </nav>
        </header>
        <div className={styles.banner}>
          {meta && <div className={styles.meta}>{meta}</div>}
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </div>
      <div className={styles.columns}>
        <nav className={styles.sidebar} aria-label="Docs"><NavLinks page={page} /></nav>
        <details className={styles.mobileNav}>
          <summary>Menu: {label}</summary>
          <nav aria-label="Docs menu"><NavLinks page={page} /></nav>
        </details>
        <main id="content" className={styles.content}>
          {children}
          {(previous || next) && (
            <nav className={styles.pager} aria-label="Previous and next pages">
              {previous ? <Link href={previous.path} prefetch={false}><small>Previous</small>{previous.label}</Link> : <span />}
              {next && <Link href={next.path} prefetch={false}><small>Next</small>{next.label}</Link>}
            </nav>
          )}
        </main>
      </div>
      <footer className={styles.footer}>
        <span>Still stuck? Message <a href="https://x.com/napdotcx">@napdotcx</a> on X.</span>
        <Link href="/" prefetch={false}>nap.cx</Link>
      </footer>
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
