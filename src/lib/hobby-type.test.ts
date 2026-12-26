import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HOBBIES } from './hobbies.ts';
import { GROUPS, hobbyCard } from './hobby-type.ts';

const title = (...picks: string[]) => hobbyCard(picks).title;

test('hobby type follows the app’s rules', () => {
  assert.equal(title(), 'Blank Canvas');
  assert.equal(title('Hiking'), 'Trail Magnet');
  assert.equal(title('Hiking', 'Cycling', 'Camping'), 'Summit Goblin');
  assert.equal(title('Hiking', 'Cycling', 'Chess'), 'Trail Magnet');
  assert.equal(title('Chess', 'Baking'), 'Snack & Dice');
  assert.equal(title('Chess', 'Pottery'), 'Wildcard');
  assert.equal(title('Chess', 'Baking', 'Hiking'), 'Triple Threat');
  assert.deepEqual(hobbyCard(['Chess', 'Trivia', 'Baking']).mix.map((m) => [m.label, m.count]), [['Games', 2], ['Food', 1]]);
});

test('every hobby you can try is in the app’s list', () => {
  const names = Object.values(HOBBIES).flat().map((h) => h.slice(h.indexOf(' ') + 1));
  assert.equal(new Set(names).size, names.length);
  assert.deepEqual(GROUPS.flatMap((g) => g.hobbies).filter((h) => !names.includes(h)), []);
});
