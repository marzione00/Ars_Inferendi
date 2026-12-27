import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { experiments } from '../assets/misure/indice.js';
import { routes } from '../assets/misure/percorsi.js';
import { chain, judge } from '../assets/misure/generativi.js';
import { bill } from '../assets/misure/linguaggio.js';
import { h } from '../assets/misure/strumenti.js';
import { w, choices } from '../assets/percorso/modello.js';
import { tokens, test, run, evaluate, softmax, D, K, H } from '../assets/percorso/decoder.js';
import { chapters } from '../assets/indice.js';
import { volumes } from '../assets/atlante/indice.js';
import { sum, logistic } from '../assets/common/numeri.js';

const near = (x, y, tol = 1e-10) => assert.ok(Math.abs(x - y) < tol, x + ' ≠ ' + y);
const { pooling, ablazione, elbo, discriminatore, inversa, contesto, bilancio } = experiments;
const last = (lab, i, params) => lab.run(i, params).at(-1).measures;
for (const edition of ['', 'en/']) {
  let n = 0;
  for (const { path, labs } of [...chapters, ...volumes]) {
    const html = readFileSync('dist/' + edition + path + '/index.html', 'utf8');
    assert.equal(
      html.split('class="bit-note"><summary><span>' + (edition ? 'In bits' : 'In bit') + '</span>')
        .length - 1,
      labs.length,
      path,
    );
    if (path !== 'macchina') n += labs.length;
    for (const [, id] of routes.filter((r) => r[0] === path)) {
      assert.ok(html.includes('id="' + id + '"'));
      assert.ok(html.includes('data-deep="' + id + '"'));
    }
  }
  assert.equal(n + 1, 98); // La rete a sei pesi si trova nella macchina.
}
assert.deepEqual(
  routes.map((r) => r[1]),
  Object.keys(experiments),
);
for (const lab of Object.values(experiments)) {
  for (const [name, value, params, i] of lab.presets) {
    for (const [key, v] of Object.entries(params)) {
      const rule = lab.params.find((p) => p.key === key);
      assert.ok(rule && v >= rule.min && v <= rule.max, name);
    }
    const frames = lab.run(value, params);
    assert.ok(frames[i ?? frames.length - 1]);
    assert.doesNotMatch(JSON.stringify(frames), /NaN|undefined|Infinity/);
  }
}

// Enumerazione completa delle immagini, con entrambe le non linearità.
for (let activation = 0; activation <= 1; activation++)
  for (let window = 0; window <= 2; window++) {
    const groups = new Set();
    for (let i = 0; i < 12; i++) {
      const frames = pooling.run(i, { activation, window });
      let previous = Infinity;
      for (const { measures: m } of frames) {
        assert.ok(m.retained <= previous + 1e-12);
        near(m.lost + m.retained, Math.log2(12));
        assert.ok(m.match.includes(i));
        previous = m.retained;
      }
      const { match, orientation, retained, count } = frames.at(-1).measures;
      groups.add(match.join());
      assert.equal(count, 2 * (3 - window) + 1 - activation);
      near(orientation, activation ? 1 : 0.5);
      if (window === 2) near(retained, activation ? 1 : 1.5);
    }
    assert.equal(groups.size, last(pooling, 0, { activation, window }).count);
  }
