import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';

import { artCategories } from './data/art';
import { entryPaths } from './data/entries';
import { pages, type Page } from './data/routes';

// the tab title and link preview of a page. link previews don't run javascript, so next puts
// these in the html when building. all the text and images come from data/routes.ts

export const SITE = 'https://www.spicyham.net';

function checkPages() {
  const paths = pages.map((page) => page.path);
  const duplicates = paths.filter((p, i) => paths.indexOf(p) !== i);
  if (duplicates.length > 0) {
    throw new Error(`these slugs are used more than once: ${duplicates.join(', ')}`);
  }
  // projects without their own page still count as listed
  const pageless = artCategories
    .filter((c) => c.noPages)
    .flatMap((c) => c.projects.map((p) => `/art/${p.slug}`));
  const listed = [...paths, ...pageless];
  const unlisted = entryPaths.filter((entry) => !listed.includes(entry.path));
  if (unlisted.length > 0) {
    const names = unlisted.map((entry) => entry.file).join(', ');
    throw new Error(`add these to data/art.tsx or data/coding.tsx: ${names}`);
  }
}
checkPages();

// previews need full URLs
function imageUrl({ image, path: page }: Page) {
  if (/^https?:\/\//.test(image)) return image;
  if (!existsSync(path.join(process.cwd(), 'public', image))) {
    throw new Error(`${page}: preview image doesn't exist: ${image}`);
  }
  return new URL(image, SITE).href;
}

export function metadataFor(pagePath: string): Metadata {
  const page = pages.find((p) => p.path === pagePath);
  if (!page) throw new Error(`${pagePath} is missing from data/routes.ts`);

  const { title, description } = page;
  return {
    title,
    description,
    openGraph: {
      type: 'website',
      siteName: 'SPICYHAM',
      url: SITE + page.path,
      title,
      description,
      images: imageUrl(page),
    },
    twitter: { card: 'summary_large_image' },
  };
}
