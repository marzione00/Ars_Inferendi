import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initial, network, trainStep, forward } from '../assets/atlante/rete.js';
import { manuscripts } from '../scripts/atlante/manoscritti.mjs';
import {
  crabs,
  single,
  alternate,
  guess,
  price,
  height,
  printed,
  drift,
  digits,
  kept,
} from '../scripts/figure/ombre.mjs';
import { models, train } from '../assets/atlante/modelli.js';
import { maths } from '../assets/atlante/matematica.js';
import { volumes, machines } from '../assets/atlante/indice.js';
import { chapters } from '../assets/indice.js';
import { glossary } from '../scripts/atlante/glossario.mjs';
import { exercises } from '../scripts/atlante/esercizi.mjs';
import { traces } from '../assets/experiments.js';
import { shelf } from '../assets/atlante/mappa.js';

const near = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' ≠ ' + b);
const read = (file) => readFileSync(file, 'utf8');
const book = (path) => read('dist/' + path + '/index.html');
const ids = (s) => Array.from(s.matchAll(/\bid="([^"]+)"/g), (m) => m[1]);
const experiments = { neuroni: network, ...models, ...maths };
assert.equal(new Set(volumes.flatMap((v) => v.labs)).size, 30);
assert.equal(machines.length, 8);
for (const [id] of machines) assert.ok(traces[id] || experiments[id]);
for (const { path } of chapters) {
  const html = book(path);
  assert.match(html, /class="bridge"/);
  assert.match(html, /mathematica\/#voce-/);
}
for (const { path, labs, title } of volumes) {
  const html = book(path);
  const english = book('en/' + path);
  const eq = (doc) => Array.from(doc.matchAll(/<div class="eq">([^]*?)<\/div>/g), (m) => m[1]);
  const written = manuscripts.has(path);
  // Le formule dei manoscritti seguono la notazione locale e sono confrontate in revisione.mjs.
  if (path !== 'macchina' && !written) assert.deepEqual(eq(html), eq(english));
  const terms = [html, english].map((s) => (s.match(/data-term=/g) ?? []).length);
  assert.equal(terms[0], terms[1]);
  assert.ok(written ? terms[0] >= labs.length : terms[0] === labs.length, path);
  assert.ok(html.includes('<title>' + title + ' · Ars Inferendi</title>'));
  assert.deepEqual(
    [...html.matchAll(/data-lesson="([^"]+)"/g)].map((m) => m[1]),
    labs,
  );
  assert.equal(new Set(ids(html)).size, ids(html).length);
  assert.equal(Object.hasOwn(exercises, path), !written);
  assert.equal(html.split('<div class="quiz"').length - 1, 4);
  if (written) assert.match(html, /class="bridge"/);
  for (const { prompt, answers, correct, hint, why } of exercises[path] ?? []) {
    assert.equal(new Set(answers).size, 3);
    assert.ok(prompt && answers[correct] && hint && why);
  }
  assert.equal(html.split('<button data-ok>').length - 1, 4);
  assert.equal(html.split('class="still"').length - 1, labs.length);
  assert.doesNotMatch(html, /undefined|NaN|Infinity/);
}
for (const [id] of glossary) assert.ok(ids(book('mathematica')).includes('voce-' + id));
for (const [, path, hash] of shelf().matchAll(/href="([a-z]+)\/(?:#([a-z0-9-]+))?"/g)) {
  const html = book(path);
  if (hash) assert.ok(ids(html).includes(hash), path + '#' + hash);
}

// Differenze centrate sulla perdita in bit. La tolleranza copre la cancellazione
// nella sottrazione di valori vicini in doppia precisione.
let derivatives = 0;
for (const y of [0, 1])
  for (const x of [
    [0, 0],
    [1, 1],
    [0.8, 0.4],
    [0, 0.3],
    [0.25, 0.95],
  ]) {
    const { gradient, before, after } = trainStep(x, y, 0.5);
    assert.ok(after.loss < before.loss);
    assert.deepEqual(trainStep(x, y, 0).next, initial);
    for (const [i, d] of gradient.entries()) {
      const eps = 1e-5;
      const L = (shift) =>
        forward(
          x,
          y,
          initial.map((w, j) => (i === j ? w + shift : w)),
        ).loss;
      near(d, (L(eps) - L(-eps)) / (2 * eps), 1e-8);
      derivatives++;
    }
  }
const example = trainStep([0.8, 0.4], 1, 0.5);
near(example.before.loss, 0.731677056246);
near(example.after.loss, 0.621134051805);

const last = (id, input) => experiments[id].run(input).at(-1).measures;
near(last('probabilita', 3)[1], 0.42);
assert.deepEqual(last('vettori', 1), [3, 1]);
near(last('gradiente', 1), -2);
assert.deepEqual(last('ottimizzazione', 2), [5, 2]);
near(last('logaritmi', 8).p, 1 / 256);
near(last('statistica', 6).mean, 0.7);
near(last('svm', 7.5), 1.5);
assert.deepEqual(last('foresta', 8).votes, [1, 1, 0]);
near(models.boosting.run(1)[1].measures.loss, 0.6839485141, 1e-8);
near(last('boosting', 0).loss, 1);
near(last('pca', 45).retained, 4.5);
near(last('pca', -45).retained, 0.5);
near(last('miscela', 5)[0], 0.5);
near(last('miscela', 8)[1], 1 / (1 + Math.exp(-4.5)));
for (let edge = 1; edge <= 5; edge++)
  assert.deepEqual(
    last('cnn', edge).outputs,
    Array.from({ length: 5 }, (_, i) => Number(i === edge - 1)),
  );
near(last('resnet', -1).out, 0);
near(last('autoencoder', 6).error, 4);
near(last('vae', 2).kl, 4 * last('vae', 1).kl);
near(last('gan', 0).loss, 1);
near(last('diffusione', 0).estimate, 2);
near(models.diffusione.run(0.2)[2].measures.estimate, 1.6);
near(models.qlearning.run(0.5)[2].measures.q, 1.875);
near(last('policy', 2).p, 1 / (1 + Math.exp(-1)));
// Il neurone di Oja trova l'asse delle maree. Senza freno la lunghezza cresce.
for (const start of [
  [1, 0],
  [0, 1],
  [-1, 0.2],
]) {
  const [a, b] = train(start, 0.01, true, 4000).at(-1);
  near(Math.abs(a * 2 + b * 2) / Math.hypot(a, b) / Math.SQRT2 / 2, 1, 1e-4);
  near(Math.hypot(a, b), 1, 0.01);
}
near(Math.hypot(...train([1, 0], 0.05, false, 12).at(-1)), 7.997, 1e-3);
near(kept(45), 4.5);
near(2 * digits(2.5) - digits(4.5) - digits(0.5), -0.5 * Math.log2(1 - 0.8 ** 2));
const courses = drift();
const reach = (rows, angle) => rows.findIndex((r) => Math.abs(r[1] - angle) < 5);
assert.ok(Math.abs(reach(courses, 45) - 60) < 8);
assert.ok(Math.abs(reach(courses.slice(600), 26.565) - 50) < 8);
// Mille granchi. Il costo scende a ogni giro e i valori sono quelli stampati nel quaderno.
assert.equal(
  crabs.reduce((a, b) => a + b),
  1000,
);
const spent = (p) => price((x) => height(x, p));
let previous = Infinity;
for (let p = guess, k = 0; k < 200; k++, p = alternate(p, 1)) {
  const now = spent(p);
  assert.ok(now <= previous + 1e-12);
  previous = now;
}
const pair = alternate(guess, 1000);
near(pair.q, 0.433, 5e-4);
near(pair.a, 0.6317, 5e-5);
near(pair.b, 0.6546, 5e-5);
near(spent(pair), 4.2616, 5e-5);
near(spent(printed[0]), 4.2617, 5e-5);
const alone = price(
  (x) => Math.exp(-(((x - single.m) / single.s) ** 2) / 2) / (single.s * Math.sqrt(2 * Math.PI)),
);
near(1000 * (alone - spent(pair)), 38.4, 0.05);
console.log(
  'Atlante · ' +
    derivatives +
    ' derivate, ' +
    Object.keys(experiments).length +
    ' simulazioni, ' +
    glossary.length +
    ' voci e ' +
    4 * volumes.length +
    ' esercizi.',
);
