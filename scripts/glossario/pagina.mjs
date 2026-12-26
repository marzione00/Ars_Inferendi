// La pagina «Glossario e indici». Si legge per intero anche senza JavaScript, che aggiunge
// ricerca, filtri e scorrimento dei passi.
import { header, footer } from '../libro/pagina.mjs';
import { escape } from '../../assets/solidi.js';
import { localize as t } from '../../assets/i18n/locale.js';
import { books, sections, analytic, names } from './indici.mjs';
import { entries } from './voci.mjs';
import { envelope } from './forme.mjs';

const title = t('Glossario e indici', 'Glossary and indexes');
const intro = t(
  'Le parole del libro in italiano e in inglese, ciascuna con un disegno e con le sezioni in cui viene spiegata.',
  'The words of the book in English and Italian, each with a drawing and the sections in which it is explained.',
);
const pick = (pair) => t(...pair);
const quote = (s) => escape(s).replaceAll('"', '&quot;');
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const sort = (list, key) =>
  [...list].sort((a, b) => plain(key(a)).localeCompare(plain(key(b)), 'en'));
const initial = (s) => plain(s)[0].toUpperCase();
const sorted = sort(entries, (e) => pick(e.title));
const byId = new Map(entries.map((e) => [e.id, e]));
const frames = ({ id, drawing }) =>
  (drawing.steps ?? [null]).map(
    (_, k) => 'voce-' + id + (drawing.steps ? '-' + (k + 1) : '') + '.svg',
  );

const place = (key, strong = false) => {
  const { path, label, title: name } = sections.get(key);
  const text = strong ? `<strong>${name}</strong>` : name;
  return `<li data-book="${path}"><a href="../${path}/#${key.split('#')[1]}">${text}</a> <small>${label}</small></li>`;
};
function figure(entry) {
  const { drawing, caption, title: name } = entry;
  const files = frames(entry);
  const captions = drawing.steps
    ? `<ol class="stages">${drawing.steps.map((s) => `<li>${pick(s)}</li>`).join('')}</ol>`
    : pick(caption);
  return `<figure class="model"${drawing.steps ? ` data-stages="${files.length}"` : ''}>
 <img src="${files[0]}" alt="${quote(pick(name) + '. ' + pick(caption ?? drawing.steps[0]))}" width="480" height="300" loading="lazy" decoding="async">
${
  drawing.steps
    ? ` <div class="stepper js"><button type="button" data-run>${t('Avvia', 'Play')}</button><button type="button" data-back>${t('Indietro', 'Back')}</button><button type="button" data-next>${t('Passo', 'Step')}</button><output></output></div>\n`
    : ''
} <figcaption>${captions}</figcaption></figure>`;
}
function article(entry) {
  const { id, title: name, symbol, text, places, near } = entry;
  return `<article class="entry" id="${id}" data-other="${quote(t(name[1], name[0]))}">
 <div class="words">
 <h3><a href="#${id}">${pick(name)}</a></h3>
 <p class="other">${name[0] === name[1] ? '' : `<span lang="${t('en', 'it')}">${t(name[1], name[0])}</span> · `}<code>${escape(symbol)}</code></p>
 <p class="definition">${pick(text)}</p>
 <dl><dt>${t('Nel libro', 'In the book')}</dt><dd><ul>${places.map((p) => place(p)).join('')}</ul></dd>
 <dt>${t('Vedi anche', 'See also')}</dt><dd><ul class="near">${near.map((n) => `<li><a href="#${n}">${pick(byId.get(n).title)}</a></li>`).join('')}</ul></dd></dl>
 </div>
 ${figure(entry)}
 </article>`;
}
/** Divide un elenco per iniziale e gli antepone la fila delle lettere. */
function alphabet(prefix, items, key, render) {
  const groups = new Map();
  for (const item of items) {
    const letter = initial(key(item));
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(item);
  }
  const letters = [...groups.keys()];
  return {
    letters: `<nav class="letters" aria-label="${t('Iniziali', 'Initials')}">${letters.map((l) => `<a href="#${prefix}-${l.toLowerCase()}">${l}</a>`).join('')}</nav>`,
    body: letters
      .map(
        (l) =>
          `<div class="group"><p class="initial" id="${prefix}-${l.toLowerCase()}" aria-hidden="true">${l}</p>\n${groups.get(l).map(render).join('\n')}</div>`,
      )
      .join('\n'),
  };
}
const shown = [
  {
    id: 'voci',
    name: t('Glossario', 'Glossary'),
    note: '',
    ...alphabet('v', sorted, (e) => pick(e.title), article),
  },
  {
    id: 'analitico',
    name: t('Indice analitico', 'Subject index'),
    note: t(
      'Per ogni termine le sezioni che lo spiegano, in evidenza, e fino a dieci altre in cui ricorre più spesso.',
      'For each term the sections that explain it, highlighted, and up to ten others in which it recurs most often.',
    ),
    ...alphabet(
      'a',
      sort(analytic, (a) => pick(byId.get(a.id).title)),
      (a) => pick(byId.get(a.id).title),
      ({ id, places, main }) =>
        `<div class="line" data-other="${quote(t(...[...byId.get(id).title].reverse()))}"><p><a href="#${id}">${pick(byId.get(id).title)}</a></p><ul>${places.map((p) => place(p, main.includes(p))).join('')}</ul></div>`,
    ),
  },
  {
    id: 'nomi',
    name: t('Indice dei nomi', 'Index of names'),
    note: t(
      'Le persone ricordate nel libro e nelle note. Per gli autori dei testi di riferimento si rinvia alle letture dei singoli capitoli.',
      'The people recalled in the book and in the notes. For the authors of the reference texts the reader is sent to the readings of each chapter.',
    ),
    ...alphabet(
      'n',
      sort(names, (n) => n.surname),
      (n) => n.surname,
      ({ surname, first, places }) =>
        `<div class="line"><p><strong>${surname}</strong>, ${first}</p><ul>${places.map((p) => place(p)).join('')}</ul></div>`,
    ),
  },
];

