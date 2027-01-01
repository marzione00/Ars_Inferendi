// Il conteggio distingue una lezione dalla sua presenza in più punti del libro.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { volumes } from '../assets/atlante/indice.js';
import { routes } from '../assets/misure/percorsi.js';
import { studies } from './confronti.mjs';

const pages = [...chapters, ...volumes];
const pagesById = new Map(pages.map((item) => [item.path, item]));
const covered = new Set();
const base = 'https://marzione00.github.io/Ars_Inferendi/';
const read = (path) => readFileSync(path, 'utf8');
const bookLabs = chapters.flatMap((page) => page.labs);
const extensionLabs = volumes.filter((v) => v.path !== 'macchina').flatMap((v) => v.labs);
const reused = volumes
  .find((v) => v.path === 'macchina')
  .labs.filter((id) => bookLabs.includes(id) || extensionLabs.includes(id));
const total = pages.reduce((n, page) => n + page.labs.length, 0) - reused.length;

const sections = [
  ['Scelta e incertezza', ['informazione']],
  ['Sorgenti e codici', ['compressione']],
  ['Rumore e comunicazione', ['comunicazione']],
  ['Inferenza e fisica statistica', ['inferenza']],
  ['Apprendimento dai dati', ['apprendimento', 'strutture', 'confini', 'proiezioni', 'selezione']],
  ['Misure nel tempo', ['serie', 'catena', 'rotta']],
  ['Reti e modelli generativi', ['generazione', 'strati', 'visione', 'sintesi']],
  ['Linguaggio e memoria', ['testo', 'memoria', 'transformer', 'gpt']],
  ['Scala, decisioni e assistenti', ['scala', 'azioni', 'assistente', 'curiosita']],
  ['Strumenti trasversali', ['macchina', 'mathematica']],
];
const glossary = read('dist/glossario/index.html'),
  entries = glossary.split('class="entry"').length - 1,
  drawings = readdirSync('dist/glossario').filter((name) => name.endsWith('.svg')).length;
let quizzes = 0,
  chapterQuizzes = 0,
  figures = 0,
  presets = 0;
const table = [];
for (const [i, [name, ids]] of sections.entries()) {
  table.push(
    '### ' + (i < 9 ? i + 1 + ' · ' : '') + name,
    '',
    '| Pagina | Laboratori nel registro | Figure interne | Approfondimenti in bit |',
    '| --- | --- | --- | --- |',
  );
  for (const path of ids) {
    assert.ok(!covered.has(path), path);
    covered.add(path);
    const item = pagesById.get(path);
    const url = path + '/';
    const html = read('dist/' + url + 'index.html');
    const art = [...html.matchAll(/src="fig-([a-z-]+)\.svg\?v=[0-9a-f]{16}"/g)].map((m) => m[1]);
    const deep = routes.filter(([id]) => id === path).map(([, id]) => id);
    const count = (html.match(/class="quiz"/g) ?? []).length;
    quizzes += count;
    if (chapters.includes(item)) chapterQuizzes += count;
    figures += art.length;
    presets += (html.match(/data-preset/g) ?? []).length;
    const link = '[' + item.title + '](' + base + url + ') · [EN](' + base + 'en/' + url + ')';
    table.push(
      '| ' +
        [link, item.labs.join(', '), art.join(', '), deep.join(', ') || '—'].join(' | ') +
        ' |',
    );
  }
  table.push('');
}
assert.deepEqual(covered, new Set(pagesById.keys()));
const output = [
  '# Inventario di Ars Inferendi',
  '',
  'Generato da `npm run inventory`. Le nove parti tematiche seguono il [progetto del libro](CURRICULUM.md). Gli otto accessi rapidi seguono invece la numerazione del sito. Il capitolo 18, Agire per sapere, si raggiunge dall’indice e dalla fine del 17.',
  '',
  '## Consistenza di una edizione',
  '',
  `Le due lingue hanno ciascuna una pagina iniziale, ${chapters.length} capitoli e ${volumes.length} percorsi complementari. Dei ${quizzes} esercizi, ${chapterQuizzes} si trovano nei capitoli e ${quizzes - chapterQuizzes} nei percorsi complementari. Le copertine sono ${pages.length} e le figure interne ${figures}. Ogni edizione offre ${bookLabs.length} laboratori del libro e ${total - bookLabs.length} complementari, per un totale di ${total} con altrettante schede In bit. I ${routes.length} approfondimenti propongono ${presets} casi riproducibili. Il glossario conta ${entries} voci e ${drawings} disegni.`,
  '',
  'La macchina ripropone ' +
    reused.join(', ') +
    '. Il conteggio li include una volta sola. L’identificatore `vettori` indica due lezioni autonome, sugli embedding in `strati` e sulle matrici in `mathematica`. Per i rimandi si usa la coppia pagina e identificatore.',
  '',
  'I confronti statici derivati dalle simulazioni riguardano ' +
    Object.keys(studies).join(', ') +
    '. I fotogrammi, il simbolo del sito e i disegni incorporati nei laboratori restano fuori dal conteggio delle figure interne.',
  '',
  ...table,
  '## Sorgenti',
  '',
  'Capitoli e quaderni provengono dai manoscritti in `content`, il glossario da `scripts/glossario`. Intestazioni, preferenze, licenza e navigazione delle pagine di lettura provengono dal modello condiviso. Un’unica compilazione produce le due edizioni, i confronti e le figure. Le due home hanno un proprio HTML. La mappa dei moduli è in [ARCHITECTURE.md](ARCHITECTURE.md).',
  '',
].join('\n');
if (process.argv.includes('--check')) {
  assert.ok(read('INVENTORY.md') === output, 'Aggiornare INVENTORY.md con npm run inventory');
  // Il README ripete alcuni di questi conteggi nelle due lingue.
  const readme = read('README.md');
  for (const count of [
    chapters.length + ' capitoli',
    bookLabs.length + ' laboratori',
    entries + ' termini',
    entries + ' terms',
    'Le ' + total + ' schede',
    'Each of the ' + total,
    pages.length + ' copertine e le ' + figures + ' figure interne',
  ])
    assert.ok(readme.includes(count), 'Aggiornare README.md · ' + count);
} else writeFileSync('INVENTORY.md', output);
