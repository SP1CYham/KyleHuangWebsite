import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '../index.css';
import AppShell from '../AppShell';
import { SITE } from '../metadata';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

// old links looked like /#/art, so send them to /art. this runs before anything is drawn
const redirectOldLinks = `
if (location.hash.startsWith('#/')) location.replace(location.hash.replace(/^#[\\\\/]+/, '/'));
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectOldLinks }} />

        {/*azeret mono*/}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Azeret+Mono:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
