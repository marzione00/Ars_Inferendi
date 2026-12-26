import { archiveCode, archiveDay, readArchive } from '../informazione/archivio.js';
import { tokenReading } from '../informazione/esempi.js';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { entropy } from '../assets/experiments.js';
import {
  magnetReading,
  centralBand,
  portChannel,
  rate,
  surprise,
  parts,
  lookup,
  draws,
  diary,
  month,
  logit,
  model,
} from '../informazione/calcoli.js';

function near(a, b, tolerance = 1e-10) {
  assert.ok(Math.abs(a - b) < tolerance, a + ' ≠ ' + b);
}
assert.equal(surprise(0), Infinity);
near(surprise(0.01), 6.64385619, 1e-8);
near(entropy(0.01), 0.0807931359);
near(entropy(0.25), 0.8112781245);
near(surprise(0.25 * 0.125), surprise(0.25) + surprise(0.125));
const samples = draws(9, 10000);
assert.deepEqual(draws(9, 20), samples.slice(0, 20));
assert.notDeepEqual(draws(110, 20), samples.slice(0, 20));
assert.ok(samples.every((x) => x >= 0 && x < 1));
for (let i = 0; i <= 100; i++) {
  const p = i / 100;
  const pair = parts(p);
  near(pair[0].contribution + pair[1].contribution, entropy(p));
  near(entropy(p), entropy(1 - p));
  assert.ok(entropy(p) >= 0 && entropy(p) <= 1);
  const { sums, rain, h } = diary(samples, p);
  for (const n of [1, 10, 110, 10000]) {
    const count = samples.slice(0, n).filter((x) => x < p).length;
    assert.equal(rain[n], count);
    const total =
      (count ? count * surprise(p) : 0) + (count < n ? (n - count) * surprise(1 - p) : 0);
    near(sums[n], total, 1e-7);
    if (i === 0 || i === 50 || i === 100) near(sums[n] / n, h);
  }
}
assert.deepEqual(diary([0, 0.25, 0.5, 0.75], 0.25).rain, [0, 1, 1, 1, 1]);
for (let secret = 1; secret <= 8; secret++) {
  const path = lookup(secret);
  assert.deepEqual(
    path.map(({ lo, hi }) => hi - lo + 1),
    [8, 4, 2, 1],
  );
  assert.ok(path.every(({ lo, hi }) => lo <= secret && secret <= hi));
  assert.equal(parseInt(path.at(-1).code, 2) + 1, secret);
}
for (const wet of [false, true]) {
  const { code, raw } = month(wet);
  assert.equal(raw.length, 30);
  assert.equal(code.length, wet ? 31 : 1);
  assert.equal(code === '0' ? '0'.repeat(30) : code.slice(1), raw);
  assert.equal(raw[11], wet ? '1' : '0');
}
near(0.99 ** 30 + (1 - 0.99 ** 30) * 31, 8.809, 0.001);
near(model(logit(0.5)).extra, 1 - entropy(rate));
for (let q = 1; q <= 99; q++) {
  let w = logit(q / 100);
  near(model(w).q, q / 100);
  const d = 1e-5;
  near(model(w).grad, (model(w + d).loss - model(w - d).loss) / (2 * d), 1e-8);
  for (let i = 0; i < 80; i++) {
    const current = model(w);
    const next = model(current.next);
    assert.ok(next.loss <= current.loss + 1e-12);
    assert.ok(next.loss >= entropy(rate) - 1e-12);
    w = current.next;
  }
  near(model(w).q, rate, 1e-8);
}
// Il conteggio delle fotografie verifica anche la regola di raggruppamento.
const photos = new Set();
let readingEntropy = 0,
  conditional = 0;
