'use client';

import { useState, createContext, createRef, useEffect, type ReactNode } from 'react';

import { Howler } from 'howler';

import Header from './components/Header';
import Footer from './components/Footer';
import { OverlayProvider } from './components/ImagOverlay';

import NoiseGrad from './components/NoiseGrad';
import ClickParticles from './components/ClickParticles';

interface ContextTypes {
  darkMode: boolean;
  toggleDarkMode: () => void;
  machine: boolean;
  toggleMachine: () => void;
  muted: boolean;
  toggleMute: () => void;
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
    if (!muted) {
      Howler.mute(false);
      return;
    }
    // wait a moment so the mute button's own click is heard
    const timer = setTimeout(() => Howler.mute(true), 300);
    return () => clearTimeout(timer);
  }, [muted]);

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        machine,
        toggleMachine,
        muted,
        toggleMute,
      }}
    >
      <ClickParticles />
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
