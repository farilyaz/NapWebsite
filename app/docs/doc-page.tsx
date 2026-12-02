import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import StructuredData from "../components/structured-data";
import images from "../lib/image-assets.json";
import { pages, docSchema, type Page } from "../lib/seo";
import styles from "./docs.module.css";

type DocLink = readonly [label: string, page: Page];
const groups: readonly { title: string; links: readonly DocLink[] }[] = [
  { title: "Get started", links: [["Introduction", pages.docs], ["Quickstart", pages.start], ["Connect agents", pages.agents], ["Core concepts", pages.concepts]] },
  { title: "Guides", links: [["Composer and queue", pages.composer], ["Git worktrees", pages.worktrees], ["Review changes", pages.review], ["Terminal and scripts", pages.terminals]] },
  { title: "Reference", links: [["nap.json", pages.napJson], ["Keyboard shortcuts", pages.shortcuts], ["Settings", pages.settings], ["Files and data", pages.data]] },
  { title: "Help", links: [["Security and privacy", pages.security], ["Troubleshooting", pages.troubleshooting], ["FAQ", pages.faq]] },
];
const links = groups.flatMap((group) => group.links);

function NavLinks({ page }: { page: Page }) {
  return groups.map((group) => (
    <div key={group.title} className={styles.group}>
      <p>{group.title}</p>
      <ul>
        {group.links.map(([label, target]) => (
          <li key={target.path}>
            <Link href={target.path} prefetch={false} aria-current={target === page ? "page" : undefined}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  ));
}

// Every top-level <h2 id> on the page becomes an "On this page" link.
function headings(children: ReactNode) {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ id?: string; children?: ReactNode }>(child) || child.type !== "h2" || !child.props.id) return [];
    return [{ id: child.props.id, text: child.props.children }];
  });
}

type Props = { page: Page; title: string; lead: string; meta?: ReactNode; children: ReactNode };

export default function DocPage({ page, title, lead, meta, children }: Props) {
  const index = links.findIndex(([, target]) => target === page);
  const previous = index > 0 ? links[index - 1] : undefined;
  const next = index >= 0 ? links[index + 1] : undefined;
  const toc = headings(children);
  return (
    <div className={styles.shell}>
      <StructuredData data={docSchema(page)} />
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <Link href={pages.docs.path} className={styles.brand} prefetch={false} aria-label="Nap Docs">
          <img src={images["nap-ghost-mark.png"].src} width={28} height={28} alt="" />
          <span><strong>Nap</strong> Docs</span>
        </Link>
        <Link className={styles.download} href="/" prefetch={false}>Download</Link>
      </header>
      <nav className={styles.sidebar} aria-label="Docs"><NavLinks page={page} /></nav>
      <div className={styles.body}>
        <details className={styles.mobileNav}>
          <summary>{index >= 0 ? links[index][0] : "Menu"}</summary>
          <nav aria-label="Docs menu"><NavLinks page={page} /></nav>
        </details>
        <main id="content" className={styles.content}>
          {meta && <div className={styles.meta}>{meta}</div>}
          <h1>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          {children}
          {(previous || next) && (
            <nav className={styles.pager} aria-label="Previous and next pages">
              {previous ? <Link href={previous[1].path} prefetch={false}><small>Previous</small>{previous[0]}</Link> : <span />}
              {next && <Link href={next[1].path} prefetch={false}><small>Next</small>{next[0]}</Link>}
            </nav>
          )}
        </main>
        {toc.length > 1 && (
          <nav className={styles.toc} aria-label="On this page">
            <p>On this page</p>
            <ul>{toc.map(({ id, text }) => <li key={id}><a href={`#${id}`}>{text}</a></li>)}</ul>
          </nav>
        )}
      </div>
    </div>
  );
}

// Keycaps: <Keys of="⌘ ⇧ M" /> draws one cap per key.
export function Keys({ of }: { of: string }) {
  return <span className={styles.keys}>{of.split(" ").map((key, i) => <kbd key={i}>{key}</kbd>)}</span>;
}

export function Code({ children }: { children: string }) {
  return <pre className={styles.code} tabIndex={0}><code>{children}</code></pre>;
}

export function Note({ children }: { children: ReactNode }) {
  return <div className={styles.note}>{children}</div>;
}

// A reference table. The first column is the thing being described.
export function Ref({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.table}>
      <table>
        <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

// Real captures of the app. Listed in scripts/optimize-images.mjs.
export function Shot({ name, alt }: { name: "workspace" | "changes" | "models" | "repos" | "script" | "lead" | "settings"; alt: string }) {
  const image = images[`nap-app-${name}.webp`];
  return <img className={styles.shot} src={image.src} width={image.width} height={image.height} style={{ maxWidth: image.width / 2 }} alt={alt} loading="lazy" decoding="async" />;
}
