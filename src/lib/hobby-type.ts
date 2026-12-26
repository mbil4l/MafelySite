// The "hobby card" from the app's setup (Mafely/app/src/features/onboarding/result.ts): same names, same rules,
// with a short list of its hobbies.
type Group = {
  key: string;
  label: string;
  accent: string;
  hobbies: string[];
  names: [string, string]; // 1 or 2 picks, 3 or more
  line: string;
  saturday: string;
  brings: string;
  icebreaker: string;
};

export const GROUPS: Group[] = [
  {
    key: 'outdoor', label: 'Outdoors', accent: '#7FBF8E', hobbies: ['Hiking', 'Cycling', 'Camping'],
    names: ['Trail Magnet', 'Summit Goblin'], line: 'If it has a sky over it, you are in.',
    saturday: 'Muddy shoes by noon, big lunch after', brings: 'Snacks and a route', icebreaker: 'Best view you ever had to earn?',
  },
  {
    key: 'sports', label: 'Sports', accent: '#E8A857', hobbies: ['Table Tennis', 'Bouldering', 'Soccer'],
    names: ['Benchwarmer No More', 'Court Menace'], line: 'You keep score, even when you say you do not.',
    saturday: 'One game turns into best of five', brings: 'The spare racket', icebreaker: 'Rematch or bragging rights?',
  },
  {
    key: 'making', label: 'Making', accent: '#D98CB3', hobbies: ['Pottery', 'Photography', 'Knitting'],
    names: ['Color Thief', 'Glue Gun Legend'], line: 'You cannot leave a blank thing blank.',
    saturday: 'A table covered in half-finished genius', brings: 'Extra supplies', icebreaker: 'What did you make that surprised you?',
  },
  {
    key: 'food', label: 'Food', accent: '#F08A6B', hobbies: ['Cooking', 'Baking', 'Coffee Brewing'],
    names: ['Snack Scout', 'Flavor Alchemist'], line: 'Every plan is better with something to share.',
    saturday: 'Market run, then an ambitious recipe', brings: 'Something homemade', icebreaker: 'The dish you would defend forever?',
  },
  {
    key: 'stage', label: 'Music', accent: '#A78BFA', hobbies: ['Guitar', 'Singing', 'DJing'],
    names: ['Aux Cord Royalty', 'Spotlight Magnet'], line: 'You turn a room into an occasion.',
    saturday: 'Rehearsal that becomes a sing-along', brings: 'The playlist', icebreaker: 'What song are you secretly great at?',
  },
  {
    key: 'games', label: 'Games', accent: '#8FA8F0', hobbies: ['Board Games', 'Chess', 'Trivia'],
    names: ['Dice Goblin', 'Final Boss'], line: 'Friendly on the surface. Three moves ahead underneath.',
    saturday: '“One quick round” until midnight', brings: 'The box with all the expansions', icebreaker: 'Which game ends friendships?',
  },
];

// Two groups tied for the lead get their own name.
const COMBOS: Record<string, string> = {
  'outdoor+food': 'Campfire Chef',
  'outdoor+sports': 'Sunburn Society',
  'food+games': 'Snack & Dice',
  'making+stage': 'Studio Gremlin',
  'stage+games': 'Chaos Conductor',
};

export const MAX_PICKS = 5;

export function hobbyCard(picks: string[]) {
  const ranked = GROUPS.map((group) => ({ group, count: group.hobbies.filter((h) => picks.includes(h)).length }))
    .filter((g) => g.count > 0)
    .sort((a, b) => b.count - a.count);
  if (ranked.length === 0) {
    return {
      title: 'Blank Canvas', line: 'Nothing picked yet, which means everything is still possible.', accent: '#E6BE8A',
      saturday: 'Say yes to the first good invite', brings: 'Fresh eyes', icebreaker: 'What should I try first?', mix: [],
    };
  }
  const [first, second, third] = ranked;
  const { names, line, accent, saturday, brings, icebreaker } = first.group;
  let title = names[first.count >= 3 ? 1 : 0];
  if (third?.count === first.count) title = 'Triple Threat';
  else if (second?.count === first.count) title = COMBOS[`${first.group.key}+${second.group.key}`] ?? COMBOS[`${second.group.key}+${first.group.key}`] ?? 'Wildcard';
  const mix = ranked.map(({ group, count }) => ({ label: group.label, color: group.accent, count }));
  return { title, line, accent, saturday, brings, icebreaker, mix };
}
