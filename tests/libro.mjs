import { symmetry } from '../scripts/figure/ritroso.mjs';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { notebooks } from '../assets/atlante/indice.js';
import { lessons } from '../assets/lessons.js';
import { pages } from '../assets/pages.js';
import { demos, error3, loss, cost } from '../assets/prove.js';

const routes = new Set([
  'inizio',
  'libro',
  'laboratori',
  'percorso',
  ...Object.keys(lessons),
  ...Object.keys(pages),
]);
const matches = (html, re) => Array.from(html.matchAll(re), (m) => m[1]);
const known = new Map();
function anchors({ pathname }) {
  const file = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
  if (!known.has(file))
    known.set(file, new Set(matches(readFileSync(file, 'utf8'), /\bid="([^"]+)"/g)));
  return known.get(file);
}
const near = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' ≠ ' + b);
assert.equal(chapters.length, 18);
assert.deepEqual(chapters.flatMap((c) => c.labs).sort(), Object.keys(lessons).sort());
assert.deepEqual(
  chapters
    .filter((c, i) => i && !c.question)
    .map((c) => c.path)
    .sort(),
  Object.keys(demos).sort(),
);
let quizzes = 0,
  states = 0;

for (const [i, { path, title, labs, question }] of chapters.entries()) {
  const page = new URL('../dist/' + path + '/index.html', import.meta.url);
  const html = readFileSync(page, 'utf8');
  assert.ok(html.includes('<title>' + title + ' · Ars Inferendi</title>'), path);
  const ids = matches(html, /\bid="([^"]+)"/g);
  assert.equal(new Set(ids).size, ids.length, path);
  for (const link of matches(html, /(?:href|src)="([^"]+)"/g)) {
    if (link.startsWith('#')) assert.ok(ids.includes(link.slice(1)), path + link);
    else if (link.startsWith('../#')) assert.ok(routes.has(link.slice(4)), link);
    else if (!link.startsWith('https:')) {
      const target = new URL(link, page);
      assert.ok(existsSync(target), link);
      // Il rinvio a un enunciato o a una sezione di un'altra pagina deve trovare il proprio posto.
      if (target.hash) assert.ok(anchors(target).has(target.hash.slice(1)), path + ' · ' + link);
    }
  }
  for (const adjacent of [chapters[i - 1], chapters[i + 1]].filter(Boolean)) {
    assert.ok(html.includes('href="../' + adjacent.path + '/"'), adjacent.path);
  }
  // La teoria dei capitoli è sempre in vista. I livelli di lettura riguardano soltanto i quaderni.
  assert.doesNotMatch(html, /data-depth=|id="depth"/, path);
  assert.ok(html.includes('href="../#libro"'));
  assert.ok(html.includes('creativecommons.org/licenses/by-nc-sa/4.0/'));
  const exercises = html.split('<div class="quiz"').slice(1);
  assert.equal(exercises.length, 4, path);
  for (const exercise of exercises) {
    assert.equal((exercise.match(/<button data-ok/g) || []).length, 1);
    assert.ok(exercise.includes('Soluzione ragionata'));
    if (i > 0) assert.match(exercise, /^ data-hint="[^"]+"/);
    quizzes++;
  }
  if (i === 0) continue; // Il capitolo 01 ha una suite dedicata.
  assert.deepEqual(matches(html, /data-lesson="([^"]+)"/g), labs);
  assert.deepEqual(matches(html, /data-demo="([^"]+)"/g), question ? [] : [path]);
  for (const lab of labs) assert.ok(html.includes('href="../#' + lab + '"'));
  if (question) {
    assert.equal(labs.length, i < 9 ? 4 : 6);
    continue;
  }
  const d = demos[path];
  const n = d.choices?.length ?? 1 + Math.round((d.max - d.min) / d.step);
  for (let mode = 0; mode < (d.modes?.length ?? 1); mode++) {
    for (let j = 0; j < n; j++) {
      const v = d.choices ? j : Number((d.min + j * d.step).toFixed(6));
      const { calc, body, diagram } = d.show(v, mode);
      assert.ok(calc && body && diagram.includes('<text'), path);
      assert.doesNotMatch(calc + body + diagram, /NaN|undefined|Infinity/);
      states++;
    }
  }
}

// L'indice laterale riporta i titoli delle sezioni, i passaggi quelli dei capitoli.
for (const lang of ['', 'en/']) {
  for (const { path } of [...chapters, ...notebooks]) {
    const html = readFileSync('dist/' + lang + path + '/index.html', 'utf8');
    const plain = (s) => s.replace(/<[^>]+>/g, '').trim();
    const heads = new Map(
      [...html.matchAll(/<section[^>]*id="([a-z-]+)"[^>]*>\s*<h2[^>]*>([^]*?)<\/h2>/g)].map((m) => [
        m[1],
        plain(m[2]),
      ]),
    );
    const contents = html.match(/<details class="index"[^]*?<\/nav>/)[0];
    for (const [, id, label] of contents.matchAll(/href="#([a-z-]+)">([^<]+)</g))
      if (!['verifica', 'letture'].includes(id) && heads.has(id))
        assert.equal(label, heads.get(id), lang + path + '#' + id);
    const title = plain(html.match(/<title>([^<]+) · Ars Inferendi</)[1]);
    for (const other of [...chapters, ...notebooks]) {
      if (other.path === path) continue;
      const target = readFileSync('dist/' + lang + other.path + '/index.html', 'utf8');
      for (const [, label] of target.matchAll(
        new RegExp('href="\\.\\./' + path + '/">\\d\\d · ([^<]+)<', 'g'),
      ))
        assert.equal(label, title, lang + other.path);
    }
  }
}

assert.match(demos.inferenza.show(2).calc, /8 \/ 14 ≈ 57,14%/);
assert.match(demos.inferenza.show(3).calc, /72 \/ 86/);
assert.match(demos.compressione.show(4).calc, /0,083333/);
near(error3(0.1), 0.028);
for (let i = 0; i <= 100; i++) {
  const p = i / 100;
  near(error3(p), 3 * p * p * (1 - p) + p ** 3);
  assert.equal(demos.comunicazione.show(i, 1).calc, 'Una copia ' + i + '% · Voto ' + i + '%');
}
near(loss(1), 8);
near(loss(3), 0);
assert.match(demos.strutture.show(7).calc, /primo fascio 2 · Sul secondo 0/);
const e = 1e-5;
const gradients = [
  (cost(1 + e, -1) - cost(1 - e, -1)) / (2 * e),
  (cost(1, -1 + e) - cost(1, -1 - e)) / (2 * e),
];
near(gradients[0], 0.164416, 1e-6);
near(gradients[1], -0.662913, 1e-6);
for (const [i, g] of gradients.entries()) {
  const values = demos.generazione.show(0.01, i).calc.match(/−?\d+,\d+/g);
  assert.equal(values.length, 2);
  for (const v of values) near(Number(v.replace(',', '.').replace('−', '-')), g, 2e-6);
}
assert.equal(symmetry(2).sweep, 1359);
console.log(
  'Libro · ' +
    chapters.length +
    ' capitoli, ' +
    quizzes +
    ' esercizi, ' +
    states +
    ' configurazioni e due gradienti verificati.',
);
