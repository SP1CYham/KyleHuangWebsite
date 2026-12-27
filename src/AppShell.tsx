'use client';

import {
  useState,
  createContext,
  createRef,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { Howler } from 'howler';

import Header from './components/Header';
import Footer from './components/Footer';
import { OverlayProvider } from './components/ImagOverlay';

import NoiseGrad from './components/NoiseGrad';

interface ContextTypes {
  darkMode: boolean;
  toggleDarkMode: () => void;
  machine: boolean;
  toggleMachine: () => void;
  muted: boolean;
  toggleMute: () => void;
  screenWidth: number;
  mobile: boolean;
}

export const AppContext = createContext<ContextTypes | null>(null);

/*
function getInitialDarkMode(): boolean {
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (prefersLight) return false;

  const initial = getInitialDarkMode();
  document.documentElement.classList.toggle('light', !initial);

  return true;
}
  */

export const scrollContainerRef = createRef<HTMLDivElement>();

// the pages are built without a browser, so there's no real width until they load.
// they get built at a desktop width, then react switches to the real one
const BUILD_WIDTH = 1280;

function subscribeToResize(callback: () => void) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

// everything that stays put while moving between pages (see app/layout.tsx)
export default function AppShell({ children }: { children: ReactNode }) {
  // sorry not sorry light mode users
  const [darkMode, setDarkMode] = useState(true);

  function toggleDarkMode() {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('light', !next);
  }

  const [machine, setMachine] = useState(false);
  function toggleMachine() {
    setMachine(!machine);
  }

  // global mute: covers howler.js sounds here; native players read `muted` from context
  const [muted, setMuted] = useState(false);
  function toggleMute() {
    setMuted((m) => !m);
  }
  useEffect(() => {
    Howler.mute(muted);
  }, [muted]);

  const screenWidth = useSyncExternalStore(
    subscribeToResize,
    () => window.innerWidth,
    () => BUILD_WIDTH,
  );
  const mobile = screenWidth <= 768;

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        machine,
        toggleMachine,
        muted,
        toggleMute,
        screenWidth,
        mobile,
      }}
    >
      <OverlayProvider>
        <div className="h-screen overflow-x-hidden" ref={scrollContainerRef}>
          <Header />
          <NoiseGrad
            direction="to left"
            color="var(--color-shadow)"
            xtraOpacity={0}
            baseFrequency={2}
            percent={80}
          >
            <NoiseGrad
              direction="to right"
              color="var(--color-shadow)"
              xtraOpacity={0}
              baseFrequency={2}
              percent={80}
            >
              <main className="min-h-full">{children}</main>
            </NoiseGrad>
          </NoiseGrad>
          <Footer />
        </div>
      </OverlayProvider>
    </AppContext.Provider>
  );
}
