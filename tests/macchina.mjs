import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  examples,
  cross,
  logit,
  machine,
  draws,
  diary,
  observation,
  contest,
  surprise,
} from '../informazione/calcoli.js';
import { inspection } from '../informazione/macchina.js';
import { instruments } from '../informazione/strumenti.js';
import { tokenReading } from '../informazione/esempi.js';
import { run, vocab, tokens } from '../assets/percorso/decoder.js';
import { w } from '../assets/percorso/modello.js';

const near = (x, y, tol = 1e-10) => assert.ok(Math.abs(x - y) < tol, x + ' ≠ ' + y);
const html = readFileSync(new URL('../dist/informazione/index.html', import.meta.url), 'utf8');
assert.match(html, /<input id="power"[^>]+step="any"/);
assert.ok(surprise(0.01) > 6 && surprise(0.01) < 7);
near(2 ** -surprise(0.01) * 128, 1.28);
for (const [id, s] of Object.entries(examples)) {
  assert.ok(html.includes('value="' + id + '"'));
  assert.ok(s.n > 0 && s.rain <= s.n);
}
for (const id of [
  'sample',
  'anomaly',
  'take-diary',
  'fit-undo',
  'fit-step',
  'guess',
  'cycle',
  'go-next',
  'instruments',
  'phrase',
  'verb',
]) {
  assert.ok(html.includes('id="' + id + '"'), id);
}
for (let n = 1; n <= 100; n++) {
  const [a, b] = contest(n);
  near(a, n);
  near(b, -Math.log2(0.01 * 0.99 ** (n - 1)));
  assert.equal(a < b, n < 7);
}
near(contest(100)[1], 8.079313589591117);
near(cross(0, 0), 0);
near(cross(1, 1), 0);
assert.equal(cross(0.3, 1), Infinity);
assert.equal(cross(0.3, 0), Infinity);

const samples = draws(9, 10000);
const trial = diary(samples, 0.25);
assert.equal(observation(trial, 0.25, 0), null);
assert.equal(observation(trial, 0.25, 110).rain, 35);
let count = 0;
for (let i = 0; i <= 100; i++) {
  const p = i / 100,
    d = diary(samples, p);
  for (const n of [1, 9, 110, 10000]) {
    const input = observation(d, p, n);
    assert.equal(input.wet, d.news[n - 1].wet);
    for (const q of [0.01, 0.23, 0.5, 0.75, 0.99]) {
      const weight = logit(q);
      const s = machine(input, weight);
      near(s.q, q);
      near(s.cost, -Math.log2(s.wet ? q : 1 - q));
      near(s.loss, -(d.rain[n] * Math.log2(q) + (n - d.rain[n]) * Math.log2(1 - q)) / n);
      near(s.expected, s.h + s.gap);
      const other = machine({ ...input, p: 1 - p }, weight);
      near(other.grad, s.grad);
      near(other.proposed, s.proposed);
      const delta = 1e-5;
      near(
        s.grad,
        (machine(input, weight + delta).loss - machine(input, weight - delta).loss) / (2 * delta),
        1e-8,
      );
      const next = machine(input, s.next);
      near(next.q, s.proposed);
      near(next.loss, s.estimated);
      near(next.expected, s.future);
      assert.ok(next.loss <= s.loss + 1e-12);
      count++;
    }
  }
}

const counter = machine(examples.insolito, logit(0.01));
near(counter.gap, 0);
const firstCorrection = machine(examples.insolito, counter.next);
assert.match(instruments(firstCorrection)[4].value, /0,0001 bit/);
assert.ok(counter.future > counter.expected && counter.estimated < counter.loss);
const climate = machine(examples.rocca, logit(0.01));
near(climate.expected, climate.h);
near(climate.grad, 0);
const third = machine(examples.quattro, 0);
near(third.proposed, 0.4107964773809883);
const sun = machine({ ...examples.rocca, wet: false }, logit(0.01));
near(sun.loss, climate.loss);
near(sun.cost, -Math.log2(0.99));
for (const entry of [
  ...Object.values(examples),
  observation(diary(samples, 0), 0, 10000),
  observation(diary(samples, 1), 1, 10000),
]) {
  let s = machine(entry, logit(0.99));
  for (let i = 0; i <= 200; i++) {
    if (i === 0 || i === 200) {
      const drawings = instruments(s),
        steps = inspection(s, i === 200);
      assert.equal(drawings.length, 6);
      assert.equal(steps.length, 6);
      assert.doesNotMatch(JSON.stringify({ drawings, steps }), /NaN|undefined|Infinity/);
    }
    const next = machine(entry, s.next);
    assert.ok(next.loss <= s.loss + 1e-12);
    s = next;
  }
}
const contexts = ['il cane del vicino', 'i cani del vicino', 'il cane dei vicini del vicino'];
for (const context of contexts)
  for (const word of ['abbaia', 'abbaiano']) {
    const reference = run(w, tokens(context)).next;
    const reading = tokenReading(context, word);
    near(
      reading.parts.reduce((a, b) => a + b),
      1,
    );
    near(reading.cost, -Math.log2(reference[vocab.indexOf(word)]));
    assert.equal(reading.top, vocab[reference.indexOf(Math.max(...reference))]);
  }
assert.equal(tokenReading(contexts[2], 'abbaia').top, '.');
assert.ok(tokenReading(contexts[1], 'abbaia').cost > tokenReading(contexts[0], 'abbaia').cost);
console.log(
  'Macchina · ' +
    count +
    ' configurazioni, 6 strumenti, confronto su 100 giorni e 6 prove sul decoder.',
);
