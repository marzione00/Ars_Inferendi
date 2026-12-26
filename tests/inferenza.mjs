import assert from 'node:assert/strict';
import {
  relayChannel,
  bench,
  inquiry,
  camera,
  threshold,
  days,
  evidenceSteps,
} from '../assets/inferenza/calcoli.js';
import { compareCalibrations, distance, fisher } from '../assets/inferenza/geometria.js';
import { binaryEntropy, binary, kl } from '../assets/common/informazione.js';

function near(a, b, tolerance = 1e-11) {
  assert.ok(Math.abs(a - b) < tolerance, `${a} ≠ ${b}`);
}

assert.deepEqual(bench(80), { dry: 80, wet: 20, falseHits: 8, hits: 6 });
const benchChannel = relayChannel(0.2);
near(benchChannel.on.posterior, 6 / 14);
near(benchChannel.off.posterior, 14 / 86);
near(benchChannel.on.weight, Math.log2(3));
near(benchChannel.off.weight, Math.log2(7 / 9));
assert.ok(benchChannel.on.remaining > benchChannel.initial);
for (let i = 0; i <= 100; i++) {
  const p = i / 100;
  const { on, off, mutual } = relayChannel(p);
  near(on.evidence + off.evidence, 1);
  near(on.posterior * on.evidence + off.posterior * off.evidence, p);
  near(mutual, on.evidence * on.information + off.evidence * off.information);
  near(mutual, binaryEntropy(on.evidence) - (1 - p) * binaryEntropy(0.1) - p * binaryEntropy(0.3));
}
near(camera(0).posterior, 24 / 31);
near(camera(0.1).posterior, 222 / 348);
near(camera(0.5).posterior, 0.3);
near(camera(1).posterior, 6 / 69);

assert.deepEqual(evidenceSteps, ['count', 'pulse', 'first', 'copy', 'image']);
assert.equal(days, 30);
for (const day of [0, 1.5, 31]) assert.throws(() => inquiry(day, 'count'), RangeError);
assert.throws(() => inquiry(1, 'unknown'), RangeError);
for (let trigger = 1; trigger <= days; trigger++) {
  for (const step of evidenceSteps) {
    // Costruiamo esplicitamente il prodotto sul calendario, senza ridurre
    // le date alle tre classi di equivalenza usate nel capitolo.
    const probabilities = Array.from({ length: days }, (_, i) => {
      const wet = i + 1;
      let p = 1 / 30;
      if (step === 'count') return p;
      if (step !== 'pulse') {
        for (let d = 1; d < trigger; d++) p *= d === wet ? 0.7 : 0.9;
      }
      p *= wet === trigger ? 0.3 : 0.1;
      if (step === 'image') p *= wet === trigger ? 0.74 : 0.18;
      return p;
    });
    const sum = probabilities.reduce((s, x) => s + x, 0);
    const result = inquiry(trigger, step);
    const normalized = probabilities.map((p) => p / sum);
    normalized.forEach((p, i) => {
      near(result.distribution[i], p);
      assert.ok(p > 0 && p <= 0.4, 'Probabilità fuori dalla scala del grafico');
    });
    near(result.sameDay, normalized[trigger - 1]);
    near(
      result.early,
      normalized.slice(0, 12).reduce((s, x) => s + x, 0),
    );
    near(
      result.remaining,
      normalized.reduce((s, x) => s - x * Math.log2(x), 0),
    );
  }
  assert.deepEqual(inquiry(trigger, 'first'), inquiry(trigger, 'copy'));
}
near(inquiry(12, 'pulse').early, 14 / 32);
near(inquiry(12, 'first').early, 104 / 266);
near(inquiry(12, 'first').sameDay, 27 / 266);
near(inquiry(12, 'image').early, 3384 / 6300);
near(inquiry(12, 'image').sameDay, 1998 / 6300);

