// Ogni numero stampato nei quaderni riscritti è ricavato di nuovo dalle stesse funzioni.
import assert from 'node:assert/strict';
import { models, voyages } from '../assets/atlante/modelli.js';
import { acquired, evolve } from '../assets/atlante/popolazione.js';
import { shelf } from '../assets/atlante/mappa.js';
import { notebooks } from '../assets/atlante/indice.js';
import * as fences from '../scripts/figure/margini.mjs';
import * as gazes from '../scripts/figure/pupille.mjs';
import * as forgers from '../scripts/figure/falsari.mjs';
import * as landings from '../scripts/figure/approdi.mjs';
import * as reels from '../scripts/figure/nastri.mjs';

const near = (a, b, tol = 5e-4) => assert.ok(Math.abs(a - b) <= tol, a + ' ≠ ' + b);
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const last = (id, input) => models[id].run(input).at(-1).measures;

// La mappa nomina ogni laboratorio di ogni quaderno.
assert.doesNotMatch(shelf(), /undefined/);
for (const { path, labs } of notebooks)
  for (const id of labs) assert.ok(shelf().includes(path + '/#' + id), id);

// Confini.
near(fences.slip(6.5), 0.309);
near(fences.slip(7.5), 0.067);
// La striscia tocca tre schede e nessuna vi si trova dentro.
const { u, c, half } = fences.strip;
const gaps = fences.pairs.flatMap((group, k) =>
  group.map(([x, y]) => (k ? 1 : -1) * (u[0] * x + u[1] * y - c)),
);
assert.ok(gaps.every((d) => d > half - 1e-12));
assert.equal(gaps.filter((d) => d < half + 1e-9).length, 3);
// Il costo con C = 1 è minimo per w = 2/3 e soglia 7,5, con C = 0,1 per w = 0,4.
const soft = (w, b, C) =>
  (w * w) / 2 +
  C *
    fences.notches.reduce(
      (s, x, i) => s + fences.hinge((2 * fences.first[i] - 1) * w * (x - b)),
      0,
    );
near(soft(2 / 3, 7.5, 1), 26 / 9, 1e-12);
for (let w = 0.05; w < 2; w += 0.05)
  for (let b = 4; b <= 11; b += 0.25) {
    assert.ok(soft(w, b, 1) >= soft(2 / 3, 7.5, 1) - 1e-12);
    assert.ok(soft(w, b, 0.1) >= soft(0.4, 7.5, 0.1) - 1e-12);
  }
assert.deepEqual(
  fences.sacks.map((s) => fences.thresholds(s)),
  [[5, 6], [6], [8]],
);
for (const sack of fences.sacks)
  assert.equal(
    sack.reduce((a, b) => a + b),
    8,
  );
near(fences.lottery[6], 0.404);
near(fences.lottery[8], 0.404);
for (const [x, p] of [
  [6, 0.079],
  [7, 0.483],
  [8, 0.517],
  [9, 0.921],
])
  near(fences.share(x), p);
near(-2 * Math.log2(fences.share(7) * fences.share(8)), 4.003);
near((7 / 8) ** 8, 0.344);
near((6 / 8) ** 8, 0.1);
const [bags, random2] = fences.woods();
near(bags.errors.at(-1), 0.279);
near(random2.errors.at(-1), 0.255);
near(bags.agreement, 0.661);
near(random2.agreement, 0.611);
assert.ok(bags.errors[0] > 1 / 3 && random2.errors[0] > bags.errors[0]);
const { log: weights } = fences.reweigh(3);
near(weights[1][4], 1 / 2);
near(weights[1][0], 1 / 14);
near(weights[2][3], 1 / 2);
const repairs = fences.mend(60);
near(repairs[15].train, 0.339);
near(repairs[15].test, repairs[15].train, 1e-12);
assert.ok(repairs.slice(1, 16).every((o) => o.cut !== 7) && repairs[16].cut === 7);
assert.deepEqual(
  [repairs[15].errors, repairs[16].errors],
  [
    [1, 1],
    [0, 2],
  ],
);
near(repairs[60].train, 0.177);
near(repairs[60].test, 0.505);
assert.ok(repairs.every((o) => o.errors[0] + o.errors[1] === 2 || o === repairs[0]));
near(models.boosting.run(1)[3].measures.loss, 0.39);

// Visione.
near(gazes.answer(0), 1);
assert.ok(gazes.answer(45) < 0.02 && gazes.answer(90) < 0.02);
const count = (a) => a.flat().reduce((x, y) => x + y, 0);
assert.deepEqual([gazes.ship, gazes.across, gazes.down].map(count), [57, 16, 28]);
assert.equal(gazes.ship.flat().length, 144);
const tuned = gazes.tune(60);
near(tuned[20][0], -0.81, 5e-3);
near(tuned[20][1], 0.85, 5e-3);
near(tuned[60][0], -0.995);
near(tuned[60][1], 0.996);
const [plain, short] = gazes.towers();
near(plain[1], 0.018);
near(plain[4], 0.12);
near(short[4], 0.0002, 5e-5);
assert.ok(short.every((v, i) => !i || v < short[i - 1]));
near(gazes.climb(false)[20], 0.5, 5e-3);
near(gazes.climb(false)[40], 0.065);
near(gazes.climb(true)[40], 1.21, 5e-3);
near(gazes.spectrum[1], 0.388);
near(gazes.spectrum[2], 0.234);
near(gazes.spectrum[8], 0.054);

