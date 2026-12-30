import { type ReactNode } from 'react';
import Link from 'next/link';

import { type ArtCardProps } from '../components/ArtCard';
import { type MusicPlayerProps } from '../components/MusicPlayer';
import { artEntry } from './entries';

// every slug here becomes a page at /art/<slug>. categories and projects share that space,
// so a slug can only be used once in this file. categories with noPages only get their own page,
// their projects don't

export interface ArtProject extends ArtCardProps {
  slug: string;
  thumb?: string; // link preview image. only needed if there's no img or youtube video
}

export interface ArtCategory {
  slug: string;
  tile: { title: string; text: string; img: string; flex: number };
  heading?: string;
  intro?: ReactNode;
  tracks?: MusicPlayerProps[];
  noPages?: boolean; // the projects only show up on the category's page
  projects: ArtProject[];
}

export const artCategories: ArtCategory[] = [
  {
    slug: 'animations',
    tile: {
      title: 'animations!',
      text: 'moving pictures and all.',
      img: '/assets/art/animation/gnome/gnomeThumb.webp',
      flex: 2,
    },
    heading: 'animations!',
    intro: (
      <>
        moving pictures! animations are my main artform. <br /> you can find most of these on my{' '}
        <Link href="https://www.youtube.com/@SPICYham" target="_blank">
          youtube channel.
        </Link>{' '}
      </>
    ),
    projects: [
      artEntry('terraria-gnome'),
      artEntry('co-motion'),
      artEntry('terraria-solar-eclipse'),
      artEntry('sherma'),
      artEntry('terraria-goblin-tinkerer'),
      artEntry('hermitcraft-trap'),
      artEntry('dream-vs-gumball'),
      artEntry('pvz-oak-vs-bling-yeti'),
      artEntry('cave-divers'),
    ],
  },

  {
    slug: '3d',
    tile: {
      title: '3D renders',
      text: 'rendered in another dimension!',
      img: '/assets/art/3D/translucent/transPhone.webp',
      flex: 2,
    },
    heading: '3D art',
    intro: (
      <>
        renders and other 3D work.
        <br />
        made with blender!
      </>
    ),
    projects: [
      artEntry('translucent'),
      artEntry('ready-to-depart'),
      artEntry('hermitcraft-bunny'),
      artEntry('hack-the-north'),
      artEntry('ni-hao'),
      artEntry('pokemon-day-2026'),
    ],
  },

  {
    slug: '2d',
    tile: {
      title: '2D art',
      text: 'characters & backgrounds!',
      img: '/assets/art/2D/lostflock.webp',
      flex: 1,
    },
    heading: '2D art',
    intro: <>characters & backgrounds!</>,
    projects: [
      artEntry('late-drive-home'),
      artEntry('esl-door-mural'),
      artEntry('lost-flock'),
      artEntry('pandas-plight'),
      artEntry('pac-ma-menu'),
      artEntry('pikmin-pancake'),
      artEntry('mr-beast-caricature'),
    ],
  },

  {
    slug: 'promo',
    tile: {
      title: 'promo',
      text: 'for school clubs and such',
      img: '/assets/art/promo/asaTeaser.webp',
      flex: 1,
    },
    heading: 'promo',
    intro: <>for school clubs and such.</>,
    projects: [
      artEntry('uw-data-science-club'),
      artEntry('pixel-art-workshop'),
      artEntry('samosa'),
      artEntry('kowloon-city'),
      artEntry('absolute-robotics-reveal-2025'),
      artEntry('comes-in-pairs'),
      artEntry('depths'),
      artEntry('matcha-mochi'),
      artEntry('bedwars-tournament'),
      artEntry('animation-workshop'),
      artEntry('mooncake-workshop'),
      artEntry('secret-santa'),
      artEntry('asia-month-teaser'),
    ],
  },

  {
    slug: 'music',
    tile: {
      title: 'music',
      text: 'dj toenail on the beat',
      img: '/assets/art/3D/readyToDepart.webp',
      flex: 1,
    },
    heading: 'music',
    intro: (
      <>
        most of these are demos or for games,
        <br />
        so these songs are pretty scrappy.
        <br />
        maybe one day i'll put them on streaming platforms?
        <br />
        <br />i use FL Studio to make music.
      </>
    ),
    tracks: [
      { title: "Humpty's Rise: Basement", src: '/assets/music/1basementCombat.ogg' },
      { title: "Humpty's Rise: Factory", src: '/assets/music/eggLevel2.mp3' },
      { title: 'Bittersweet Battle', src: '/assets/music/pinao.mp3' },
      { title: 'Mole Music', src: '/assets/music/victorShakuhachi.mp3' },
      { title: 'Balatro Theme (Remix)', src: '/assets/music/balala.mp3' },
      { title: 'Woodlands Bathroom Simulator: Ram Bossfight', src: '/assets/music/fnaf boss.mp3' },
      { title: '36-Bar Blues', src: '/assets/music/victor1Midi.mp3' },
    ],
    noPages: true,
    projects: [artEntry('buckshot-mobile-ost'), artEntry('co-motion-music')],
  },

  {
    slug: 'other',
    tile: {
      title: 'other stuff',
      text: 'drawings, video essays, etc',
      img: '/assets/art/2D/eslDoor/cDoorIRL.webp',
      flex: 1,
    },
    projects: [],
  },
];