for (const [k, count] of [1, 4, 6, 4, 1].entries()) {
  const { states, probability, information, remaining } = magnetReading(k);
  assert.equal(states.length, count);
  near(probability, count / 16);
  for (const state of states) {
    assert.match(state, /^[01]{4}$/);
    assert.equal(
      Array.from(state, Number).reduce((a, b) => a + b),
      k,
    );
    photos.add(state);
  }
  near(information + remaining, 4);
  near(2 ** remaining, count);
  readingEntropy += probability * information;
  conditional += probability * remaining;
}
assert.equal(photos.size, 16);
near(readingEntropy, 2.0306390622295662);
near(readingEntropy + conditional, 4);
near(centralBand(4), 6 / 16);
near(centralBand(20), (2 * 125970 + 2 * 167960 + 184756) / 2 ** 20);
near(centralBand(100), 0.9647997997822955);

// Verifica indipendente dell’informazione mutua mediante la legge congiunta.
for (let i = 0; i <= 100; i++) {
  const e = i / 100;
  const { shared, residual, posterior } = portChannel(e);
  const joint = [(1 - e) / 2, e / 2, e / 2, (1 - e) / 2];
  const information = joint.reduce((s, p) => (p ? s + p * Math.log2(p / 0.25) : s), 0);
  near(shared, information);
  near(residual + shared, 1);
  near(posterior, joint[3] / (joint[1] + joint[3]));
  near(shared, portChannel(1 - e).shared);
}
near(portChannel(0.5).shared, 0);
near(portChannel(1).shared, 1);
near(portChannel(0.1).shared, 0.5310044064107188);
near(entropy(0.108) - entropy(0.1), 0.0248581301102394);
near(12 / 300 - 12 / 400, 0.01);
near(1 / (1 + Math.exp(Math.log(3))), 0.25);
near(model(0, 0.25).next, -0.36067376022224085);
near(tokenReading('il cane del vicino', 'abbaia').cost, 0.042798443, 1e-6);
near(tokenReading('i cani del vicino', 'abbaia').cost, 8.98122619, 1e-6);
assert.equal(tokenReading('il cane dei vicini del vicino', 'abbaia').top, '.');

// Il datario numera da zero e scarta le due parole che non sono date.
assert.equal(archiveCode(archiveDay), '01011');
assert.equal(month(true).raw.indexOf('1') + 1, archiveDay);
assert.throws(() => archiveCode(31), RangeError);
assert.throws(() => readArchive(1, 6), RangeError);
for (let day = 1; day <= 30; day++) {
  for (let n = 0; n <= 5; n++) {
    const { digits, candidates, allowed, uncertainty } = readArchive(day, n);
    const width = 2 ** (5 - n),
      start = Math.floor((day - 1) / width) * width;
    const expected = Array.from({ length: Math.min(width, 30 - start) }, (_, i) => start + i + 1);
    assert.deepEqual(candidates, expected);
    assert.equal(digits.slice(n), '·'.repeat(5 - n));
    assert.equal(allowed, expected.filter((d) => d <= 12).length);
    near(uncertainty, Math.log2(expected.length));
  }
}
assert.equal(readArchive(archiveDay, 2).allowed, 4);
assert.deepEqual(readArchive(archiveDay, 3), {
  digits: '010··',
  candidates: [9, 10, 11, 12],
  allowed: 4,
  uncertainty: 2,
});
const page = new URL('../dist/informazione/index.html', import.meta.url);
const html = readFileSync(page, 'utf8');
const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (m) => m[1]);
assert.equal(new Set(ids).size, ids.length);
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert.ok(ids.includes(url.slice(1)), url);
  else if (!url.startsWith('https:')) assert.ok(existsSync(new URL(url, page)), url);
}
assert.equal((html.match(/data-ok/g) || []).length, 4);
for (const id of [
  'lettura',
  'mneme',
  'bit',
  'sorpresa',
  'entropia',
  'microstati',
  'equilibrio',
  'laboratorio',
  'compressione',
  'canale',
  'modelli',
  'macchina',
  'parole',
  'nastro',
  'verifica',
  'letture',
]) {
  assert.ok(ids.includes(id) && html.includes('href="#' + id + '"'), id);
}
assert.equal((html.match(/class="quiz" data-hint=/g) || []).length, 4);
console.log(
  'Capitolo 01 · 180 letture del datario, 16 microstati, 101 canali, 8 percorsi, 101 probabilità, 10.000 estrazioni, due codifiche e 99 addestramenti verificati.',
);
