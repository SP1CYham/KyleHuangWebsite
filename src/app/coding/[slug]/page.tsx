import { pages } from '../../../data/routes';
import { metadataFor } from '../../../metadata';
import Coding from '../../../views/Coding';

type Props = PageProps<'/coding/[slug]'>;

// anything not listed below is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  const base = '/coding/';
  return pages
    .filter((page) => page.path.startsWith(base))
    .map((page) => ({ slug: page.path.slice(base.length) }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return metadataFor(`/coding/${slug}`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <Coding slug={slug} />;
}
