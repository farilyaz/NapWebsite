import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import { Geist_Mono } from "next/font/google";
import AsciiClouds from "../components/ascii-clouds";
import StructuredData from "../components/structured-data";
import images from "../lib/image-assets.json";
import { pages, docSchema, type Page } from "../lib/seo";
import { macDownloadUrl } from "../lib/releases";
import styles from "./docs.module.css";

const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });

type DocLink = readonly [label: string, page: Page];
const groups: readonly { title: string; links: readonly DocLink[] }[] = [
  { title: "Start", links: [["Overview", pages.docs], ["Getting started", pages.start], ["Your agents", pages.agents]] },
  { title: "Use", links: [["Features", pages.features], ["Shortcuts", pages.shortcuts]] },
  { title: "Help", links: [["Troubleshooting", pages.troubleshooting]] },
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
    <div className={`${styles.shell} ${mono.variable}`}>
      <StructuredData data={docSchema(page)} />
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <div>
          <Link href="/" className={styles.brand} prefetch={false} aria-label="Nap Docs, back to the homepage">
            <img src={images["nap-ghost-mark.png"].src} width={40} height={40} alt="" />
            <span className={styles.wordmark}><strong>Nap</strong> Docs</span>
          </Link>
          <a className={`${styles.download} ${styles.forMac}`} href={macDownloadUrl}>Download</a>
          <Link className={`${styles.download} ${styles.forOthers}`} href="/waitlist" prefetch={false}>Join the Waitlist</Link>
        </div>
      </header>
      <div className={page === pages.docs ? `${styles.hero} ${styles.heroHome}` : styles.hero}>
        <AsciiClouds className={styles.clouds} ink="29,85,168" strength={1.7} />
        <div className={styles.heroText}>
          {meta && <div className={styles.meta}>{meta}</div>}
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </div>
      <div className={page === pages.docs ? `${styles.columns} ${styles.wide}` : styles.columns}>
        <nav className={styles.sidebar} aria-label="Docs"><NavLinks page={page} /></nav>
        <details className={styles.mobileNav}>
          <summary>{index >= 0 ? links[index][0] : "Menu"}</summary>
          <nav aria-label="Docs menu"><NavLinks page={page} /></nav>
        </details>
        <main id="content" className={styles.content}>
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
