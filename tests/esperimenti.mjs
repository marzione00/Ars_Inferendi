import assert from 'node:assert/strict';
import { traces, settings, encode, decode, binary, entropy } from '../assets/experiments.js';
import { units, lessons } from '../assets/lessons.js';
import { python } from '../assets/python.js';

const keys = units.flatMap(([, labs]) => labs);
assert.equal(new Set(keys).size, 74);
assert.deepEqual(keys, Object.keys(lessons));
let checked = 0;
for (const id of keys) {
  const [, low, high, step] = settings[id];
  const values = Array.isArray(low)
    ? low.map((_, i) => i)
    : Array.from({ length: Math.round((high - low) / step) + 1 }, (_, i) =>
        Number((low + i * step).toFixed(4)),
      );
  const [, answers, key, solution] = lessons[id].quiz;
  assert.ok(answers[key] && solution);
  for (const v of values) {
    const states = traces[id](v);
    assert.ok(states.length >= 2);
    states.forEach((s, i) => {
      for (const field of ['name', 'body', 'diagram', 'calc']) {
        assert.ok(s[field]?.length, id + ' ' + field);
        assert.doesNotMatch(s[field], /NaN|undefined|Infinity/);
      }
      const code = python(id, v, i);
      if (code) for (const j of code.active) assert.ok(code.lines[j]);
      if (s.code) assert.equal(decode(i + 1, s.code), s.sequence);
      checked++;
    });
  }
}
assert.equal(entropy(0.5), 1);
assert.equal(entropy(0), 0);
assert.equal(entropy(1), 0);
assert.match(traces.regressione(0.1)[5].calc, /1,8/);
assert.match(traces.rete(0)[5].calc, / = 0$/);
assert.match(traces.bayes(80)[2].calc, /8\/14/);
assert.match(traces.mutua(50)[2].calc, / = 0 bit/);
assert.match(traces.mutua(100)[2].calc, / = 1 bit/);
assert.match(traces.compressione(0).at(-1).code, /^0101001$/);
assert.equal(traces.compressione(2).at(-1).code.length, 15);
assert.match(traces.classificazione(80)[0].calc, /gradiente = 0$/);
let count = 0;
for (let n = 1; n <= 12; n++) {
  for (let i = 0; i < 2 ** n; i++) {
    const source = i.toString(2).padStart(n, '0');
    const { low, high, total } = encode(source).at(-1);
    const word = binary(low, high);
    assert.equal(decode(n, word), source);
    assert.ok(word.length >= total - 1e-8 && word.length <= total + 2);
    count++;
  }
}
console.log(
  keys.length +
    ' lezioni, ' +
    checked +
    ' stati e ' +
    count +
    ' sequenze decodificate senza errori.',
);
