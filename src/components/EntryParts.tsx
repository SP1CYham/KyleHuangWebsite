import type { ComponentProps, ReactNode } from 'react';
import Link from 'next/link';

// what the entries in content/ are made of, besides plain text

// links written like [this](https://...). other websites open in a new tab
export function EntryLink({ href = '', children }: ComponentProps<'a'>) {
  const external = /^https?:\/\//.test(href);
  return (
    <Link href={href} target={external ? '_blank' : undefined}>
      {children}
    </Link>
  );
}

// tiny text: <Footnote>*technically...</Footnote>
export function Footnote({ children }: { children: ReactNode }) {
  return (
    <div className="[&_p]:inline">
      <i className="text-[7px]">{children}</i>
    </div>
  );
}
