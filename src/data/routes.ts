import { isValidElement, type ReactNode } from 'react';

import { artCategories, type ArtProject } from './art';
import { codingProjects, otherCodingProjects } from './coding';

// what shows up when a page is linked on discord, twitter, google, etc
export interface Page {
  path: string;
  title: string;
  description: string;
  image: string; // path in /public, or a full URL
}

const SITE_TITLE = "Kyle Huang's Website";

export function pageTitle(title?: string) {
  return title ? `${title} | Kyle Huang` : SITE_TITLE;
}

const HOME_DESCRIPTION =
  "i'm a developer, animator and incoming Waterloo CS student. it's nice to meet you!";
const HOME_IMAGE = '/assets/art/animation/gnome/gnomeThumb.webp';

// plain text of some jsx, ignoring the markup
function toText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(toText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return node.type === 'br' ? ' ' : toText(node.props.children);
  }
  return '';
}

function summarize(node: ReactNode, max = 200) {
  const text = toText(node).replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(' ', max)) + '...';
}

function projectImage({ thumb, img, youtube }: ArtProject) {
  const videoId = youtube?.split('/').pop();
  return thumb ?? img ?? (videoId && `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);
}

function artPage(base: string, project: ArtProject, fallback: { text: string; img: string }): Page {
  return {
    path: `${base}/${project.slug}`,
    title: pageTitle(project.title),
    description: summarize(project.children) || fallback.text,
    image: projectImage(project) ?? fallback.img,
  };
}

// the title and link preview of every page (see metadata.ts).
// projects are picked up automatically; add new top-level pages here and in app/
export const pages: Page[] = [
  { path: '/', title: pageTitle(), description: HOME_DESCRIPTION, image: HOME_IMAGE },
  {
    path: '/coding',
    title: pageTitle('coding'),
    description: "check out some of the projects i've made!",
    image: codingProjects[0].tile.img,
  },
  {
    path: '/art',
    title: pageTitle('art'),
    description: "check out some of the art i've made!",
    image: HOME_IMAGE,
  },
  {
    path: '/about',
    title: pageTitle('about'),
    description: HOME_DESCRIPTION,
    image: '/assets/other/me.webp',
  },
  {
    path: '/light-mode',
    title: pageTitle('light mode'),
    description: HOME_DESCRIPTION,
    image: HOME_IMAGE,
  },
  {
    path: '/resume',
    title: pageTitle('resume'),
    description: HOME_DESCRIPTION,
    image: HOME_IMAGE,
  },
  {
    path: '/coding/other',
    title: pageTitle('other projects'),
    description: otherCodingProjects.map((p) => p.title).join(', '),
    image: '/assets/coding/other/shoyuTofu.webp',
  },
  ...codingProjects.map((p) => ({
    path: `/coding/${p.slug}`,
    title: pageTitle(p.title),
    description: p.tagline ?? p.tile.text,
    image: p.tile.img,
  })),
  ...otherCodingProjects.map((p) =>
    artPage('/coding', p, { text: p.title, img: '/assets/coding/other/shoyuTofu.webp' }),
  ),
  ...artCategories.flatMap((c) => [
    {
      path: `/art/${c.slug}`,
      title: pageTitle(c.tile.title),
      description: c.tile.text,
      image: c.tile.img,
    },
    ...(c.noPages ? [] : c.projects.map((p) => artPage('/art', p, c.tile))),
  ]),
];
