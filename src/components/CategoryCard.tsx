'use client';

import { useContext } from 'react';
import Link from 'next/link';
import NoiseGrad from './NoiseGrad';
import asset from '../asset';
import { AppContext } from '../AppShell';
import { Howl } from 'howler';

interface categoryProps {
  title: string;
  text: string;
  img: string;
  to: string;
  flex: number;
}

const leverUpSfx = new Howl({
  src: [asset('/assets/sfx/leverUp.ogg')],
});

export function CategoryCard({ title, text, img, to, flex = 1 }: categoryProps) {
  const { darkMode } = useContext(AppContext)!;

  return (
    <Link
      href={to}
      scroll={false} // the art and coding pages scroll themselves
      className={`bg-accent2 group relative h-full min-w-0 overflow-hidden rounded-3xl transition-all duration-300 hover:cursor-pointer ${darkMode ? 'hover:bg-accent active:bg-white' : 'hover:bg-dark active:bg-black'}`}
      // inline because the global `a` styles in index.css override tailwind classes
      style={{
        flex,
        color: 'inherit',
        fontWeight: 'inherit',
        textDecoration: 'none',
        transition: 'all 300ms',
      }}
      onClick={() => leverUpSfx.play()}
    >
      <img
        src={asset(img)}
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-x-110 group-hover:scale-y-110 group-hover:rotate-3 group-active:-rotate-3"
        style={{
          mixBlendMode: darkMode ? 'screen' : 'overlay',
          zIndex: 0,
        }}
        loading="lazy"
      />

      <div className="relative z-10 flex h-full flex-col">
        <NoiseGrad
          className="flex h-full flex-col rounded-3xl transition-all"
          childClassName="rounded-3xl transition-all"
          direction="170deg"
        >
          <NoiseGrad
            className="flex h-full flex-col rounded-3xl border-2 border-white transition-all"
            childClassName="rounded-3xl transition-all"
            percent={60}
            xtraOpacity={0}
            baseFrequency={3}
            direction="170deg"
            color="var(--color-midtone)"
          >
            <p className="text-shadow-accent2 z-10 ml-1 flex-2 shrink-0 text-left text-6xl font-bold -tracking-widest hyphens-auto italic transition-all duration-300 text-shadow-lg/100 group-hover:text-shadow-[8px_8px_0px_rgb(0_0_0/1)] md:hyphens-none md:group-hover:text-[4em] md:group-active:text-[3em]">
              {title}
            </p>
            <p className="group-hover:animate-hover line-clamp-3 inline-block min-h-12 flex-1 shrink-0 place-content-end p-4 text-right align-text-bottom font-medium text-balance text-shadow-[2px_2px_3px_var(--color-accent2)]">
              {text}
            </p>
          </NoiseGrad>
        </NoiseGrad>
      </div>
    </Link>
  );
}

export default function Category({
  categoryArray,
  overrideMax = null,
}: {
  categoryArray: categoryProps[];
  overrideMax?: number | null;
}) {
  const { mobile } = useContext(AppContext)!;
  function findMaxCat() {
    if (!mobile) return overrideMax ? overrideMax : 4;
    else return 2;
  }

  const allCategories: categoryProps[][] = [];
  let currentRow: categoryProps[] = [];
  let currentFlex = 0;

  categoryArray.forEach((category) => {
    currentFlex += category.flex;
    currentRow.push(category);
    if (currentFlex >= findMaxCat()) {
      allCategories.push(currentRow);
      currentRow = [];
      currentFlex = 0;
    }
  });

  //flush remaining items
  if (currentRow.length > 0) {
    allCategories.push(currentRow);
  }

  return (
    <div className="flex flex-col gap-3">
      {allCategories.map((row, rowIndex) => (
        <div key={rowIndex} className="mb-3 flex h-60 gap-3">
          {row.map((category, catIndex) => (
            <CategoryCard
              key={catIndex}
              title={category.title}
              text={category.text}
              img={category.img}
              to={category.to}
              flex={category.flex}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
