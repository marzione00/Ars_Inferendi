// I capitoli 7–9 vengono ricalcolati per altra via. Le catene si confrontano con l'elenco di tutte
// le storie, i filtri con il condizionamento diretto di una campana in molte dimensioni.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nile, sunspots } from '../assets/common/annali.js';
import * as S from '../assets/percorso/serie.js';
import * as C from '../assets/percorso/catena.js';
import * as K from '../assets/percorso/rotta.js';
import { between } from '../scripts/figure/cisterna.mjs';
import { sequel, wetDays } from '../scripts/figure/tenda.mjs';
import { crossing, filled, gains, stubborn } from '../scripts/figure/navetta.mjs';

const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' ≠ ' + b);
const log = Math.log2,
  root = Math.sqrt,
  sum = (a) => a.reduce((x, y) => x + y, 0),
  range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
// Ogni numero del racconto compare nelle due edizioni con il proprio separatore.
const texts = {};
for (const path of ['serie', 'catena', 'rotta'])
  texts[path] = ['it', 'en'].map((l) =>
    (
      readFileSync(`content/chapters/${path}/${l}.html`, 'utf8') +
      readFileSync(`content/theory/${path}/${l}.md`, 'utf8')
        .replaceAll('{,}', ',')
        .replace(/-(?=\d)/g, '−')
    ).replace(/<[^>]+>/g, ''),
  );
function told(path, value, digits, tail = '') {
  const s = value
    .toFixed(digits)
    .replace('-', '−')
    .replace(/^(\d)(\d{3})$/, '$1,$2');
  assert.ok(
    texts[path][0].includes(s.replace(/[.,]/, (c) => (c === '.' ? ',' : '.')) + tail),
    path + ' it ' + s + tail,
  );
  assert.ok(texts[path][1].includes(s + tail), path + ' en ' + s + tail);
}

// Cisterna. Varianza e correlazioni dalla somma esplicita degli scarti passati.
const memory = range(400, (k) => S.share ** k),
  power = sum(memory.map((v) => v * v));
near(power, S.spread(S.share), 1e-12);
near(power, 1.5625, 1e-12);
for (const k of [1, 2, 3])
  near(sum(memory.slice(k).map((v, i) => v * memory[i])) / power, S.share ** k, 1e-12);
near(S.worth(S.share), log(1.25), 1e-12);
[0.322, 0.1, 0.034].forEach((v, i) => near(S.worth(S.share, i + 1), v, 5e-4));
near(S.late(0.5), 0.4);
near(S.late(2), 0.4);
assert.deepEqual(S.undo(0.5, 3), [0.5, -0.25, 0.125]);
const [prompt, slow, stuck] = [0.2, 0.6, 1].map(S.strategies);
for (const v of [prompt[0], prompt[1], slow[0], slow[1], stuck[0]]) told('serie', v, 3);
// La varianza di un livello bloccato attorno alla propria media, sommando le covarianze min(i, j).
const n = S.century;
let shared = 0;
for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) shared += Math.min(i, j);
near((n + 1) / 2 - shared / (n * n), (n * n - 1) / (6 * n), 1e-9);

// Coppie estranee.
const seventh = S.strangers(7);
told('serie', seventh.apparent, 2);
told('serie', seventh.real, 2);
const census = S.census();
near(census.levels, 0.4, 0.01);
assert.equal(census.steps, 0);
for (let i = 1; i <= 12; i++) {
  const { levels, steps, real } = S.strangers(i);
  assert.ok(levels.every((l) => l.length === 100) && steps.every((l) => l.length === 99));
  assert.ok(Math.abs(real) < 0.2);
}

