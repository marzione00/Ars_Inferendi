// Ripete lo spoglio storico senza leggere i capitoli della versione corrente.
// node scripts/spoglio.mjs [cartella dei sette manoscritti originali]
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const revision = '45b62e8922dc036a3f2434cae545b5ecdc624ca6';
const sources = {
  informazione: '907d607ea0483e9ab94be3286a8b5f6952825009',
  inferenza: '2aacdee58ab2a84f19abe2a7ba82d42ad1c09bef',
  compressione: '106cdbd270ab9d8a89b05ff668d698dfe10bf96c',
  comunicazione: '700eaf0a7dbd0318673c744c22d7b1cab6bde1f3',
  apprendimento: '6818500f2b2cbbb8d75318438e2585df3c87bc71',
  strutture: 'd860eba5ee5180870d7865ff2b84747b8dd2e2c6',
  generazione: 'fc10e41cac381af447aaa3f53e0b8a49379cde1f',
};
const dir = process.argv[2];
function words(key, sha) {
  const relative = 'content/chapters/' + key + '/it.html';
  const file = dir
    ? readFileSync(join(dir, key + '.html'))
    : execFileSync('git', ['show', revision + ':' + relative]);
  const hash = createHash('sha1')
    .update('blob ' + file.length + '\0')
    .update(file)
    .digest('hex');
  assert.equal(hash, sha, relative + ' · versione diversa');
  const html = file.toString('utf8');
  const start = html.indexOf('<section id="lettura"');
  const end = html.indexOf('</article>', start);
  assert.ok(start >= 0 && end > start);
  // Il ritaglio originale conserva le tre formule con aria-label e il testo
  // delle istruzioni. Anche la distinzione fra lettere latine e greche conta.
  return html
    .slice(start, end)
    .replace(
      /\{\{.*?\}\}|<div class="eq">.*?<\/div>|<table\b.*?<\/table>|<nav\b.*?<\/nav>|<[^>]*>/gs,
      ' ',
    )
    .replace(/&(?:lt|gt);/g, ' ')
    .toLowerCase()
    .match(/[a-zàèéìòù]+/g);
}
function tally(tokens) {
  const result = new Map();
  for (const word of tokens) result.set(word, (result.get(word) ?? 0) + 1);
  return result;
}
const books = Object.entries(sources).map(([key, sha]) => words(key, sha));
const all = books.flat();
const counts = tally(all);
const frequencies = Array.from(counts.values()).sort((a, b) => b - a);
const distribution = [1, 2, 3, 4].map((n) => frequencies.filter((x) => x === n).length);
assert.deepEqual([all.length, counts.size, ...distribution], [33900, 4435, 2132, 703, 352, 226]);
const first = books.slice(0, 6).flat();
const known = tally(first);
const forecast = Array.from(known.values()).filter((v) => v === 1).length / first.length;
const observed = books[6].filter((w) => !known.has(w)).length / books[6].length;
const pct = (v) => (100 * v).toFixed(2);
assert.deepEqual([pct(forecast), pct(observed)], ['6.77', '8.50']);
const drawing = readFileSync(new URL('./figure/dispacci.mjs', import.meta.url), 'utf8');
const pairs = [
  ...drawing
    .split('const ranks = [')[1]
    .split('];')[0]
    .matchAll(/\[(\d+), (\d+)\]/g),
];
assert.equal(pairs.length, 27);
for (const [, i, n] of pairs) assert.equal(frequencies[Number(i) - 1], Number(n));
console.log(
  'Spoglio ·',
  all.length,
  'parole,',
  counts.size,
  'voci,',
  distribution[0],
  'singole,',
  pairs.length,
  'ranghi.',
);
console.log(
  'Nell’ordine dei capitoli · previsione',
  pct(forecast) + '%, osservazione',
  pct(observed) + '%.',
);
