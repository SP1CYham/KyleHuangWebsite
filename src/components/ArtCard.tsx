'use client';

import { type ReactNode } from 'react';
import { useState } from 'react';
import Link from 'next/link';

import Card from './Card';
import Carousel from './Carousel';
import NoiseGrad from './NoiseGrad';
import asset from '../asset';
import { Itchio } from './ProjectCard';
import { Howl } from 'howler';

//icons
import { TbKeyframes } from 'react-icons/tb';
import { IoMdTime } from 'react-icons/io';
import { MdDateRange } from 'react-icons/md';
import { FaLink } from 'react-icons/fa6';

const expandSfx = new Howl({
  src: [asset('/assets/sfx/expand.mp3')],
});
const contractSfx = new Howl({
  src: [asset('/assets/sfx/contract.mp3')],
});
const clackSfx = new Howl({
  src: [asset('/assets/sfx/clack.mp3')],
});

function iconFunc(num = 1) {
  switch (num) {
    case 0:
      return <TbKeyframes className="h-full w-auto flex-1" />;
    case 1:
      return <IoMdTime className="h-full w-auto flex-1" />;
    case 2:
      return <MdDateRange className="h-full w-auto flex-1" />;
  }
}
function ArtInfo(info = '', value = '', icon = 0) {
  return (
    <div className="flex">
      <div className="h-6 w-full flex-1 shrink-0 align-middle">{iconFunc(icon)}</div>
      <div className="flex-2">{info}</div>
      <div className="text-midtone flex-5 font-bold">
        <span className="hover:animate-wiggle inline-block">{value}</span>
      </div>
    </div>
  );
}

export interface ArtCardProps {
  title: string;
  img?: string;
  imgs?: string[];
  youtube?: string;
  youtubeAspect?: string;
  video?: string;
  itchio?: string;
  itchioEmbed?: number | null; //just the number
  itchioEmbedMobile?: number; //just the number
  children?: ReactNode;
  software?: string[];
  frames?: string;
  time?: string; //time taken to make it
  date?: string; //date it was completed
  links?: string[][];
  wipsNum?: number;
  wips?: string[][];
  wipsPath?: string;
  to?: string; //link to this card's own page
  defaultOpen?: boolean;
}