// Macchie solari. I residui sono ortogonali alle misure usate, come vogliono i minimi quadrati.
assert.equal(S.past.length, 176);
assert.equal(S.future.length, 84);
const yule = S.fit(S.past, 2);
S.orders.forEach(({ errors, mean }, p) => {
  const y = S.past.map((v) => v - mean);
  for (let j = 1; j <= p; j++) near(sum(errors.map((e, t) => e * y[5 + t - j])), 0, 1e-5);
});
near(yule.weights[0], 1.336, 5e-4);
near(yule.weights[1], -0.65, 5e-4);
near(S.period(yule.weights), 10.57, 5e-3);
near(root(-yule.weights[1]), 0.806, 5e-4);
near(S.period([1.34254, -0.65504]), 10.6, 5e-3);
assert.equal(
  S.orders.findIndex((o) => o.total === Math.min(...S.orders.map((x) => x.total))),
  2,
);
told('serie', S.orders[2].total, 0, ' bit');
told('serie', S.orders[2].error, 1);
for (const p of [1, 2, 3, 4]) told('serie', S.orders[p].trial, 1);
assert.equal(sunspots.length, 309);

// Serbatoio del Nilo, con il confronto fra cinquemila ordini casuali.
assert.equal(nile.length, 100);
const { size, exponent } = S.storage(nile),
  flat = S.storage(S.levelled);
