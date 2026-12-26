'use client';

import { useEffect, useState } from 'react';
import { HEADLINES } from '@/lib/headlines';

declare global {
  interface Window {
    firstHeadline?: number; // the one this visit started on; the waitlist form sends it
  }
}

const EVERY_MS = 5000;
const FADE_MS = 500; // matches duration-500

// Runs before the first paint, so each visit starts on its own headline without a flash of another one.
const PICK = `{const h=document.getElementById('headline');h.textContent=${JSON.stringify(HEADLINES)}[window.firstHeadline=Math.floor(Math.random()*${HEADLINES.length})];h.dataset.picked='true'}`;

export function Headline() {
  const [index, setIndex] = useState(() =>
    typeof window === 'undefined' ? 0 : (window.firstHeadline ??= Math.floor(Math.random() * HEADLINES.length)),
  );
  const [shown, setShown] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fade = setTimeout(() => setShown(false), EVERY_MS - FADE_MS);
    const next = setTimeout(() => {
      setIndex((index + 1) % HEADLINES.length);
      setShown(true);
    }, EVERY_MS);
    return () => {
      clearTimeout(fade);
      clearTimeout(next);
    };
  }, [index, paused]);

  return (
    <div className="relative">
      {/* Always as tall as the longest headline, so the form below never moves. */}
      <h1 className="flex min-h-[4lh] items-end text-[2.75rem] leading-[1.02] min-[360px]:min-h-[3lh] sm:text-6xl xl:pr-12 xl:text-7xl">
        <span
          id="headline"
          data-picked={typeof window === 'undefined' ? undefined : true}
          className={`transition-opacity duration-500 [@media(scripting:enabled)]:not-data-picked:invisible ${shown ? '' : 'opacity-0'}`}
        >
          {HEADLINES[index]}
        </span>
      </h1>
      <script dangerouslySetInnerHTML={{ __html: PICK }} />
      {/* Accessibility rules (WCAG 2.2.2) ask for a way to stop text that keeps changing. */}
      <button
        type="button"
        aria-label={paused ? 'Play headlines' : 'Pause headlines'}
        onClick={() => {
          setPaused(!paused);
          setShown(true);
        }}
        className="absolute -top-12 right-0 flex size-11 items-center justify-center rounded-full hover:bg-ink/10 motion-reduce:hidden xl:top-auto xl:bottom-0"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 2l10 6-10 6z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z'} />
        </svg>
      </button>
    </div>
  );
}
