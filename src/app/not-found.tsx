import type { Metadata } from 'next';

import { pageTitle } from '../data/routes';
import NotFound from '../views/NotFound';

export const metadata: Metadata = { title: pageTitle('page not found') };

// github pages has no /art/, only /art, so try again without the slash
const dropTrailingSlash = `
if (/.\\/+$/.test(location.pathname)) {
  location.replace('/' + location.pathname.replace(/^\\/+|\\/+$/g, '') + location.search + location.hash);
}
`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: dropTrailingSlash }} />
      <NotFound />
    </>
  );
}
