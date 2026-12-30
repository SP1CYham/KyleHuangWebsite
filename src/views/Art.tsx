import Base from '../Base';

import HeaderGraphic from '../components/HeaderGraphic';
import Category from '../components/CategoryCard';
import ArtCard from '../components/ArtCard';
import BackLink from '../components/BackLink';
import MusicPlayer from '../components/MusicPlayer';
import { ScrollHere, ScrollToTop } from '../components/Scroll';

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
        <ArtCard key={slug} {...project} to={category.noPages ? undefined : `/art/${slug}`} />
      ))}
    </>
  );
}

// /art             category grid
// /art/<category>  grid + everything in that category
// /art/<project>   just that project
export default function Art({ slug }: { slug?: string }) {
  const category = artCategories.find((c) => c.slug === slug);
  const parent = artCategories.find((c) => c.projects.some((p) => p.slug === slug));
  const project = parent?.projects.find((p) => p.slug === slug);

  if (parent && project) {
    const { slug: projectSlug, ...card } = project;
    return (
      <>
        <ScrollToTop key={`scroll-${projectSlug}`} />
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

        {category ? (
          <ScrollHere key={`scroll-${category.slug}`} className="h-20" />
        ) : (
          <div className="h-20"></div>
        )}

        {category && <CategorySection key={category.slug} category={category} />}
      </Base>
    </>
  );
}
