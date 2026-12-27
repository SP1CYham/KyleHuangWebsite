import { existsSync } from 'node:fs';
import path from 'node:path';
import { isValidElement, type ReactNode } from 'react';
import type { MDXContent } from 'mdx/types';

import type { ArtProject } from './art';
import type { CodingProject } from './coding';

// reads the entries in content/. each .mdx file is one project: the details go between the ---
// lines, the description goes below them, and the file name is the slug.
// a mistake in the details stops the build and says which file it's in

interface EntryFile {
  default: MDXContent;
  frontmatter?: unknown;
}

const files = import.meta.glob<EntryFile>('/content/**/*.mdx', { eager: true });

type Details = Record<string, unknown>;

// the page each file should end up on. metadata.ts checks that none were forgotten
export const entryPaths = Object.keys(files).map((file) => {
  const [, , section] = file.split('/');
  return { file, path: `/${section}/${path.posix.basename(file, '.mdx')}` };
});

function openEntry(section: 'art' | 'coding', slug: string) {
  const found = entryPaths.find((entry) => entry.path === `/${section}/${slug}`);
  if (!found) throw new Error(`there's no ${slug}.mdx in content/${section}`);

  const { file } = found;
  const { default: Content, frontmatter } = files[file];
  const details = (frontmatter ?? {}) as Details;
  const used = new Set<string>();

  function fail(message: string): never {
    throw new Error(`${file}: ${message}`);
  }

  function read<T>(key: string, kind: string, isValid: (value: unknown) => boolean) {
    used.add(key);
    if (!(key in details)) return undefined;
    const value = details[key];
    if (value === null) fail(`"${key}" is empty. if it starts with a #, put quotes around it`);
    if (!isValid(value)) fail(`"${key}" should be ${kind}`);
    return value as T;
  }

  const isText = (value: unknown) => typeof value === 'string';
  const text = (key: string) => read<string>(key, 'text', isText);
  const number = (key: string) => read<number>(key, 'a number', (v) => typeof v === 'number');
  const flag = (key: string) => read<boolean>(key, 'true or false', (v) => typeof v === 'boolean');
  const list = (key: string) =>
    read<string[]>(key, 'a list of text', (v) => Array.isArray(v) && v.every(isText));
  // lines like "name: text"
  const pairs = (key: string) => {
    const value = read<Record<string, string>>(
      key,
      'lines like "name: text"',
      (v) => typeof v === 'object' && !Array.isArray(v) && Object.values(v as object).every(isText),
    );
    return value && Object.entries(value);
  };

  const folder = text('folder') ?? '';

  // files are looked up in the entry's folder, unless they start with a /
  function mediaPath(name: string) {
    const full = name.startsWith('/') ? name : path.posix.join('/', folder, name);
    if (!existsSync(path.join(process.cwd(), 'public', full))) fail(`public${full} doesn't exist`);
    return full;
  }
  const media = (key: string) => {
    const name = text(key);
    return name && mediaPath(name);
  };

  // called rather than written as <Content />, so routes.ts can read the text inside
  const body = Content({});
  const hasBody = isValidElement<{ children?: ReactNode }>(body) && !!body.props.children;

  const title = text('title') ?? fail('"title" is missing');
  const youtube = text('youtube');

  return {
    fail,
    text,
    number,
    flag,
    media,
    mediaPath,
    list,
    // fields that art and coding entries share
    shared: {
      slug,
      title,
      img: media('img'),
      video: media('video'),
      youtube: youtube && `https://www.youtube.com/embed/${youtube}`,
      itchio: text('itchio'),
      itchioEmbed: number('itchioEmbed'),
      itchioEmbedMobile: number('itchioEmbedMobile'),
      // "youtube" links to the video above, so its id is only written once
      links: pairs('links')?.map(([label, url]) => {
        if (url !== 'youtube') return [url, label];
        if (!youtube) fail(`"${label}" links to youtube, but there's no "youtube" video`);
        return [`https://www.youtube.com/watch?v=${youtube}`, label];
      }),
    },
    uses: list('uses'),
    pics: pairs('pics')?.map(([name, caption]) => [mediaPath(name), caption]),
    children: hasBody ? <div className="entry-text">{body}</div> : undefined,
    // call this last. it catches typos like "titel"
    done() {
      const unknown = Object.keys(details).filter((key) => !used.has(key));
      if (unknown.length > 0) fail(`unknown details: ${unknown.join(', ')}`);
    },
  };
}

// 2025-11-23 -> Nov 23, 2025. anything else is shown the way it's written
function formatDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

// a project shown as an ArtCard
function cardEntry(section: 'art' | 'coding', slug: string): ArtProject {
  const entry = openEntry(section, slug);
  const date = entry.text('date');
  if (date && /^\d{4}-/.test(date) && isNaN(Date.parse(date))) {
    entry.fail(`"date" isn't a real date: ${date}`);
  }

  const project: ArtProject = {
    ...entry.shared,
    imgs: entry.list('imgs')?.map(entry.mediaPath),
    youtubeAspect: entry.text('youtubeAspect'),
    thumb: entry.media('thumb'),
    software: entry.uses,
    frames: entry.text('frames'),
    time: entry.text('time'),
    date: date && formatDate(date),
    wips: entry.pics,
    children: entry.children,
  };
  entry.done();
  return project;
}

export const artEntry = (slug: string) => cardEntry('art', slug);
export const otherCodingEntry = (slug: string) => cardEntry('coding', slug);

export function codingEntry(slug: string): CodingProject {
  const entry = openEntry('coding', slug);

  const project: CodingProject = {
    ...entry.shared,
    tile: {
      title: entry.text('tileTitle') ?? entry.shared.title,
      text: entry.text('tileText') ?? entry.fail('"tileText" is missing'),
      img: entry.media('tileImg') ?? entry.fail('"tileImg" is missing'),
      flex: entry.number('tileFlex') ?? 2,
    },
    tagline: entry.text('tagline'),
    titleImg: entry.media('titleImg'),
    titleShadow: entry.text('titleShadow'),
    imgMinusHeight: entry.number('imgMinusHeight'),
    pixel: entry.flag('pixel'),
    videoLoop: entry.flag('videoLoop'),
    itchAspect: entry.number('itchAspect'),
    overrideEmbed: entry.text('overrideEmbed'),
    uses: entry.uses,
    ss: entry.pics,
    ssPath: '', // pics already have their full path
    children: entry.children,
  };
  entry.done();
  return project;
}
