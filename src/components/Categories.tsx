'use client';

import { useState } from 'react';

// The categories in the app's hobby picker, each with three of its hobbies.
const CATEGORIES = [
  ['🥾', 'Outdoor', 'Hiking, camping, kayaking'],
  ['⚽', 'Sports', 'Soccer, table tennis, bouldering'],
  ['🎲', 'Games', 'Board games, chess, trivia'],
  ['🍳', 'Food', 'Cooking, baking, coffee brewing'],
  ['🎸', 'Music', 'Guitar, singing, DJing'],
  ['🧶', 'Crafts', 'Pottery, knitting, photography'],
  ['🎨', 'Visual Arts', 'Drawing, watercolor, animation'],
  ['🎭', 'Performing Arts', 'Theater, improv, stand-up comedy'],
  ['🏋️', 'Fitness', 'Weightlifting, pilates, CrossFit'],
  ['🧘', 'Wellness', 'Yoga, meditation, journaling'],
  ['💻', 'Tech', 'Coding, robotics, 3D printing'],
  ['📖', 'Learning', 'Languages, book club, astronomy'],
  ['🏛️', 'Culture', 'Museums, film, travel'],
  ['💃', 'Social', 'Dancing, karaoke, public speaking'],
  ['💿', 'Collecting', 'Vinyl records, sneakers, trading cards'],
  ['❤️', 'Volunteering', 'Animal shelter, mentoring, community service'],
];

export function Categories() {
  const [picked, setPicked] = useState(0);

  return (
    <>
      <div role="group" aria-label="Hobby categories" className="mt-10 flex max-w-4xl flex-wrap gap-3">
        {CATEGORIES.map(([emoji, name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
            className="min-h-12 rounded-full bg-paper px-5 text-lg font-medium text-ink transition-colors hover:bg-gold aria-pressed:bg-coral"
          >
            <span aria-hidden="true">{i === picked && '✓ '}{emoji} </span>
            {name}
          </button>
        ))}
      </div>
      <p className="mt-8 text-lg" role="status">
        <span className="font-semibold text-gold">{CATEGORIES[picked][1]}:</span> {CATEGORIES[picked][2]} and more
      </p>
    </>
  );
}
