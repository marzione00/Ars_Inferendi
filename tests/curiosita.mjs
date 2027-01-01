// Il capitolo 18 viene ricalcolato da un modello esplicito, senza usare le formule del laboratorio.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { diary } from '../scripts/figure/messaggera.mjs';
import {
  belief,
  carried,
  confidence,
  dates,
  day,
  limit,
  room,
  stoves,
  wasted,
  weeks,
} from '../assets/percorso/curiosita.js';

const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' ≠ ' + b);
const log = Math.log2;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const H = (p) => -sum(p.filter((x) => x > 0).map((x) => x * log(x)));

// La tavola finale deve seguire anche gli spostamenti di capitolo.
for (const prefix of ['', 'en/']) {
  const ring = readFileSync('dist/' + prefix + 'curiosita/fig-impieghi.svg', 'utf8');
  const order = ['informazione', 'compressione', 'apprendimento', 'gpt', 'curiosita'];
  const numbers = order.map((path) => {
    const index = chapters.findIndex((entry) => entry.path === path);
    assert.ok(index >= 0);
    return String(index + 1).padStart(2, '0');
  });
  assert.deepEqual(
    [...ring.matchAll(/>(\d{2})<\/text>/g)].map((m) => m[1]),
    numbers,
  );
}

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

// La coperta. Le informazioni si ricavano dalla distribuzione congiunta di aria, lettura, quaderno
// e stufa, che si accende quando il quaderno dice «umido».
function mutual(joint, a, b, given = []) {
  const mass = (keys) => {
    const m = new Map();
    for (const [state, p] of joint) {
      const k = keys.map((i) => state[i]).join();
      m.set(k, (m.get(k) ?? 0) + p);
    }
    return H([...m.values()]);
  };
  return mass([a, ...given]) + mass([b, ...given]) - mass([a, b, ...given]) - mass(given);
}
for (let v = 0; v <= 50; v += 5) {
  const e = v / 100,
    joint = [];
  for (const x of [0, 1])
    for (const s of [0, 1])
      for (const m of [0, 1])
        joint.push([[x, s, m, m], 0.5 * (x === s ? 1 - e : e) * (s === m ? 0.9 : 0.1)]);
  near(mutual(joint, 0, 1), carried(e));
  near(mutual(joint, 0, 2), carried(e, 0.1));
  near(mutual(joint, 0, 2, [1, 3]), 0);
  near(mutual(joint, 0, 2, [1]), 0);
  assert.ok(carried(e, 0.1) <= carried(e) + 1e-12);
}
near(carried(0.1), 0.531, 5e-4);
near(carried(0.1, 0.1), 0.32, 5e-4);
near(carried(0.1, 0.1, 0.1), 0.198, 5e-4);
near(carried(...Array(10).fill(0.1)), 0.008, 5e-4);

// La stanza. A regime le frequenze coincidono con quelle raggiunte notte dopo notte.
const means = stoves.map((dries, i) => {
  const { damp, variety, distance, mean } = room(dries);
  near(damp, [1 / 2, 1 / 5, 1 / 8][i]);
  near(weeks(dries, 400).at(-1), damp);
  near(mean, damp * 3 - (1 - damp) * log(7 / 8));
  near(mean, variety + distance);
  return mean;
});
near(means[0], 1.596, 5e-4);
near(means[1], 0.754, 5e-4);
near(means[2], 0.544, 5e-4);
near(room(1).distance, 0);
near(7 * (means[0] - means[2]), 7.369, 5e-4);
const idle = diary(stoves[0]),
  ready = diary(1);
assert.deepEqual(
  [idle, ready].map((days) => days.filter(Boolean).length),
  [28, 7],
);
assert.ok(ready.every((x, i) => !x || !ready[i + 1]));
near(diary(1 / 7, 200000).filter(Boolean).length / 200000, 1 / 2, 0.01);
near(diary(1, 200000).filter(Boolean).length / 200000, 1 / 8, 0.005);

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
  for (const n of [
    '1.208',
    '1.415',
    '2.807',
    '0.193',
    '4.907',
    '5.907',
    '2.585',
    '0.141',
    '0.469',
    '0.531',
    '0.320',
    '1.596',
    '0.544',
  ])
    assert.ok(html.includes(n.replace('.', comma)), n);
}
console.log(
  'Capitolo 18 · 21 credenze, 11 coperte, tre regimi della stanza, 210 giornate ricalcolate stato per stato, soglia, conteggi e piani del 2016 verificati.',
);
