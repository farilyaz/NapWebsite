import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

// Validate what crawlers receive, rather than only the metadata source objects.
const root = resolve(import.meta.dirname, "..");
const output = resolve(root, ".next/server/app");
const origin = "https://www.nap.cx";
// Must match app/lib/releases.ts (the visible button and the schema use it).
const downloadUrl = readFileSync(resolve(root, "app/lib/releases.ts"), "utf8").match(/macDownloadUrl = "([^"]+)"/)[1];
const preview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
const routes = [
  ["index", "/", "Nap | The Interface For All Your Agents"],
  ["docs", "/docs", "Nap | Docs"],
  ["docs/getting-started", "/docs/getting-started", "Nap | Getting Started"],
  ["docs/agents", "/docs/agents", "Nap | Set Up Your Agents"],
  ["docs/concepts", "/docs/concepts", "Nap | Core Concepts"],
  ["docs/composer", "/docs/composer", "Nap | Composer and Queue"],
  ["docs/worktrees", "/docs/worktrees", "Nap | Git Worktrees"],
  ["docs/review", "/docs/review", "Nap | Review Changes"],
  ["docs/terminals", "/docs/terminals", "Nap | Terminals and Actions"],
  ["docs/browser", "/docs/browser", "Nap | Browser and Screenshots"],
  ["docs/nap-json", "/docs/nap-json", "Nap | nap.json Reference"],
  ["docs/settings", "/docs/settings", "Nap | Settings Reference"],
  ["docs/data", "/docs/data", "Nap | Files and Data"],
  ["docs/security", "/docs/security", "Nap | Security and Privacy"],
  ["docs/faq", "/docs/faq", "Nap | FAQ"],
  ["docs/shortcuts", "/docs/shortcuts", "Nap | Keyboard Shortcuts"],
  ["docs/troubleshooting", "/docs/troubleshooting", "Nap | Troubleshooting"],
  ["docs/design", "/docs/design", "Nap | Images & Design"],
  ["docs/about", "/docs/about", "Nap | About"],
  ["docs/blog", "/docs/blog", "Nap | Blog"],
  ["docs/blog/why-we-made-nap", "/docs/blog/why-we-made-nap", "Nap | Why We Made This App"],
  ["docs/blog/parallel-coding-agents", "/docs/blog/parallel-coding-agents", "Nap | Parallel Coding Agents"],
  ["docs/blog/nap-agentic-development-environment", "/docs/blog/nap-agentic-development-environment", "Nap | Agentic Development Environment for Mac"],
];
// Linked from the homepage for non-Mac visitors; deliberately noindex.
const linkedUtilityPages = new Set(["/waitlist"]);
const decode = (value) => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], decode(match[2])]));
}
const descriptions = new Set();
const linkGraph = new Map();
for (const [file, path, title] of routes) {
  const html = readFileSync(resolve(output, `${file}.html`), "utf8");
  const internal = [...html.matchAll(/<a\b[^>]*>/g)]
    .map(([tag]) => attributes(tag).href).filter(Boolean)
    .map((href) => new URL(href, origin + path))
    .filter((url) => url.origin === origin).map((url) => url.pathname).filter((path) => !/\.(?:png|webp|svg)$/.test(path));
  linkGraph.set(path, internal);
  const anchorTargets = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(anchorTargets.has(target), `${path}: jump link #${target} has a target`);
  }
  const titles = [...html.matchAll(/<title>(.*?)<\/title>/g)];
  assert.equal(titles.length, 1, `${path}: one title`);
  assert.equal(decode(titles[0][1]), title);
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const get = (key) => meta.find((item) => item.name === key || item.property === key)?.content;
  assert.ok(get("description")?.length >= 70 && get("description").length <= 180, `${path}: useful description`);
  assert.ok(!descriptions.has(get("description")), `${path}: unique description`);
  descriptions.add(get("description"));
  assert.equal(get("og:title"), title);
  assert.equal(get("twitter:title"), title);
  assert.equal(get("og:description"), get("description"));
  assert.equal(new URL(get("og:url")).href, origin + path);
  assert.ok(get("og:image")?.startsWith(origin + "/opengraph-image"));
  assert.ok(get("keywords")?.startsWith("Nap,Nap Code,nap.cx,"));
  assert.equal(get("robots")?.includes("noindex"), preview);
  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag)).filter((item) => item.rel === "canonical");
  assert.deepEqual(canonicals.map((item) => new URL(item.href).href), [origin + path]);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${path}: one primary heading`);
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]));
  const entities = graphs.flatMap((graph) => graph["@graph"] ?? [graph]);
  assert.ok(entities.some((entity) => entity["@type"] === "Organization" && entity.logo?.url.startsWith(origin)), `${path}: publisher identity and logo`);
  assert.ok(entities.some((entity) => entity["@type"] === "WebSite"));
  assert.ok(entities.some((entity) => entity["@id"] === `${origin}${path}#webpage`));
  if (path === "/") {
    assert.ok(!html.includes("If you are searching for Nap download"), "the hidden SEO paragraph is removed");
    assert.ok(!entities.some((entity) => entity["@type"] === "FAQPage"), "no FAQ markup for content absent from the approved layout");
    const app = entities.find((entity) => entity["@type"] === "SoftwareApplication");
    assert.equal(app.operatingSystem, "macOS");
    assert.equal(app.downloadUrl, downloadUrl);
    assert.equal(app.potentialAction["@type"], "DownloadAction");
    assert.equal(app.potentialAction.target, app.downloadUrl);
    assert.ok(html.includes(`href="${app.downloadUrl}"`), "the public download is visible, not just in schema");
  }
  for (const entity of entities) {
    assert.equal(entity.aggregateRating, undefined, "no invented ratings");
    assert.equal(entity.offers, undefined, "no unconfirmed pricing");
  }
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => attributes(tag));
  for (const image of images) {
    assert.ok(Object.hasOwn(image, "alt"), `${path}: every image has an alt attribute (empty is valid for decorative images)`);
    assert.ok(image.width && image.height, `${path}: images reserve layout space`);
    if (image.src?.startsWith("/")) assert.ok(existsSync(resolve(root, "public", image.src.slice(1))), `${path}: image exists`);
  }
  console.log(`✓ ${path}: metadata, canonical, social cards, structured data, headings, and images`);
}
const redirects = JSON.parse(readFileSync(resolve(root, ".next/routes-manifest.json"), "utf8")).redirects;
for (const retired of ["/apply", "/signing-test", "/download", "/wishlist"]) {
  const rule = redirects.find((item) => item.source === retired);
  assert.equal(rule?.destination, "/", `${retired}: redirects home`);
  assert.equal(rule.statusCode, 308, `${retired}: permanent redirect keeps search equity`);
}
for (const [source, destination] of [["/about", "/docs/about"], ["/blogs", "/docs/blog"], ["/blogs/:path*", "/docs/blog"]]) {
  const rule = redirects.find((item) => item.source === source);
  assert.equal(rule?.destination, destination, `${source}: moved into the docs`);
  assert.equal(rule.statusCode, 308);
}
for (const removed of ["blogs", "apply", "signing-test"]) assert.ok(!existsSync(resolve(output, `${removed}.html`)), `${removed}: no retired page is built`);
const knownPages = new Set([...routes.map(([, path]) => path), ...linkedUtilityPages]);
for (const [path, links] of linkGraph) for (const link of links) {
  assert.ok(knownPages.has(link), `${path}: internal link ${link} resolves to a known page`);
}
console.log("✓ Retired URLs redirect permanently; no broken internal links");
const missing = readFileSync(resolve(output, "_not-found.html"), "utf8");
assert.ok(missing.includes('content="noindex'));
assert.ok(!missing.includes('rel="canonical"'), "404 must not canonicalize to the homepage");
const sitemap = readFileSync(resolve(output, "sitemap.xml.body"), "utf8");
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
assert.deepEqual([...locations].sort(), preview ? [] : routes.map(([, path]) => origin + path).sort());
const robots = readFileSync(resolve(output, "robots.txt.body"), "utf8");
assert.ok(robots.includes("Allow: /"));
for (const bot of ["OAI-SearchBot", "ChatGPT-User"]) {
  const group = robots.split(/\n\s*\n/).find((group) => group.includes(`User-Agent: ${bot}`));
  assert.ok(group?.includes("Allow: /"), `${bot}: public content is crawlable`);
  assert.ok(group.includes("Disallow: /api/"), `${bot}: API paths stay excluded`);
}
assert.equal(robots.includes(`Sitemap: ${origin}/sitemap.xml`), !preview);
console.log("✓ 404 noindex, sitemap coverage, and crawler access");
const optimizedImages = JSON.parse(readFileSync(resolve(root, "app/lib/image-assets.json"), "utf8"));
const responseHeaders = JSON.parse(readFileSync(resolve(root, ".next/routes-manifest.json"), "utf8")).headers;
for (const image of Object.values(optimizedImages)) {
  const rule = responseHeaders.find(rule => rule.source === image.src);
  assert.ok(rule?.headers.some(header => header.key === "Cache-Control" && header.value === "public, max-age=31536000, immutable"), `${image.src}: content-hashed image is immutable`);
}
console.log("✓ Optimized image URLs have long-lived, content-versioned browser caching");
