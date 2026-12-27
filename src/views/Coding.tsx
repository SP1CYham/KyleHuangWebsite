import Link from 'next/link';

import HeaderGraphic from '../components/HeaderGraphic';
import Base from '../Base';
import Category from '../components/CategoryCard';
import ProjectCard from '../components/ProjectCard';
import ArtCard from '../components/ArtCard';
import BackLink from '../components/BackLink';
import { ScrollToTop } from '../components/Scroll';

import { codingProjects, otherCodingProjects } from '../data/coding';

const tiles = [
  ...codingProjects.map((p) => ({ ...p.tile, to: `/coding/${p.slug}` })),
  {
    title: 'other',
    text: 'etc',
    img: '/assets/coding/other/shoyuTofu.webp',
    flex: 1,
    to: '/coding/other',
  },
];

// the part above the project grid
function openProject(slug?: string) {
  if (!slug) return <HeaderGraphic title="CODING" finalMult={1.37} />;

  if (slug === 'other') {
    return (
      <Base>
        {otherCodingProjects.map(({ slug: otherSlug, ...card }) => (
          <ArtCard key={otherSlug} {...card} to={`/coding/${otherSlug}`} />
        ))}
      </Base>
    );
  }

  const project = codingProjects.find((p) => p.slug === slug);
  if (project) return <ProjectCard key={slug} {...project} />;

  const other = otherCodingProjects.find((p) => p.slug === slug);
  if (other) {
    const { slug: otherSlug, ...card } = other;
    return (
      <Base>
        <BackLink to="/coding/other" text="< more other projects" />
        <ArtCard key={otherSlug} {...card} defaultOpen />
      </Base>
    );
  }

  return null;
}

export default function Coding({ slug }: { slug?: string }) {
  return (
    <>
      <ScrollToTop key={`scroll-${slug}`} smooth />
      {openProject(slug)}
      <Base className="text-center">
        <p className="my-3 wrap-normal">
          check out some of the projects i've made! <br /> <br />
          you can find most of my work on{' '}
          <Link href="https://github.com/SP1CYham" target="_blank">
            github
          </Link>
          ,
          <br />
          some of my video games on{' '}
          <Link href="https://sp1cyham.itch.io" target="_blank">
            itch.io
          </Link>
          ,
          <br />
          and my hackathon projects on{' '}
          <Link href="https://devpost.com/kylehuang1107" target="_blank">
            devpost!
          </Link>
          <br />
          <br />
        </p>

        <Category overrideMax={5} categoryArray={tiles} />
      </Base>
    </>
  );
}
