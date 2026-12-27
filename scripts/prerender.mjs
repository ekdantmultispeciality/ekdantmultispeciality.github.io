// Runs after `vite build`. Writes a complete HTML file for every page, so that
// GitHub Pages answers each URL with a 200 and search engines and link previews
// see real content without running JavaScript. Also writes 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, indexablePaths, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = await readFile(path.join(dist, "index.html"), "utf8");

function replaceOnce(html, marker, value) {
  if (html.split(marker).length !== 2) {
    throw new Error(`Expected exactly one ${marker} in index.html`);
  }
  return html.replace(marker, () => value);
}

function buildPage(url) {
  const { title, head, body } = render(url);
  const escapedTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let html = template.replace(/<title>.*?<\/title>/s, () => `<title>${escapedTitle}</title>`);
  html = html.replace(/\s*<meta name="description"[^>]*>/, "");
  html = replaceOnce(html, "<!--seo-tags-->", head);
  // The comments stop Cloudflare from scrambling the clinic's email address in the HTML
  return replaceOnce(
    html,
    '<div id="root"></div>',
    `<!--email_off--><div id="root">${body}</div><!--/email_off-->`,
  );
}

for (const url of indexablePaths) {
  const directory = path.join(dist, url);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), buildPage(url));
}

await writeFile(path.join(dist, "404.html"), buildPage("/404"));

const urls = indexablePaths.map((url) => `  <url><loc>${SITE_URL}${url}</loc></url>`).join("\n");
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${indexablePaths.length} pages, 404.html and sitemap.xml`);