export default function ArtCard({
  title,
  img,
  imgs,
  youtube,
  youtubeAspect = '16/9',
  video,
  itchio,
  itchioEmbed = null, //just the number
  itchioEmbedMobile, //just the number
  children = null, //text
  software = [''],
  frames = '',
  time = '',
  date = '',
  links = [['']], //write link first, then text representing the link, like: [["www.insta.com", "check it out on insta!"]]
  wipsNum = 3,
  wips,
  wipsPath = '',
  to,
  defaultOpen = false,
}: ArtCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [itchOpen, setItchOpen] = useState(false);

  const heading = to ? (
    // inline styles because the global `a` styles in index.css override tailwind classes
    <Link
      href={to}
      scroll={false}
      style={{ color: 'inherit', fontWeight: 'inherit', textDecoration: 'none' }}
      onClick={() => clackSfx.play()}
    >
      {title} <FaLink className="text-midtone inline h-4 w-4" aria-hidden />
    </Link>
  ) : (
    title
  );

  function addPath(wipsVar: string[][]) {
    if (wipsVar == null) return [];
    return wipsVar.map((row) => [asset(wipsPath + row[0]), ...row.slice(1)]);
  }

  return (
    <>
      <div className="z-1 mb-4 flex flex-col md:flex-row">
        {/*left part*/}
        <NoiseGrad
          className={`bg-accent2 flex min-w-0 flex-3 border-white p-4 text-center align-middle text-wrap ${open ? 'h-auto flex-col rounded-t-2xl rounded-b-none border-x-2 border-t-2 md:rounded-l-2xl md:rounded-r-none md:border-y-2 md:border-r-0 md:border-l-2' : 'justify-center rounded-2xl border-2'}`}
          childClassName={
            open ? 'rounded-t-2xl rounded-b-none md:rounded-l-2xl md:rounded-r-none' : 'rounded-2xl'
          }
          direction="to top"
          color="var(--color-black)"
          baseFrequency={0.6}
          xtraOpacity={50}
        >
          <div
            className={`${open ? 'md:sticky md:top-24' : ''} z-3 flex w-full min-w-0 flex-col items-center`}
          >
            <h2
              className={`-mt-2 mb-1 transition-all duration-200 ease-in-out ${open ? 'h-auto opacity-100 md:h-0 md:opacity-0' : 'h-auto opacity-100'}`}
            >
              {heading}
            </h2>
            {img && (
              <>
                <img
                  src={asset(img)}
                  className={`${open ? 'h-auto' : 'h-120'} aspect-auto w-full rounded-2xl object-contain py-2`}
                  loading="lazy"
                ></img>

                {imgs && (
                  <>
                    {imgs.map((value, index) => (
                      <img
                        src={asset(value)}
                        className={`${open ? 'h-auto' : 'h-120'} aspect-auto w-full rounded-2xl object-contain py-2`}
                        loading="lazy"
                        key={index}
                      />
                    ))}
                  </>
                )}
              </>
            )}

            {youtube && (
              <iframe
                src={youtube}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className={`${open ? 'h-auto' : 'h-96'} w-full max-w-170 rounded-2xl`}
                style={{ aspectRatio: youtubeAspect }}
              ></iframe>
            )}

            {video && (
              <video
                src={asset(video)}
                className={`${open ? 'h-auto' : 'h-96'} w-full max-w-170 rounded-2xl`}
                muted
                autoPlay
                playsInline
                loop
              />
            )}

            {itchio && (
              <>
                <button
                  onClick={() => setItchOpen(!itchOpen)}
                  className="phone:hidden h-20 text-2xl font-black"
                >
                  {itchOpen ? 'close game' : 'load game!'}
                </button>
                {/* phones always show the itch.io widget, since the game won't run there */}
                <div className={itchOpen ? 'contents' : 'phone:contents hidden'}>
                  {Itchio({ title, itchio, itchioEmbed, itchioEmbedMobile, game: itchOpen })}
                </div>
              </>
            )}
            {children !== null && (
              <div>
                <button
                  style={{ marginTop: '10px' }}
                  onClick={() => {
                    setOpen(!open);
                    open ? expandSfx.play() : contractSfx.play();
                  }}
                >
                  {open ? 'less info' : 'more info'}
                </button>
              </div>
            )}

            {wips && (
              <div
                className={`flex w-full min-w-0 flex-col overflow-hidden transition-all duration-200 ease-in-out ${
                  open ? 'mt-3 max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-midtone mb-1 font-medium">concepts, sketches, etc</p>
                <Carousel imgsToShow={wipsNum} imgs={addPath(wips)} />
              </div>
            )}
          </div>
        </NoiseGrad>

        {/*right part, shrinks width into 0, transparent when open == false*/}
        <div
          className={`overflow-hidden transition-all duration-200 ease-in-out ${
            open ? 'h-auto flex-2 flex-col opacity-100' : 'h-0 w-0 opacity-0'
          }`}
          style={{ minWidth: open ? undefined : 0 }}
        >
          <NoiseGrad
            className="bg-accent2 h-full flex-2 rounded-t-none rounded-b-2xl border-2 border-white p-4 text-left md:rounded-l-none md:rounded-r-2xl"
            childClassName="rounded-t-none rounded-b-2xl md:rounded-r-2xl md:rounded-l-none"
            direction="to top"
            color="var(--color-black)"
            baseFrequency={0.6}
            xtraOpacity={50}
          >
            <h2 className="mb-2 hidden shrink-0 truncate text-balance wrap-anywhere md:block">
              {heading}
            </h2>
            <div className="mb-4 min-h-12 shrink-0 place-content-center">{children}</div>

            <div className="flex flex-col sm:flex-row md:flex-col">
              <div className="flex-1">
                {frames !== '' && ArtInfo('frames:', frames, 0)}
                {time !== '' && ArtInfo('time:', time, 1)}
                {date !== '' && ArtInfo('date:', date, 2)}
              </div>

              {software[0] !== '' && (
                <div className="mt-4 h-auto w-auto max-w-1000 flex-1 text-center sm:mt-0 sm:max-w-100 md:mt-4">
                  software used:
                  <br />
                  {software.map((tool, index) => (
                    <Card text={tool} key={index} />
                  ))}
                </div>
              )}
            </div>

            <br />

            {/*replace w button later*/}
            {links[0][0] !== '' && (
              <div className="">
                {links.map((link, index) => (
                  <div className="text-center" key={index}>
                    <Link href={link[0].toString()} replace target="_blank">
                      <button>{link[1].toString()}</button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </NoiseGrad>
        </div>
      </div>
    </>
  );
}
