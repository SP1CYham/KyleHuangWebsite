// github pages only serves files that exist, so /art/sherma would 404 on a direct visit.
// after the build, copy index.html to every route (dist/art/sherma/index.html, etc)
// and to 404.html, so unknown URLs show the site's own not found page.

import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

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

let routes;
try {
  ({ routes } = await vite.ssrLoadModule('/src/data/routes.ts'));
} finally {
  await vite.close();
}

const duplicates = routes.filter((route, i) => routes.indexOf(route) !== i);
if (duplicates.length > 0) {
  throw new Error(`these slugs are used more than once: ${duplicates.join(', ')}`);
}

const index = path.join(dist, 'index.html');
for (const route of routes) {
  const dir = path.join(dist, route);
  await mkdir(dir, { recursive: true });
  await copyFile(index, path.join(dir, 'index.html'));
}
await copyFile(index, path.join(dist, '404.html'));

console.log(`wrote ${routes.length} route pages + 404.html`);