export function glossaryPage() {
  const files = {};
  for (const entry of entries)
    for (const [k, file] of frames(entry).entries())
      files[file] = envelope(
        escape(pick(entry.title) + (entry.drawing.steps ? ' · ' + (k + 1) : '')),
        entry.drawing.art(k),
      );
  files['index.html'] = `${header({ path: 'glossario', title }, intro, 'glossary')}
 <header class="opening-glossary">
 <p class="eyebrow"><a href="../#libro">Ars Inferendi</a> / ${t('Strumenti', 'Tools')}</p>
 <h1>${title}</h1>
 <p class="lead">${intro} ${t('I valori scritti nei disegni sono quelli degli esempi dei capitoli.', 'The values written in the drawings are those of the examples in the chapters.')}</p>
 </header>
 <div class="finder" id="lettura">
 <nav class="kinds" aria-label="${t('Parti della pagina', 'Parts of the page')}">${shown.map(({ id, name }) => `<a class="button" href="#${id}">${name}</a>`).join('')}</nav>
 <div class="filters js">
 <label for="cerca">${t('Cerca', 'Search')}</label><input type="search" id="cerca" maxlength="80" autocomplete="off">
 <label for="capitolo">${t('Dove', 'Where')}</label><select id="capitolo"><option value="">${t('Tutto il libro', 'The whole book')}</option>${books.map(({ path, label, title: name }) => `<option value="${path}">${label} · ${name}</option>`).join('')}<option value="mathematica">Mathematica</option></select>
 <output id="matches" for="cerca capitolo"></output>
 </div></div>
${shown
  .map(
    ({ id, name, note, letters, body }) => `<section class="panel-list" id="${id}">
 <h2>${name}</h2>${note ? `\n <p class="note">${note}</p>` : ''}
 ${letters}
${body}
 </section>`,
  )
  .join('\n')}
 <p class="nothing" hidden>${t('Nessun risultato. Prova con una parola più breve o con tutto il libro.', 'No results. Try a shorter word or the whole book.')}</p>
</main>
${footer}`;
  return files;
}
