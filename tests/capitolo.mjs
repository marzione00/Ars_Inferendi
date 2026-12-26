import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { entropy } from '../assets/experiments.js';
import {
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
const page = new URL('../dist/informazione/index.html', import.meta.url);
const html = readFileSync(page, 'utf8');
const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (m) => m[1]);
assert.equal(new Set(ids).size, ids.length);
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert.ok(ids.includes(url.slice(1)), url);
  else if (!url.startsWith('https:')) assert.ok(existsSync(new URL(url, page)), url);
}
assert.equal((html.match(/data-ok/g) || []).length, 4);
console.log(
  'Capitolo 01 · 8 percorsi, 101 probabilità, 10.000 estrazioni, due codifiche e 99 addestramenti verificati.',
);
