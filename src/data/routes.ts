import { artCategories } from './art';
import { codingProjects, otherCodingProjects } from './coding';

// every page that gets its own file in the build (see scripts/static-routes.mjs).
// projects are picked up automatically; add new top-level pages here and in App.tsx
export const routes = [
  '/coding',
  '/art',
  '/about',
  '/light-mode',
  '/resume',
  '/coding/other',
  ...[...codingProjects, ...otherCodingProjects].map((p) => `/coding/${p.slug}`),
  ...artCategories.flatMap((c) => [`/art/${c.slug}`, ...c.projects.map((p) => `/art/${p.slug}`)]),
];