for (let pixel = 1; pixel <= 16; pixel++) {
  const { dx, dy } = pooling.run(4, { pixel })[1].measures;
  assert.equal(dx, (pixel - 1) % 4 === 1 ? -1 : 0);
  assert.equal(dy, 0);
}
const original = structuredClone(w);
for (let i = 0; i < 4; i++) {
  const ids = tokens(choices[i]);
  assert.deepEqual(ids, tokens(test[i]).slice(0, -2));
  for (let unit = 0; unit < 4; unit++) {
    const frames = ablazione.run(i, { unit });
    const { alpha } = frames[2].measures;
    softmax(frames[1].measures.scores).forEach((a, j) => near(a, alpha[j]));
    near(sum(alpha), 1);
    const { p, q, div, target, delta } = frames.at(-1).measures;
    near(sum(q), 1);
    near(delta, Math.log2(p[target] / q[target]));
    assert.ok(div > 0);
    const intact = last(ablazione, i, { unit, gain: 1 });
    near(intact.div, 0);
    assert.deepEqual(intact.q, p);
    // Controllo indipendente. Scalare le colonne di V prima della media deve
    // coincidere con scalare le righe della proiezione O dopo la media.
    const key = 'V' + Math.floor(unit / H),
      col = (unit % H) * K;
    for (const gain of [0, 0.5]) {
      const values = w[key].map((x, j) => (j % D >= col && j % D < col + K ? x * gain : x));
      const reference = run({ ...w, [key]: values }, ids);
      const edited = last(ablazione, i, { unit, gain });
      reference.next.forEach((v, j) => near(edited.q[j], v));
    }
  }
  const idsAll = tokens(test[i]);
  const cost = run(w, idsAll.slice(0, -1), { targets: idsAll.slice(1) }).loss;
  near(last(contesto, i, { history: 5 }).mean, cost);
  for (const history of [0, 2, 5])
    for (const temperature of [0.5, 1, 2]) {
      const trace = bill(i, history, temperature);
      const { mean, ppl } = last(contesto, i, { history, temperature });
      near(mean, sum(trace.map((x) => x.surprise)) / trace.length);
      near(ppl, 2 ** mean);
      trace.forEach(({ prefix, distribution }, j) => {
        assert.equal(prefix.length, 1 + Math.min(j, history));
        near(sum(distribution), 1);
      });
    }
}
assert.deepEqual(w, original);
assert.deepEqual(bill(0, 2, 1)[4].distribution, bill(1, 2, 1)[4].distribution);
near(last(ablazione, 0).delta, 1.5114, 0.00005);
assert.ok(last(ablazione, 3, { unit: 3 }).delta < 0);

// Limite variazionale, ottimo del giudice e inversione del canale.
for (let e = 1; e <= 50; e++) {
  for (const decoder of [1, e, 25, 50]) {
    const { bound, rate, distortion, gap } = last(elbo, e, { decoder });
    near(bound, 1 + gap);
    near(bound, rate + distortion);
    if (e === decoder) near(bound, 1);
  }
}
for (let k = 0; k <= 100; k += 5) {
  const { remaining, js, slope, next } = last(discriminatore, k);
  near(js, 1 - remaining);
  assert.ok(judge(next).js <= js + 1e-12);
  if (k === 0 || k === 100) continue;
  const a = Math.log(k / (100 - k)),
    eps = 1e-5;
  near(slope, (judge(logistic(a + eps)).js - judge(logistic(a - eps)).js) / (2 * eps), 1e-8);
}
for (const prior of [5, 50, 80, 95])
  for (const error of [0, 10, 50]) {
    let p = prior / 100,
      info = h(p);
    for (let s = 1; s <= 20; s++) {
      const zero = last(inversa, s, { prior, error, observation: 0 });
      const one = last(inversa, s, { prior, error, observation: 1 });
      const predicted = ((1 - p) * error) / 100 + p * (1 - error / 100);
      near(one.p, predicted);
      near(one.posterior * predicted + zero.posterior * (1 - predicted), p);
      near(one.original * predicted + zero.original * (1 - predicted), prior / 100);
      assert.ok(one.mutual <= info + 1e-12);
      if (!error) near(one.mutual, h(p));
      if (error === 50) near(one.mutual, 0);
      info = chain(prior / 100, error / 100, s).mutual;
      p = predicted;
    }
  }
for (let b = 2; b <= 8; b++) {
  const { total, saved, net, base, delta } = last(bilancio, b);
  near(base, evaluate(w, test));
  near(net, total[0] - total[1]);
  assert.equal(saved, (32 - b) * w.U.length - 32);
  if (b === 2) near(saved / delta, 58583, 1);
  if (b === 3) assert.ok(delta < 0);
}
console.log(
  'Misure · 98 schede, 7 esperimenti, 21 confronti, costi, gradienti e posteriori verificati.',
);
