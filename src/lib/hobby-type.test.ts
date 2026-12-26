import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hobbyCard } from './hobby-type.ts';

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
