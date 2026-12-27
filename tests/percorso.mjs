import assert from 'node:assert/strict';
import {
  D,
  L,
  H,
  CAP,
  V,
  train,
  test,
  valid,
  vocab,
  run,
  init,
  tokens,
  blank,
  evaluate,
  update,
  bits,
  softmax,
} from '../assets/percorso/decoder.js';
import { w, choices, inspect, methods, at } from '../assets/percorso/modello.js';
import { history } from '../assets/percorso/pesi.js';
import { settings, traces, lessons } from '../assets/percorso/indice.js';
import { attention } from '../assets/percorso/attenzione.js';
import { compare } from '../assets/percorso/gpt.js';
import { cachedCheck, quantize } from '../assets/percorso/scala.js';
import { retrieve } from '../assets/percorso/assistente.js';
import { corpus, count, merge } from '../assets/percorso/testo.js';
import { sum } from '../assets/common/numeri.js';
const near = (x, y, tol = 1e-8) => assert.ok(Math.abs(x - y) < tol, x + ' ≠ ' + y);
const equal = (a, b) => {
  assert.equal(a.length, b.length);
  a.forEach((v, i) => near(v, b[i]));
};
assert.equal(Object.keys(settings).length, 60);
for (const [id, l] of Object.entries(lessons)) {
  assert.ok(l.try && l.formula && l.question && l.intro && l.math && l.quiz[2] >= 0, id);
}
assert.deepEqual(count(corpus, ['del', 'vicino'], 'abbaia'), [1, 4]);
assert.deepEqual(count(corpus, ['cane', 'del', 'vicino'], 'abbaiano'), [0, 2]);
let chars = [...'cane cani cane'];
for (let i = 0; i < 5; i++) {
  const { out, pair } = merge(chars);
  if (!i) assert.deepEqual(pair, ['c', 'a']);
  assert.equal(out.join(''), chars.join(''));
  chars = out;
}
assert.match(traces.perplessita(1).at(-1).calc, /12,129/);
assert.match(traces.xor(2).at(-1).calc, /0 \/ 4/);
assert.match(traces.rnn(4).at(-1).calc, /0,507 bit/);
assert.match(traces.lstm(0).at(-1).calc, /0,218 bit/);
assert.match(traces.additiva(1).at(-1).calc, /1,847/);
const a = attention();
a.weights.forEach((row, i) => {
  near(sum(row), 1);
  assert.ok(row.slice(i + 1).every((v) => v === 0));
});
near(a.result[3][0], 0.461, 0.001);
near(a.result[3][1], 1.48, 0.001);
assert.match(traces.causalita(3).at(-1).calc, /scarto 0$/);
assert.doesNotMatch(traces.causalita(2).at(-1).calc, /scarto 0$/);
assert.deepEqual([L, H, D, V, CAP], [2, 2, 32, 26, 16]);
assert.equal(sum(Object.values(w).map((x) => x.length)), 18560);
assert.deepEqual([train.length, valid.length, test.length], [28, 4, 4]);
assert.equal(new Set([...train, ...valid, ...test]).size, 36);
assert.deepEqual(vocab.slice(2), [...new Set(train.join(' ').split(' '))]);
assert.deepEqual(tokens('IL CANE del vicino'), [0, 2, 3, 6, 19]);
assert.deepEqual(tokens('lupo'), [0, 1]);
near(evaluate(w, train), history.at(-1)[1], 1e-7);
near(evaluate(w, valid), history.at(-1)[2], 1e-7);
near(evaluate(w, test), 1.577598319, 1e-6);
for (const [i, s] of choices.entries()) {
  const r = inspect(s);
  near(sum(r.p), 1);
  if (i < 4) assert.equal(r.word, test[i].split(' ').at(-2));
  else assert.equal(r.word, '.');
  for (const b of r.blocks)
    for (const head of b.att)
      head.forEach((r, t) => {
        assert.equal(r.length, t + 1);
        near(sum(r), 1);
      });
  for (let k = 0; k < V; k++) {
    let z = 0;
    for (let j = 0; j < D; j++) z += at(r.final)[j] * w.U[j * V + k];
    near(z, r.z[k]);
  }
  equal(r.p, softmax(r.z));
  for (const [m] of methods.entries())
    for (const u of [0, 0.02, 0.42, 0.999]) {
      const { id, dist } = inspect(s, m, u);
      assert.ok(dist[id] > 0);
      near(sum(dist), 1);
      if (m === 3) assert.equal(dist.filter((x) => x > 0).length, 3);
      assert.equal(inspect(s, m, u).id, id);
    }
}
const [tri, p] = compare(choices[0], 'abbaia');
near(tri, 1 / 28);
near(bits(p), 0.04279844);
assert.ok(compare(choices[4], 'abbaia')[1] < tri);
assert.equal(inspect('cane '.repeat(24)).ids.length, 16);

// Calcolo causale parallelo, per prefissi e con la cache aggiornata token per token.
for (const s of test) {
  const ids = tokens(s),
    all = run(w, ids),
    cache = {};
  for (let j = 0; j < ids.length; j++) {
    const prefix = run(w, ids.slice(0, j + 1));
    const inc = run(w, [ids[j]], { cache });
    equal(prefix.next, all.probs[j]);
    equal(at(prefix.logits, V), inc.logits);
    const changed = run(
      w,
      ids.map((x, t) => (t > j ? 1 : x)),
    );
    equal(changed.probs[j], all.probs[j]);
  }
}
for (let n = 1; n <= 12; n++) {
  const { cache, err } = cachedCheck(n);
  assert.ok(err < 1e-9);
  assert.equal(cache.length, n + 1);
  assert.equal(cache[1].v.length, (n + 1) * 32);
}

// Verifica di una coordinata con gradiente non trascurabile per ciascuna matrice.
const model = init(),
  grad = blank(model),
  t = tokens(train[3]),
  context = t.slice(0, -1),
  targets = t.slice(1);
run(model, context, { grad, targets });
const loss = () => run(model, context, { targets }).loss;
for (const name of Object.keys(model)) {
  const g = grad[name],
    i = g.map(Math.abs).indexOf(Math.max(...g.map(Math.abs)));
  assert.ok(Math.abs(g[i]) > 1e-7, name);
  const start = model[name][i],
    e = 1e-5;
  model[name][i] = start + e;
  const right = loss();
  model[name][i] = start - e;
  const left = loss();
  model[name][i] = start;
  near(g[i], (right - left) / (2 * e), 1e-6);
}
const before = loss();
update(model, [train[3]], 0.002);
assert.ok(loss() < before);
for (const b of [2, 4, 8]) {
  const { values, codes, bytes, scale } = quantize(w.U, b);
  assert.equal(bytes, (w.U.length * b) / 8 + 4);
  codes.forEach((v, i) => {
    assert.ok(Math.abs(v) < 2 ** (b - 1));
    assert.ok(Math.abs(values[i] - w.U[i]) <= scale / 2 + 1e-12);
  });
}
assert.deepEqual(
  [0, 1, 2].map((i) => traces.gqa(i)[0].calc.split(' MiB')[0]),
  ['Cache stimata 24', 'Cache stimata 6', 'Cache stimata 3'],
);
assert.match(traces.dpo(75).at(-1).calc, /0,415/);
assert.equal(retrieve('Quando apre martedì?'), 1);
assert.equal(retrieve('Aperto domenica?'), -1);
console.log(
  'Laboratori dei capitoli 7–9 e 11–18 · 60 lezioni, 15 matrici con gradiente verificato, causalità, cache KV, campionamento, quantizzazione e fonti.',
);
