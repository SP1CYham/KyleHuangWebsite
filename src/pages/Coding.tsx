import { useEffect } from 'react';
import { scrollContainerRef } from '../App';
import { Link, useParams } from 'react-router-dom';

import HeaderGraphic from '../components/HeaderGraphic';
import Base from '../Base';
import Category from '../components/CategoryCard';
import ProjectCard from '../components/ProjectCard';
import ArtCard from '../components/ArtCard';
import BackLink from '../components/BackLink';
import NotFound from './NotFound';
import usePageTitle from '../usePageTitle';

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

function titleFor(slug?: string) {
  if (!slug) return 'coding';
  if (slug === 'other') return 'other projects';
  const project = [...codingProjects, ...otherCodingProjects].find((p) => p.slug === slug);
  return project?.title ?? 'page not found';
}

// the part above the project grid. null means there's no such project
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

export default function Coding() {
  const { slug } = useParams();
  usePageTitle(titleFor(slug));

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const opened = openProject(slug);
  if (!opened) return <NotFound />;

  return (
    <>
      {opened}
      <Base className="text-center">
        <p className="my-3 wrap-normal">
          check out some of the projects i've made! <br /> <br />
          you can find most of my work on{' '}
          <Link to="https://github.com/SP1CYham" target="_blank">
            github
          </Link>
          ,
          <br />
          some of my video games on{' '}
          <Link to="https://sp1cyham.itch.io" target="_blank">
            itch.io
          </Link>
          ,
          <br />
          and my hackathon projects on{' '}
          <Link to="https://devpost.com/kylehuang1107" target="_blank">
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
