import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Base from '../Base';
import { scrollContainerRef } from '../App';

import HeaderGraphic from '../components/HeaderGraphic';
import Category from '../components/CategoryCard';
import ArtCard from '../components/ArtCard';
import BackLink from '../components/BackLink';
import MusicPlayer from '../components/MusicPlayer';
import NotFound from './NotFound';
import usePageTitle from '../usePageTitle';

import { artCategories, type ArtCategory } from '../data/art';

function CategorySection({ category }: { category: ArtCategory }) {
  if (!category.heading) {
    return (
      <div className="text-center">
        work in progress! <br /> {':)'}{' '}
      </div>
    );
  }

  return (
    <>
      <h1>
        <span className="inline-block">{category.heading}</span>
      </h1>
      <p className="mb-6 text-center">{category.intro}</p>

      {category.tracks?.map((track) => (
        <MusicPlayer key={track.src} {...track} />
      ))}
      {category.projects.map(({ slug, ...project }) => (
        <ArtCard key={slug} {...project} to={`/art/${slug}`} />
      ))}
    </>
  );
}

// /art             category grid
// /art/<category>  grid + everything in that category
// /art/<project>   just that project
export default function Art() {
  const { slug } = useParams();
  const categoryRef = useRef<HTMLDivElement>(null);

  const category = artCategories.find((c) => c.slug === slug);
  const parent = artCategories.find((c) => c.projects.some((p) => p.slug === slug));
  const project = parent?.projects.find((p) => p.slug === slug);

  usePageTitle(project?.title ?? category?.tile.title ?? (slug ? 'page not found' : 'art'));

  const showCategory = category !== undefined;
  const showProject = project !== undefined;
  useEffect(() => {
    if (showCategory) {
      categoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (showProject) {
      scrollContainerRef.current?.scrollTo({ top: 0 });
    }
  }, [slug, showCategory, showProject]);

  if (slug && !category && !project) return <NotFound />;

  if (parent && project) {
    const { slug: projectSlug, ...card } = project;
    return (
      <>
        <HeaderGraphic title="ART N' STUFF" finalMult={0.83} />
        <Base>
          <BackLink to={`/art/${parent.slug}`} text={`< more ${parent.tile.title}`} />
          <ArtCard key={projectSlug} {...card} defaultOpen={card.children !== undefined} />
        </Base>
      </>
    );
  }

  return (
    <>
      <HeaderGraphic title="ART N' STUFF" finalMult={0.83} />
      <Base>
        <div className="text-center">
          <p className="my-3 wrap-normal">check out some of the art i've made!</p>

          <Category
            categoryArray={artCategories.map((c) => ({ ...c.tile, to: `/art/${c.slug}` }))}
          />
        </div>

        <div className="h-20" ref={categoryRef}></div>

        {category && <CategorySection key={category.slug} category={category} />}
      </Base>
    </>
  );
}
