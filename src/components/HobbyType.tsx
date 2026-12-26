'use client';

import { useState } from 'react';
import { GROUPS, hobbyCard, MAX_PICKS } from '@/lib/hobby-type';

export function HobbyType() {
  const [picks, setPicks] = useState(['Board Games', 'Cooking']);
  const card = hobbyCard(picks);
  const full = picks.length >= MAX_PICKS;
  const toggle = (hobby: string) =>
    setPicks(picks.includes(hobby) ? picks.filter((p) => p !== hobby) : full ? picks : [...picks, hobby]);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <div>
        <h2 className="text-5xl leading-[1.05] sm:text-6xl">What’s your hobby type?</h2>
        <p className="mt-5 max-w-lg text-lg">
          Setting up Mafely starts with your hobbies. They decide which people and events you see first, and they make
          you a card like this one. Try it.
        </p>
        <div role="group" aria-label="Hobbies" className="mt-8 flex flex-wrap gap-2.5">
          {GROUPS.flatMap((g) => g.hobbies).map((hobby) => {
            const on = picks.includes(hobby);
            return (
              <button
                key={hobby}
                type="button"
                aria-pressed={on}
                aria-disabled={full && !on}
                onClick={() => toggle(hobby)}
                className="min-h-11 rounded-full border-2 border-ink px-4 text-sm font-medium transition-colors hover:bg-paper aria-disabled:cursor-not-allowed aria-disabled:border-ink/50 aria-disabled:bg-transparent aria-pressed:bg-ink aria-pressed:text-paper"
              >
                {hobby}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm font-medium" role="status">
          {picks.length} of {MAX_PICKS} picked{full && '. Take one off to swap it.'}
        </p>
      </div>

      <div className="mx-auto w-full max-w-sm rounded-[1.75rem] bg-plum p-7 text-paper">
        <h3 className="text-4xl leading-tight" style={{ color: card.accent }} aria-live="polite">
          {card.title}
        </h3>
        <p className="mt-2">{card.line}</p>
        {card.mix.length > 0 && (
          <div className="mt-6">
            <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
              {card.mix.map((m) => (
                <div key={m.label} style={{ flex: m.count, background: m.color }} />
              ))}
            </div>
            <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {card.mix.map((m) => (
                <li key={m.label} className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: m.color }} />
                  {m.label} {Math.round((m.count / picks.length) * 100)}%
                </li>
              ))}
            </ul>
          </div>
        )}
        <dl className="mt-6 space-y-3">
          {[
            ['Perfect Saturday', card.saturday],
            ['You bring', card.brings],
            ['Ask me', card.icebreaker],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-mauve">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
