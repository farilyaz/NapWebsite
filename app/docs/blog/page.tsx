import Link from "next/link";
import DocPage from "../doc-page";
import { pages, pageMetadata, blogPosts } from "../../lib/seo";
import { formatDate } from "./format-date";
import styles from "../docs.module.css";

export const metadata = pageMetadata(pages.blog);

export default function Blog() {
  return (
    <DocPage page={pages.blog} title="Blog" lead="Notes on building Nap, working with agents, and what comes next.">
      <ul className={styles.list}>
        {blogPosts.map((post) => (
          <li key={post.path}><Link href={post.path}><time dateTime={post.published}>{formatDate(post.published)}</time><strong>{post.headline}</strong>{post.description}</Link></li>
        ))}
      </ul>
    </DocPage>
  );
}