// Sintesi.
assert.equal(forgers.failures(forgers.four, 4), 0);
assert.equal(forgers.failures(forgers.eight, 8), 0);
assert.equal(forgers.eight.length, 19);
assert.equal(forgers.slack[0], 15);
near((1 - 15 / 256) ** 10, 0.547);
near((1 - 15 / 256) ** 50, 0.049);
near(forgers.judge(2, forgers.spread), 0.71, 5e-3);
near(forgers.judge(5, forgers.spread), 0.033);
near(forgers.fee(5), 4.2, 5e-3);
near(forgers.fee(2), 1.58, 5e-3);
near(forgers.fee(5, 3.1), 2.12, 5e-3);
near(forgers.distance(5, 3.1), 0.185);
near(forgers.distance(2, 1), 0.309);
near(Math.hypot(...forgers.chase(true, 125).at(-1)), 1.86, 5e-3);
for (const v of [0.05, 0.09, 0.11, 0.2])
  assert.ok(
    forgers.rate(v) + forgers.rebuild(v) >
      forgers.rate(forgers.blur) + forgers.rebuild(forgers.blur),
  );
near(forgers.rate(0.1), 2.47, 5e-3);
near(0.5 * Math.log2(10), 1.661);
const ends = forgers.descend(20000).map((p) => 5 + 3 * p.at(-1));
for (const [side, centre] of [
  [ends.filter((x) => x < 5), 2.05],
  [ends.filter((x) => x > 5), 7.95],
]) {
  near(side.length / 20000, 0.5, 5e-3);
  near(mean(side), centre, 5e-3);
  near(Math.sqrt(mean(side.map((x) => (x - mean(side)) ** 2))), 0.93, 1e-2);
}
near(last('gan', -1).loss, 1.895);

// Azioni.
assert.deepEqual(landings.drawers(), { 1: 34, 3: 183, 5: 108, 7: 12, 9: 1 });
near(landings.tally(0, 20)[2], 0.66, 5e-3);
near(landings.tally(0, 20)[0], 0.07, 5e-3);
near(landings.tally(380, 400)[2], 0.34, 5e-3);
assert.ok(landings.tally(380, 400)[0] > 0.32);
assert.equal(landings.seasons().filter((s) => s.empty).length, 47);
near(voyages(40)[40][0], 0.9 ** 4);
assert.ok(voyages(5)[4][0] === 0 && voyages(5)[5][0] > 0);
const rules = landings.choices();
[0.71, 0.9, 0.75].forEach((v, i) => near(mean(rules[i].best.slice(-20)), v, 6e-3));
near(rules[0].gained, 0.541);
near(rules[3].gained, 0.573);
near(landings.largest(10), 1.54, 5e-3);
const third = landings.climbs(0, 4000, { seed: 7 }).filter((p) => p.at(-1) < 0.5).length / 4000;
near(third, 0.31, 1e-2);
assert.ok(landings.climbs(10.5, 200).every((p) => p.at(-1) > 0.8));
near(landings.foresee(0)[15], 1);
near(landings.foresee(300)[5], 1);
near(landings.foresee(300)[15], 0);
near(landings.foresee(300, false)[15], -1);

// Selezione. La simulazione deve ritrovare le stime di MacKay prima di essere mostrata.
const herd = reels.crossed();
assert.equal(herd.find((o) => o.mean === 1000).t, 77);
near((herd.at(-1).bits - herd[0].bits) / (herd.at(-1).mean - herd[0].mean), 2, 0.01);
near(herd.at(-1).entropy, 0);
reels.sizes.forEach((G, i) => {
  assert.equal(reels.finish(G), [23, 48, 77, 123][i]);
  near(reels.finish(G) / ((Math.PI / 2 / Math.sqrt(2 / (Math.PI + 2))) * Math.sqrt(G)), 1, 0.13);
});
for (const f of reels.loads) near(reels.settled(f), reels.balance(f), 0.012);
near(
  mean(
    reels
      .copied(6)
      .slice(-20)
      .map((o) => o.mean),
  ),
  720,
  5,
);
near(reels.copied(0.25).find((o) => o.mean > 999.5).t, 1400, 30);
near(acquired(600, 1000), 263, 0.1);
near(1000 * reels.unlikely(0.6), 29, 0.1);
near(reels.pace(6.25, 0.1), 1.25);
near(reels.pace(1 / 0.64, 0.2), 0.625);
near(reels.pace(1 / 1.44, 0.3), 0.417);
near(reels.broods.cross.sd, 10.95, 5e-3);
assert.equal(
  Array.from({ length: 10 }, (_, i) => Math.round(16 * reels.caught(i + 1)[0])).reduce(
    (a, b) => a + b,
  ),
  1,
);
assert.equal(reels.idle(16).find((o) => o.entropy === 0).t, 48);
assert.equal(last('popolazione', 0).mean, 43);
near(last('popolazione', 0).bits, 27.3, 0.05);
near(last('popolazione', 1).mean, 61, 0.5);
assert.equal(last('incrocio', 0).mean, 43);
assert.equal(last('incrocio', 1).mean, 64);
near(models.incrocio.run(1)[0].measures.entropy, 63.1, 0.05);
// Senza merito la popolazione si accorda e il merito resta vicino al caso.
const idle = evolve({ size: 16, length: 1024, merit: false, generations: 200, every: 200 });
near(idle.at(-1).entropy, 0);
near(idle.at(-1).mean / 1024, 0.5, 0.05);
console.log('Quaderni · numeri di confini, visione, sintesi, azioni e selezione verificati.');
