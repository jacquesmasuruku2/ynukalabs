/**
 * Après « vite build » : écrit une copie de index.html par page (dist/about.html…) avec
 * son titre, sa description et son image, puis le sitemap. Les robots de WhatsApp, Facebook
 * ou LinkedIn n'exécutent pas JavaScript : sans cela, toutes les pages se ressemblent.
 * Les pages de détail (articles, projets…) sont gérées par public/share.php.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://ynukalabs.com";
const API = (process.env.VITE_ADMIN_API_URL || process.env.VITE_API_URL || "https://admin.ynukalabs.com").replace(/\/$/, "");
const DYNAMIC = [
  ["articles", "/blog/", (row) => row.id],
  ["projects", "/projects/", (row) => row.slug || row.id],
  ["events", "/events/", (row) => row.id],
  ["opportunities", "/opportunities/", (row) => row.id],
];

export const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Remplace les métadonnées de la page d'accueil par celles d'une autre page. */
export function applyMeta(html, { title, description, url }) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const u = escapeHtml(url);
  const set = (source, pattern, value) => {
    if (!pattern.test(source)) throw new Error(`Balise introuvable dans index.html : ${pattern}`);
    return source.replace(pattern, (_, before, after) => `${before}${value}${after}`);
  };
  let out = set(html, /(<title>)[^<]*(<\/title>)/, t);
  out = set(out, /(<link rel="canonical" href=")[^"]*(")/, u);
  out = set(out, /(<meta name="description" content=")[^"]*(")/, d);
  out = set(out, /(<meta property="og:title" content=")[^"]*(")/, t);
  out = set(out, /(<meta property="og:description" content=")[^"]*(")/, d);
  out = set(out, /(<meta property="og:url" content=")[^"]*(")/, u);
  out = set(out, /(<meta name="twitter:title" content=")[^"]*(")/, t);
  return set(out, /(<meta name="twitter:description" content=")[^"]*(")/, d);
}

export const buildSitemap = (paths) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${escapeHtml(SITE + p)}</loc></url>`)
    .join("\n")}\n</urlset>\n`;

async function dynamicPaths() {
  const lists = await Promise.all(
    DYNAMIC.map(async ([resource, prefix, key]) => {
      try {
        const res = await fetch(`${API}/api/${resource}?limit=200`, { signal: AbortSignal.timeout(8000) });
        const rows = res.ok ? await res.json() : [];
        return Array.isArray(rows) ? rows.map((row) => prefix + encodeURIComponent(key(row))) : [];
      } catch {
        console.warn(`Sitemap : ${resource} indisponible, pages de détail ignorées.`);
        return [];
      }
    }),
  );
  return lists.flat();
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const dist = path.join(root, "dist");
  const pages = JSON.parse(await readFile(path.join(root, "src/config/seoPages.json"), "utf8"));
  const html = await readFile(path.join(dist, "index.html"), "utf8");

  await mkdir(dist, { recursive: true });
  for (const [route, meta] of Object.entries(pages)) {
    if (route === "/") continue;
    await writeFile(path.join(dist, `${route.slice(1)}.html`), applyMeta(html, { ...meta, url: SITE + route }));
  }
  const paths = [...Object.keys(pages), ...(await dynamicPaths())];
  await writeFile(path.join(dist, "sitemap.xml"), buildSitemap(paths));
  console.log(`${Object.keys(pages).length} pages avec métadonnées, ${paths.length} adresses dans le sitemap.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await main();