told('serie', size, 0);
told('serie', exponent, 2);
told('serie', flat.size, 0);
told('serie', flat.exponent, 2);
assert.ok(size / S.mean(nile) > 5);
const { uniform } = S.chance(1951);
const mixed = range(5000, () => {
  const a = [...nile];
  for (let i = 99; i; i--) {
    const j = Math.floor(uniform() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return S.storage(a).size;
});
assert.ok(S.mean(mixed) > 1900 && S.mean(mixed) < 1970);
S.echoes(nile, 3).forEach((v) => told('serie', v, 2));
S.echoes(S.levelled, 3).forEach((v) => told('serie', v, 2));
assert.deepEqual(
  S.levels.map((l) => Math.round(S.mean(l))),
  [1098, 850],
);
const halves = range(97, (k) => k + 2).map(
  (k) => k * S.variance(nile.slice(0, k)) + (100 - k) * S.variance(nile.slice(k)),
);
assert.equal(halves.indexOf(Math.min(...halves)) + 2, S.leap);

// Differenza frazionaria. I pesi di d e di −d si annullano, le correlazioni parziali sono d/(k − d).
for (const d of [0.05, 0.2, 0.4, 0.45]) {
  const a = S.fractional(d, 60),
    b = S.fractional(-d, 60);
  for (let k = 1; k < 60; k++) near(sum(a.slice(0, k + 1).map((v, i) => v * b[k - i])), 0, 1e-12);
  let w = [],
    left = 1;
  for (let k = 1; k < 40; k++) {
    const last = (S.echo(d, k) - sum(w.map((v, j) => v * S.echo(d, k - 1 - j)))) / left;
    near(last, d / (k - d), 1e-9);
    w = [...w.map((v, j) => v - last * w[w.length - 1 - j]), last];
    left *= 1 - last * last;
  }
}
assert.deepEqual(S.fractional(1, 4), [1, -1, 0, 0]);
for (const v of [S.echo(0.4, 1), S.echo(0.4, 100)]) told('serie', v, 3);
told('serie', S.effective(0.4), 1);
near(root(100 / S.effective(0.4)), 6.1, 0.05);

// Previsione e prova. Il giorno fra due giorni si ricava dalla campana a tre dimensioni.
const cov = range(3, (i) => range(3, (j) => power * S.share ** Math.abs(i - j)));
const link = S.solve(
  [
    [cov[0][0], cov[0][2]],
    [cov[2][0], cov[2][2]],
  ],
  [cov[1][0], cov[1][2]],
);
near(link[0], S.share / (1 + S.share ** 2));
near(cov[1][1] - link[0] * cov[1][0] - link[1] * cov[1][2], between);
told('serie', root(between), 3);
near(-0.5 * log(between), 0.222, 5e-4);
for (const h of [1, 2, 3]) {
  near(S.ahead(S.share, h).error ** 2, sum(range(h, (i) => S.share ** (2 * i))));
  near(S.ahead(1, h).error ** 2, h);
}
near(S.ahead(S.share, 40).error, 1.25, 1e-9);

// Catena nascosta. Tutte le 1024 storie, una per una.
for (const tape of C.tapes) {
  const l = C.read(tape),
    p = C.pass(l),
    best = C.path(l);
  let total = 0,
    top = 0,
    winner = null;
  const wet = Array(10).fill(0),
    after = Array(10).fill(0),
    tally = Array(11).fill(0);
  for (let code = 0; code < 1024; code++) {
    const s = range(10, (t) => (code >> t) & 1);
    const chance = s.reduce((q, x, t) => q * (t ? C.change[s[t - 1]][x] : C.start[x]) * l[t][x], 1);
    total += chance;
    s.forEach((x, t) => (wet[t] += x * chance));
    tally[sum(s)] += chance;
    if (chance > top) [top, winner] = [chance, s];
  }
  near(-log(total), p.bits);
  near(-log(top), best.cost);
  assert.deepEqual(winner, best.states);
  wet.forEach((v, t) => near(v / total, p.smoothed[t][1]));
  // Il filtro del giorno t coincide con il lisciamento del nastro interrotto a quel giorno.
  range(10, (t) => (after[t] = C.pass(l.slice(0, t + 1)).smoothed.at(-1)[1]));
  after.forEach((v, t) => near(v, p.filtered[t][1]));
  if (tape === C.tapes[0]) wetDays().forEach((v, k) => near(v, tally[k] / total));
}
near(C.start[1] * C.change[1][0], C.start[0] * C.change[0][1]);
const main = C.pass(C.read(C.tapes[0]));
told('catena', main.bits, 3);
told('catena', C.alone(C.tapes[0]), 3);
near(main.filtered[3][1], 0.31, 5e-3);
told('catena', 100 * main.smoothed[3][1], 1, '%');
told('catena', log(main.back[3][1] / main.back[3][0]), 3, ' bit');
near(2 ** (main.bits - C.path(C.read(C.tapes[0])).cost), 0.056, 5e-4);
near(sum(wetDays().map((v, k) => v * k)), 5.2, 0.05);
near(sum(main.smoothed.map((p) => p[1])), sum(wetDays().map((v, k) => v * k)));
const odd = C.read(C.tapes[3]),
  daily = C.pass(odd).smoothed.map((p) => (p[1] > 0.5 ? 1 : 0));
assert.equal(daily.join(''), C.tapes[3]);
told('catena', C.weigh(daily, odd), 1, ' bit');
near(2 ** (C.weigh(daily, odd) - C.path(odd).cost), 729, 1);
[0.15, 0.18, 0.2, 0.21].forEach((v, k) => near(sequel('1', k), v, 1e-9));
near(sum(range(400, (d) => (d + 1) * C.lasting(0.7, d + 1))), 1 / 0.3, 1e-9);
let rain = [0.761, 0.253];
rain = rain.map((p) => range(5, () => (p = p * 0.7 + (1 - p) * 0.1)));
near(rain[0][0], 0.557, 6e-4);
near(rain[0][1], 0.434, 6e-4);
near(rain[0][4], 0.29, 6e-4);
near(rain[1][0], 0.252, 6e-4);

// Regolazione sul Nilo. Il costo non sale mai e il punto d'arrivo non si muove più.
for (let k = 1; k <= 40; k++) assert.ok(C.study(k).bits <= C.study(k - 1).bits + 1e-9);
const done = C.study(60);
near(C.study(61).bits, done.bits, 1e-9);
told('catena', done.bits, 1, ' bit');
assert.deepEqual(done.levels.map(Math.round), [1097, 851]);
near(done.smoothed[27][0], 0.83, 5e-3);
near(done.smoothed[28][0], 0.04, 5e-3);
[0.509, 0.111, 0.025].forEach((v, i) => near(done.filtered[28 + i][0], v, 1e-3));
assert.ok(done.moves[1][0] < 1e-9);
near(done.bits + 5 * K.line, 925.4, 0.05);

// Campane in molte dimensioni. Media e varianza dello stato, note alcune letture.
function condition(prior, cross, own, seen, values) {
  const w = S.solve(own, cross);
  return {
    value: seen + sum(w.map((v, i) => v * values[i])),
    uncertainty: prior - sum(w.map((v, i) => v * cross[i])),
  };
}
const { value, uncertainty, gain } = K.fuse(100, 4, 103, 1);
near(value, 102.4);
near(uncertainty, 0.8);
for (let k = 0; k <= 1; k += 0.01) assert.ok((1 - k) ** 2 * 4 + k * k >= uncertainty - 1e-12);
near(gain, 0.8);
// Il livello del Nilo per quattordici anni, partendo da una prima lettura presa come certa.
const years = 14,
  [q, r] = [K.nileDrift, K.nileError];
const few = K.track(nile.slice(0, years), q, r),
  again = K.reread(few, q);
const level = (i, j) => r + q * Math.min(i, j);
for (let t = 1; t < years; t++) {
  const direct = (last) =>
    condition(
      level(t, t),
      range(last, (i) => level(t, i + 1)),
      range(last, (i) => range(last, (j) => level(i + 1, j + 1) + (i === j ? r : 0))),
      nile[0],
      range(last, (i) => nile[i + 1] - nile[0]),
    );
  const [now, later] = [direct(t), direct(years - 1)];
  near(now.value, few[t].value, 1e-6);
  near(now.uncertainty, few[t].uncertainty, 1e-5);
  near(later.value, again[t].value, 1e-6);
  near(later.uncertainty, again[t].uncertainty, 1e-5);
}
const settled = K.settled(1);
near(settled.gain, (root(5) - 1) / 2);
near(settled.prior, (1 + root(5)) / 2);
for (const begin of [100, 1, 0]) near(gains(begin, 30).at(-1), settled.gain, 1e-9);
K.drifts.forEach((d, i) => near(K.settled(d).gain, [0.1, 0.25, 0.5, settled.gain, 0.75][i]));

// La navetta. Le letture sono una campana unica, che dipende dalla partenza e dalle accelerazioni.
for (const missing of [0, 4, 8]) {
  const readings = K.heard(missing),
    steps = K.pilot(readings);
  const push = K.push ** 2;
  // Contributi alla distanza e alla velocità di partenza, velocità iniziale e spinte.
  const reach = (t) => [1, t + 1, ...range(20, (k) => (k <= t ? t - k + 0.5 : 0))],
    pace = (t) => [0, 1, ...range(20, (k) => (k <= t ? 1 : 0))],
    size = [1, 4, ...Array(20).fill(push)],
    dot = (a, b) => sum(a.map((v, i) => v * b[i] * size[i]));
  for (const t of [3, 11, 12, 19]) {
    const seen = range(t + 1, (i) => i).filter((i) => Number.isFinite(readings[i]));
    const own = seen.map((i) =>
        seen.map((j) => dot(reach(i), reach(j)) + (i === j ? K.fault ** 2 : 0)),
      ),
      values = seen.map((i) => readings[i] - 10 * (i + 1));
    for (const [shape, base, a, b] of [
      [reach(t), 10 * (t + 1), 'place', 'doubt'],
      [pace(t), 10, 'speed', 'speedDoubt'],
    ]) {
      const direct = condition(
        dot(shape, shape),
        seen.map((i) => dot(shape, reach(i))),
        own,
        base,
        values,
      );
      near(direct.value, steps[t][a], 1e-7);
      near(root(direct.uncertainty), steps[t][b], 1e-7);
    }
  }
}
const flight = K.pilot(K.heard(4));
told('rotta', flight[7].doubt, 1);
told('rotta', flight[7].speedDoubt, 2);
told('rotta', flight[11].doubt, 1, ' km');
told('rotta', -flight[12].surprise, 1, ' km');
told('rotta', flight[12].gain[0], 2);
near(flight[12].gain[0] * flight[12].surprise, -4.7, 0.05);
near(flight[12].gain[1] * flight[12].surprise, -0.66, 5e-3);

// Il Nilo secondo il filtro. Le due varianze sono un massimo della verosimiglianza.
const cost = (drift, error) =>
  sum(
    K.track(nile, drift, error)
      .slice(1)
      .map((s) => s.cost),
  );
const river = K.track(nile, q, r),
  back = K.reread(river, q);
for (const k of [0.9, 1.1]) assert.ok(cost(q * k, r) > cost(q, r) && cost(q, r * k) > cost(q, r));
told('rotta', K.settled(q, r).gain, 3);
[28, 31].forEach((i) => told('rotta', river[i].value, 0));
near(back[27].value, 1000, 0.5);
near(root(crossing[39].uncertainty), 183, 0.5);
near(root(crossing[19].uncertainty), 63, 0.7);
near(root(filled[29].uncertainty), 100, 2);
assert.equal(K.gaps.filter((v) => !Number.isFinite(v)).length, 40);
near(stubborn[49].gain, 1 / 50);
told('rotta', stubborn[49].value, 0);
near(stubborn[99].value, S.mean(nile), 1e-9);
near(root(stubborn[99].uncertainty), 12, 0.5);
near(S.mean(stubborn.slice(28).map((s) => s.surprise)), -119, 0.5);

// I cinque conti. La ricorsione coincide con la densità congiunta delle prime dieci portate.
const rows = K.bill();
for (const name of ['catena', 'livello', 'memoria']) told('rotta', rows[name].total, 1);
near(rows.costante.total, 941.2, 0.05);
near(rows.valvola.total, 923.5, 0.05);
const first = nile.slice(0, 10),
  bond = (k) => S.echo(K.long.order, k),
  total = K.long.error ** 2 * K.swell(K.long.order);
let joint = 0;
for (let t = 1; t < 10; t++) {
  const c = condition(
    total,
    range(t, (i) => total * bond(t - i)),
    range(t, (i) => range(t, (j) => total * bond(Math.abs(i - j)))),
    K.long.level,
    first.slice(0, t).map((v) => v - K.long.level),
  );
  joint += K.toll(first[t] - c.value, c.uncertainty);
}
near(K.recount(first, K.long.level, total, bond), joint, 1e-9);
near(done.chances.length, 100);
// La memoria lunga e il gradino, con la descrizione, nel settimo capitolo.
const whole = rows.memoria.data + K.toll(nile[0] - K.long.level, total),
  spread = S.variance(S.levelled);
told('serie', whole, 1, ' bit');
near(whole + 3 * K.line, 928.9, 0.05);
const step = 50 * log(2 * Math.PI * Math.E * spread);
told('serie', step, 1);
near(step + 3 * K.line + log(99), 919.5, 0.05);

// Particelle. Il conto esatto è rifatto sommando su una griglia due volte più fitta.
const coarse = K.exact(),
  fine = K.exact(K.echoes, 0.05);
coarse.forEach((g, t) => near(g.east, fine[t].east, 3e-3));
[0.5, 0.52, 0.84, 0.97].forEach((v, t) => near(coarse[t].east, v, 5e-3));
near(sum(coarse[0].p.filter((_, i) => Math.abs(coarse[0].at[i]) < 1)), 0.04, 5e-4);
near(coarse[0].mean, 0, 1e-9);
K.swarm(5000).forEach((c, t) => near(c.east, coarse[t].east, 0.02));
near(0.5 * log(9), 1.585, 5e-4);
near(0.5 * log(17), 2.044, 5e-4);
console.log(
  'Capitoli 7–9 · 4096 storie elencate, filtri confrontati con il condizionamento diretto, cinque letture del Nilo, 5000 ordini casuali e 10.000 coppie estranee.',
);
