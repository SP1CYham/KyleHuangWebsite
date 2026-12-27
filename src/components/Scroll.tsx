'use client';

import { useEffect, useRef } from 'react';
import { scrollContainerRef } from '../AppShell';

// both of these scroll once, when they first show up. give them a key to scroll again

export function ScrollToTop({ smooth = false }: { smooth?: boolean }) {
  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  }, [smooth]);

  return null;
}

export function ScrollHere({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // on a phone, a freshly loaded page switches from the desktop layout it was built with right
    // after this runs, which moves things. wait a frame so we scroll to where it ends up
    const frame = requestAnimationFrame(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return <div ref={ref} className={className}></div>;
}
