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
import { binaryEntropy } from '../assets/common/informazione.js';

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
