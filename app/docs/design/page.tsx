import DocPage, { Shot } from "../doc-page";
import { pages, pageMetadata } from "../../lib/seo";
import images from "../../lib/image-assets.json";
import styles from "../docs.module.css";

export const metadata = pageMetadata(pages.design);

export default function Design() {
  return (
    <DocPage page={pages.design} title="Images & design" lead="Screenshots, logos and colours for articles, videos and posts about Nap.">
      <h2 id="logo">Logo</h2>
      <p>Keep the ghost’s shape and colours as they are, and leave some space around it.</p>
      <ul className={styles.logos}>
        <li><div className={`${styles.tile} ${styles.tileSky}`}><img src={images["nap-ghost-mark.png"].src} width={88} height={88} alt="Nap ghost, transparent background" /></div><a href={images["nap-ghost-mark.png"].src} download="nap-ghost.png">Download ghost, transparent PNG</a></li>
        <li><div className={styles.tile}><img src={images["nap-ghost-icon-256.png"].src} width={110} height={110} alt="Nap icon on white" /></div><a href={images["nap-ghost-icon-512.png"].src} download="nap-icon.png">Download icon, 512px PNG</a></li>
      </ul>
      <h2 id="colours">Colours</h2>
      <ul className={styles.colours}>
        <li><span style={{ background: "#0e3478" }} />Night sky<br /><code>#0e3478</code></li>
        <li><span style={{ background: "#1d55a8" }} />Day sky<br /><code>#1d55a8</code></li>
        <li><span style={{ background: "#4886d2" }} />Horizon<br /><code>#4886d2</code></li>
        <li><span style={{ background: "#0d2b4d" }} />Ink<br /><code>#0d2b4d</code></li>
      </ul>
      <p>Text and clouds are white on the sky. The typeface is <a href="https://vercel.com/font">Geist</a>.</p>
      <h2 id="screenshots">Screenshots</h2>
      <p>Select an image to open it full size. The projects shown are examples, and details may differ from the latest version.</p>
      <Shot name="workspace" caption="The workspace" />
      <Shot name="conversation" caption="A conversation" />
      <Shot name="queue" caption="The queue" />
      <Shot name="parallel" caption="Spaces and threads" narrow />
    </DocPage>
  );
}
