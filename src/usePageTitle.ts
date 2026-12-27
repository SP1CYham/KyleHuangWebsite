import { useEffect } from 'react';

const SITE_TITLE = "Kyle Huang's Website";

export function pageTitle(title?: string) {
  return title ? `${title} | Kyle Huang` : SITE_TITLE;
}

// the build already puts the right title in each page's html (see scripts/static-routes.mjs).
// this keeps the browser tab correct when moving between pages without a reload
export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = pageTitle(title);
  }, [title]);
}
