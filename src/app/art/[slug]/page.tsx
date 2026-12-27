import { pages } from '../../../data/routes';
import { metadataFor } from '../../../metadata';
import Art from '../../../views/Art';

type Props = PageProps<'/art/[slug]'>;

// anything not listed below is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  const base = '/art/';
  return pages
    .filter((page) => page.path.startsWith(base))
    .map((page) => ({ slug: page.path.slice(base.length) }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return metadataFor(`/art/${slug}`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <Art slug={slug} />;
}
