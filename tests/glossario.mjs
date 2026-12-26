// Voci, disegni, rinvii e indici della pagina «Glossario e indici», nelle due edizioni.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resourceRevision } from '../scripts/risorse.mjs';
import { rounds as em } from '../scripts/glossario/quaderni.mjs';
import { recalled } from '../scripts/glossario/apprendere.mjs';
import { entries, unused } from '../scripts/glossario/voci.mjs';
import { sections, analytic, names } from '../scripts/glossario/indici.mjs';

const revision = resourceRevision();
const read = (path) => readFileSync('dist/' + path, 'utf8');
const ids = new Set(entries.map((e) => e.id));
assert.equal(ids.size, entries.length);
assert.ok(entries.length >= 130);
assert.deepEqual(unused, []);

// Le trentadue voci della prima edizione conservano il proprio indirizzo.
for (const id of 'prob sorpresa entropia incrociata kl mutua verosimiglianza posteriore vettore jacobiana derivata grad sigmoide backprop varianza mse densita margine overfitting token perplessita softmax attenzione stato quantizzazione policy ritorno rag energia-libera coperta-markov omeostasi inferenza-attiva'.split(
  ' ',
))
  assert.ok(ids.has(id), id);

const digits = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) ?? []).sort();
for (const { id, title, text, caption, drawing, places, near, symbol } of entries) {
  assert.ok(symbol && drawing, id);
  assert.ok(Boolean(caption) !== Boolean(drawing.steps), id + ' · didascalia o passi');
  for (const pair of [title, text, ...(drawing.steps ?? [caption])]) {
    assert.equal(pair.length, 2, id);
    const [it, en] = pair;
    assert.deepEqual(digits(it), digits(en), id + ' · ' + it);
    assert.doesNotMatch(en, /[«»—]/, id);
    assert.doesNotMatch(it, /[“”—]/, id);
    assert.doesNotMatch(it + en, /\s{2}|undefined|(?:^|\s)-\d/, id);
  }
  assert.ok(places.length >= 1 && places.every((p) => sections.has(p)), id);
  assert.ok(near.length >= 2 && near.every((n) => ids.has(n) && n !== id), id);
}
assert.equal(analytic.length, entries.length);
assert.ok(analytic.every(({ places, main }) => main.every((p) => places.includes(p))));
for (const { surname, first, places } of names) assert.ok(first && places.length, surname);

// Le ricostruzioni mostrate nei disegni sono verificate sui calcoli che le producono.
assert.deepEqual(recalled.state, recalled.target);
const rounds = em();
const cost = ({ q, m, v }) =>
  -[1, 2, 3, 6, 9, 10].reduce((sum, x) => {
    const f = (i) => Math.exp(-((x - m[i]) ** 2) / (2 * v[i])) / Math.sqrt(2 * Math.PI * v[i]);
    return sum + Math.log((1 - q) * f(0) + q * f(1));
  }, 0);
for (let k = 1; k < rounds.length; k++)
  assert.ok(cost(rounds[k]) <= cost(rounds[k - 1]) + 1e-12, 'EM ' + k);

const total = entries.reduce((n, { drawing }) => n + (drawing.steps?.length ?? 1), 0);
const editions = ['', 'en/'].map((lang) => {
  const html = read(lang + 'glossario/index.html');
  const files = readdirSync('dist/' + lang + 'glossario').filter((f) => f.endsWith('.svg'));
  assert.equal(files.length, total);
  for (const file of files) {
    const svg = read(lang + 'glossario/' + file);
    assert.match(svg, /^<svg [^>]*viewBox="0 0 480 300"/, file);
    assert.match(svg, /<title>.+<\/title>/, file);
    assert.doesNotMatch(svg, /undefined|NaN|Infinity/, file);
    // Le scritte piane devono cadere nel riquadro. Quelle in prospettiva hanno coordinate proprie.
    for (const [, x, y] of svg.matchAll(/<text(?![^>]*transform) x="(-?[\d.]+)" y="(-?[\d.]+)"/g))
      assert.ok(+x > 4 && +x < 476 && +y > 10 && +y < 298, file + ' · ' + x + ', ' + y);
  }
  for (const { id, drawing } of entries) {
    assert.equal(html.split(`id="${id}"`).length, 2, id);
    const block = html
      .slice(html.indexOf(`<article class="entry" id="${id}"`))
      .split('</article>')[0];
    const first = 'voce-' + id + (drawing.steps ? '-1' : '') + '.svg';
    assert.ok(block.includes(`src="${first}?v=${revision}"`), id);
    assert.match(block, /loading="lazy"/);
    assert.equal(block.split('<li>').length > 1, true);
    if (drawing.steps) assert.ok(block.includes(`data-stages="${drawing.steps.length}"`));
  }
  assert.doesNotMatch(html, /<(?:script|style)>|\sstyle=/);
  return {
    count: (re) => (html.match(re) ?? []).length,
    ids: new Set(
      [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]).filter((s) => !/^[van]-/.test(s)),
    ),
    links: [...html.matchAll(/href="(\.\.\/[a-z]+\/#[a-z0-9-]+)"/g)].map((m) => m[1]).sort(),
  };
});
const [it, en] = editions;
assert.deepEqual(it.ids, en.ids);
assert.deepEqual(it.links, en.links);
for (const lang of ['', 'en/'])
  for (const link of new Set(it.links)) {
    const [, path, id] = link.match(/^\.\.\/([a-z]+)\/#(.+)$/);
    assert.ok(read(lang + path + '/index.html').includes(`id="${id}"`), lang + link);
  }
for (const re of [/class="entry"/g, /class="line"/g, /data-book=/g, /<img /g])
  assert.equal(it.count(re), en.count(re));

// I vecchi indirizzi della sezione in Mathematica conducono alla pagina nuova.
assert.match(read('assets/atlante/studio.js'), /voce-.+glossario/s);
for (const page of ['informazione', 'confini', 'macchina', 'mathematica'])
  assert.match(read(page + '/index.html'), /href="\.\.\/glossario\/"/);
console.log(
  `Glossario · ${entries.length} voci, ${total} disegni per lingua, ${names.length} nomi, ${sections.size} sezioni.`,
);