// Integrazione di Simpson. Anche ai bordi, la densità deve avere area
// unitaria e la sua media deve dare la probabilità della prossima lettura.
for (const [k, n] of [
  [0, 0],
  [2, 3],
  [6, 20],
  [0, 20],
  [8, 12],
  [0, 100],
  [100, 100],
  [53, 100],
]) {
  const { density, prediction, interval } = threshold(k, n - k);
  const steps = 10000;
  let area = 0,
    mean = 0;
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    const weight = i === 0 || i === steps ? 1 : i % 2 ? 4 : 2;
    const mass = (density(p) * weight) / (3 * steps);
    area += mass;
    mean += p * mass;
  }
  near(interval(0, 1), 1);
  near(interval(0.4, 0.4), 0);
  near(interval(0, 0.25) + interval(0.25, 0.75) + interval(0.75, 1), 1);
  near(area, 1, 1e-9);
  near(mean, prediction, 1e-9);
}
near(threshold(2, 1).interval(0.5, 1), 11 / 16);
near(threshold(2, 1).interval(0.25, 0.75), 0.6875);
near(threshold(0, 0).interval(0.35, 0.75), 0.4);
near(threshold(6, 14).prediction, 7 / 22);
near(threshold(0, 8).prediction, 0.1);
console.log(
  'Capitolo 02 · 101 distribuzioni iniziali, 150 letture del fascicolo e 8 tarature verificate.',
);

// Confronto indipendente con la formula chiusa della binomiale e
// con la variazione totale. La distanza rimane riferita a una prova.
function mass(p, n, k) {
  let coefficient = 1;
  for (let i = 1; i <= k; i++) coefficient *= (n + 1 - i) / i;
  return coefficient * p ** k * (1 - p) ** (n - k);
}
for (const n of [1, 25, 100]) {
  for (let i = 1; i < 100; i++) {
    const p = i / 100,
      q = (100 - i) / 100;
    const trial = compareCalibrations(p, q, n);
    const pmf = trial.first;
    pmf.forEach((v, k) => near(v, mass(p, n, k)));
    near(
      pmf.reduce((sum, v) => sum + v, 0),
      1,
    );
    const tv = pmf.reduce((sum, v, k) => sum + Math.abs(v - trial.second[k]), 0) / 2;
    near(trial.error, (1 - tv) / 2);
    near(compareCalibrations(q, p, n).error, trial.error);
    near(compareCalibrations(p, p, n).error, 0.5);
    near(trial.arc, distance(p, q));
    if (i !== 50) near(trial.arc, 2 * Math.acos(Math.sqrt(p * q) + Math.sqrt((1 - p) * (1 - q))));
  }
}
for (const p of [0.01, 0.1, 0.25, 0.5, 0.75, 0.9, 0.99]) {
  const h = 1e-5;
  near(distance(p - h, p + h) / (2 * h), Math.sqrt(fisher(p)), 2e-6);
  near(distance(p, 0.75), distance(1 - p, 0.25));
  const local =
    ((kl(binary(p), binary(p + h)) + kl(binary(p), binary(p - h))) * Math.LN2) / (h * h);
  near(local / fisher(p), 1, 3e-6);
}
near(distance(0.25, 0.5), Math.PI / 6);
near(distance(0.01, 0.06), 0.2945992840177759);
near(distance(0.45, 0.5), 0.10016742116156);
for (const [p, q, wrong] of [
  [0.01, 0.06, 0.06799298946001839],
  [0.45, 0.5, 0.3077640844994378],
]) {
  near(compareCalibrations(p, q, 100).error, wrong);
  near(compareCalibrations(p, q, 1).error, 0.475);
  const mid = compareCalibrations(p, q, 25).error;
  assert.ok(wrong < mid && mid < 0.475);
}
for (const args of [
  [0, 0.5, 1],
  [0.3, 1, 1],
  [0.15, 0.8, 0],
  [0.5, 0.4, 101],
  [0.2, 0.7, 1.5],
]) {
  assert.throws(() => compareCalibrations(...args), RangeError);
}
console.log(
  'Fisher–Rao · 297 coppie di distribuzioni, distanza, errore medio e limite locale della divergenza verificati.',
);
