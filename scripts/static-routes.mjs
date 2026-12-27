// github pages only serves files that exist, so /art/sherma would 404 on a direct visit.
// after the build, write a copy of index.html for every page (dist/art/sherma/index.html, etc)
// with that page's title and link preview tags. link previews don't run javascript, so the
// tags have to be in the html itself.
// also writes 404.html, so unknown URLs show the site's own not found page.

import { existsSync } from 'node:fs';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const SITE = 'https://www.spicyham.net';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// the project data is .tsx, so let vite load it
const vite = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

let pages;
try {
  ({ pages } = await vite.ssrLoadModule('/src/data/routes.ts'));
} finally {
  await vite.close();
}

const paths = pages.map((page) => page.path);
const duplicates = paths.filter((p, i) => paths.indexOf(p) !== i);
if (duplicates.length > 0) {
  throw new Error(`these slugs are used more than once: ${duplicates.join(', ')}`);
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// previews need full URLs
function imageUrl({ image, path: page }) {
  if (/^https?:\/\//.test(image)) return image;
  if (!existsSync(path.join(dist, image))) {
    throw new Error(`${page}: preview image doesn't exist: ${image}`);
  }
  return new URL(image, SITE).href;
}

function headTags(page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = escapeHtml(imageUrl(page));
  // github pages serves these as folders, so the final URL ends in a slash
  const url = SITE + page.path.replace(/\/?$/, '/');

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="SPICYHAM" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');
}

const index = path.join(dist, 'index.html');
const template = await readFile(index, 'utf8');
const titleTag = /<title>.*?<\/title>/s;
if (!titleTag.test(template)) throw new Error('index.html has no <title> to replace');

// before the home page below overwrites it
await copyFile(index, path.join(dist, '404.html'));

for (const page of pages) {
  const dir = path.join(dist, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'index.html'),
    template.replace(titleTag, () => headTags(page)),
  );
}

console.log(`wrote ${pages.length} pages + 404.html`);
