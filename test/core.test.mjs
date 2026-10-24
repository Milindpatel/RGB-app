import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const Core = createRequire(import.meta.url)('../colorGame-core.js');

test('randomColor returns a valid rgb() string', () => {
  for (let i = 0; i < 100; i++) {
    const m = Core.randomColor().match(/^rgb\((\d+), (\d+), (\d+)\)$/);
    assert.ok(m);
    m.slice(1).forEach((n) => assert.ok(Number(n) >= 0 && Number(n) <= 255));
  }
  assert.equal(Core.randomColor(() => 0.999), 'rgb(255, 255, 255)');
});

test('generateColors never repeats a color', () => {
  let i = 0;
  const seq = [0, 0, 0, 0, 0, 0, 0.5, 0.5, 0.5]; // first two colors identical
  const colors = Core.generateColors(2, () => seq[i++ % seq.length]);
  assert.equal(new Set(colors).size, 2);
});

test('newRound uses 3 squares in easy and 6 in hard, with the target among them', () => {
  const easy = Core.newRound('easy');
  const hard = Core.newRound('hard');
  assert.equal(easy.colors.length, 3);
  assert.equal(hard.colors.length, 6);
  assert.ok(hard.colors.includes(hard.target));
  assert.equal(hard.won, false);
});
