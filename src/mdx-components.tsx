import type { MDXComponents } from 'mdx/types';

import { EntryLink, Footnote } from './components/EntryParts';

// everything the entries in content/ can use without importing it.
// next looks for this file and function by name
export function useMDXComponents(): MDXComponents {
  return { a: EntryLink, Footnote };
}
