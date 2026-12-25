import assert from 'node:assert/strict';
import { stages } from '../assets/fasi.js';
import { symbol, icon, preview } from '../assets/pictures.js';
import { plane, drawers } from '../assets/solidi.js';
import { traces, settings } from '../assets/experiments.js';

const { at } = plane(0, 0);
assert.deepEqual(at(12, 12, 12), [0, 0]);
assert.deepEqual(at(0, 0, 10), [0, -10]);
assert.equal(at(1, 0)[0], -at(0, 1)[0]);
const valid = (s) => assert.doesNotMatch(s, /NaN|undefined|Infinity|<script/);
for (let i = 0; i < 6; i++) {
  valid(icon(i));
  valid(preview(i));
}
valid(icon(6));
for (let lo = 1; lo <= 8; lo++) valid(drawers(lo, lo));
let checked = 0;
for (const [id, config] of Object.entries(settings)) {
  const [, low, high, step] = config;
  const values = Array.isArray(low)
    ? low.map((_, i) => i)
    : Array.from({ length: Math.round((high - low) / step) + 1 }, (_, i) =>
        Number((low + i * step).toFixed(4)),
      );
  for (const v of values) {
    const frames = traces[id](v, 1);
    const buttons = stages(id, frames.length);
    assert.ok(buttons.length >= 2, id);
    assert.equal(buttons[0].pos, 0);
    buttons.forEach(({ pos, icon, name }, j) => {
      assert.ok(name.length > 0 && frames[pos]?.name, id);
      assert.ok(!j || pos > buttons[j - 1].pos, id);
      valid(symbol(icon));
    });
    for (const { diagram } of frames) {
      valid(diagram);
      checked++;
    }
  }
}
console.log(
  'Disegni · ' +
    Object.keys(settings).length +
    ' laboratori e ' +
    checked +
    ' fotogrammi verificati.',
);
