// Il capitolo 15 viene ricalcolato da un modello esplicito, senza usare le formule del laboratorio.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { belief, confidence, dates, day, limit, wasted } from '../assets/percorso/curiosita.js';

const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' ≠ ' + b);
const log = Math.log2;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const H = (p) => -sum(p.filter((x) => x > 0).map((x) => x * log(x)));

// La guardiana. F è calcolata dalla congiunta e confrontata con sorpresa e distanza.
for (let v = 0; v <= 100; v += 5) {
  const q = v / 100,
    joint = [0.5 * 0.75, 0.5 * 0.25];
  const F = sum([q, 1 - q].map((x, i) => (x ? x * (log(x) - log(joint[i])) : 0)));
  near(F, belief(q).total);
  assert.ok(F >= 1 - 1e-12);
}
near(belief(0.5).distance, 0.208, 5e-4);
near(belief(0.5).total, 1.208, 5e-4);
near(belief(1).total, 1.415, 5e-4);
near(belief(0.75).total, 1);
near(belief(0).total, 3);
near(-log(7 / 8), 0.193, 5e-4);
near(3 + log(7 / 8), 2.807, 5e-4);

// Tutti gli stati della giornata, il molo del nastro e la data della pioggia. Ogni prima tappa è
// seguita dalla migliore seconda, scelta dopo l'osservazione.
const places = ['levante', 'ponente', 'registro', 'almanacco', 'dado'];
function outcomes(place, [quay, date]) {
  if (place === 'registro') return [['r' + quay, 1, 0]];
  if (place === 'almanacco') return [['a' + date, 1, 0]];
  if (place === 'dado') return Array.from({ length: 6 }, (_, i) => ['d' + i, 1 / 6, 0]);
  const good = (place === 'levante') === (quay === 0);
  return [[place + good, 1, good ? 1 : -1]];
}
function predict(place, beliefs) {
  const seen = new Map();
  let ambiguity = 0;
  for (const [state, p] of beliefs) {
    const list = outcomes(place, state);
    ambiguity += p * H(list.map((o) => o[1]));
    for (const [name, chance, sign] of list) {
      const entry = seen.get(name) ?? { p: 0, sign, after: [] };
      entry.p += p * chance;
      entry.after.push([state, p * chance]);
      seen.set(name, entry);
    }
  }
  const list = [...seen.values()];
  for (const o of list) o.after = o.after.map(([s, p]) => [s, p / o.p]);
  return {
    list,
    information: H(list.map((o) => o.p)) - ambiguity,
    preference: sum(list.map((o) => o.p * o.sign)),
  };
}
function explore(first, b, page, weight) {
  const beliefs = [b, 1 - b]
    .flatMap((p, quay) => Array.from({ length: 30 }, (_, d) => [[quay, d], p / 30]))
    .filter(([, p]) => p > 0);
  const now = predict(first, beliefs);
  let information = now.information,
    preference = page * now.preference;
  const depot = first === 'levante' || first === 'ponente';
  for (const { p, after } of now.list) {
    // Il deposito trattiene chi vi entra. Dagli altri luoghi si riparte verso uno dei depositi.
    const next = (depot ? [first] : places.slice(0, 2)).map((place) => predict(place, after));
    const value = (x) => weight * x.information + page * x.preference;
    const best = next.reduce((x, y) => (value(y) > value(x) + 1e-12 ? y : x));
    information += p * best.information;
    preference += p * page * best.preference;
  }
  return { information, preference };
}
for (const b of [0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 1])
  for (const page of [1, 3, 5])
    for (const first of places)
      for (const weight of [0, 1]) {
        const exact = explore(first, b, page, weight),
          plan = day(first, b, page);
        near(exact.information, plan.information);
        near(exact.preference, plan.preference);
      }

// La soglia è la stessa con e senza curiosità.
for (let v = 50; v <= 100; v++) {
  const b = v / 100;
  for (const key of ['total', 'preference']) {
    const gap = day('levante', b)[key] - day('registro', b)[key];
    if (v === 75) near(gap, 0);
    else assert.equal(gap > 0, v > 75);
  }
}
assert.equal(day('registro').total, 4);
assert.equal(day('levante').total, 1);
near(day('levante', 0.9).total, 5.269, 5e-4);
near(day('registro', 0.9).total, 3.469, 5e-4);
near(day('registro', 0.9).information, 0.469, 5e-4);
near(day('levante', 0.9).preference, 4.8);
near(day('levante', 0.8).preference, 3.6);
near(day('levante', 0.7).preference, 2.4);

// L'almanacco attira la curiosa finché una pagina vale meno di log₂ 30, mai l'altra.
near(dates, 4.907, 5e-4);
near(day('almanacco').total, 5.907, 5e-4);
near(H(Array(6).fill(1 / 6)), 2.585, 5e-4);
for (let u = 1; u <= 7; u += 0.5) {
  assert.equal(day('almanacco', 0.5, u).total > day('registro', 0.5, u).total, u < dates);
  assert.ok(day('almanacco', 0.5, u).preference < day('registro', 0.5, u).preference);
}

// I piani dell'articolo del 2016, fissati alla partenza. Matrici e preferenze della figura 3.
function fixed(plan, p = 0.98) {
  const likelihood = {
    cue: [
      [0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 0, 1],
    ],
    right: [
      [p, 1 - p, 0, 0, 0, 0],
      [1 - p, p, 0, 0, 0, 0],
    ],
  };
  const utility = [3, -3, 3, -3, 0, 0];
  return sum(
    plan.map((place) => {
      const [a, b] = likelihood[place],
        o = a.map((x, i) => (x + b[i]) / 2);
      return H(o) - (H(a) + H(b)) / 2 + sum(o.map((x, i) => x * utility[i])) / Math.LN2;
    }),
  );
}
near(fixed(['cue', 'right']) - fixed(['right', 'right']), 0.141, 5e-4);

// Il conto delle mattine.
assert.equal(confidence(16), limit);
assert.ok(confidence(17) > limit);
for (let n = 0; n <= 100; n++) assert.equal(wasted(n), Math.max(0, Math.ceil((n - 16) / 3)));
assert.deepEqual([0, 8, 16, 24, 32, 40, 48, 64].map(wasted), [0, 0, 0, 3, 6, 8, 11, 16]);
assert.equal(wasted(46), 10);
assert.equal(confidence(46, 10), 54 / 72);
near(-log(1 - confidence(16)), 2);
near(-log(1 - confidence(32)), 2.585, 5e-4);

// Il copista. Due tappe in casa superano il registro quando ciascuna vale più di due bit.
for (const home of [1.9, 2.1, 3]) assert.equal(2 * home > day('registro').total, home > 2);

// Il registro alla porta lascia due tappe buone.
for (const [b, gain] of [
  [0.5, 3],
  [0.9, 1.2],
  [1, 0],
])
  near(6 - Math.max(day('levante', b).preference, day('registro', b).preference), gain);

// I numeri stampati compaiono nelle due edizioni.
for (const [dir, comma] of [
  ['', ','],
  ['en/', '.'],
]) {
  const html = readFileSync('dist/' + dir + 'curiosita/index.html', 'utf8');
  for (const n of ['1.208', '1.415', '2.807', '0.193', '4.907', '5.907', '2.585', '0.141', '0.469'])
    assert.ok(html.includes(n.replace('.', comma)), n);
}
console.log(
  'Capitolo 15 · 21 credenze, 210 giornate ricalcolate stato per stato, soglia, conteggi e piani del 2016 verificati.',
);
