// La teoria di ogni capitolo, ricavata dal manoscritto e dal glossario. Alimenta la sezione
// «La teoria in breve», l'indice della pagina iniziale e i rinvii dei laboratori.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters } from '../../assets/indice.js';
import { escape } from '../../assets/solidi.js';
import { localize as t } from '../../assets/i18n/locale.js';
import { entries } from '../glossario/voci.mjs';
import { treatise } from './trattazione.mjs';

const plain = (html) => html.replace(/<[^>]+>/g, '').trim();
/** Sezioni e riquadri di calcolo di un manoscritto, nell'ordine di lettura. */
function outline(path, lang) {
  const html = readFileSync(`content/chapters/${path}/${lang}.html`, 'utf8');
  const heads = [
    ...html.matchAll(/<section id="([a-z0-9-]+)"[^>]*>\s*<h2[^>]*>([^]*?)<\/h2>/g),
  ].map(({ 1: id, 2: title, index }) => ({ id, title: plain(title), index }));
  const inside = (index) => heads.findLast((head) => head.index < index);
  const boxes = [
    ...html.matchAll(
      /<details id="([a-z0-9-]+)" data-depth="(\d)"[^>]*>\s*<summary>([^]*?)<\/summary>/g,
    ),
  ].map(({ 1: id, 2: depth, 3: title, index }) => ({
    id,
    depth: Number(depth),
    title: plain(title),
    section: inside(index),
  }));
  assert.equal(boxes.length, html.split('data-depth=').length - 1, path);
  // Gli enunciati della trattazione appartengono alla sezione del capitolo che li accoglie, prima dei riquadri.
  const statements = (treatise(path, lang)?.statements ?? []).map((statement) => ({
    ...statement,
    section: inside(html.indexOf(`{{trattazione:${statement.section}}}`)),
  }));
  const rank = ({ section }) => heads.indexOf(section);
  boxes.unshift(...statements);
  boxes.sort((a, b) => rank(a) - rank(b));
  return { html, heads, boxes, inside };
}
/** Le voci del glossario trattate nel capitolo, con la prima sezione che se ne occupa. */
function concepts(path, heads) {
  const rank = (id) => heads.findIndex((head) => head.id === id);
  return entries
    .map((entry) => ({
      entry,
      main: entry.places[0].startsWith(path + '#'),
      section: entry.places.find((place) => place.startsWith(path + '#'))?.split('#')[1],
    }))
    .filter(({ section }) => section)
    .sort((a, b) => rank(a.section) - rank(b.section));
}

export function theorySection(path, lang) {
  const { heads, boxes } = outline(path, lang);
  const index = t(0, 1);
  return `<section id="teoria">
        <h2>${t('La teoria in breve', 'The theory in brief')}</h2>
        <p>${t(
          'Le definizioni e le formule del capitolo, nell’ordine in cui si incontrano. Il nome riporta alla sezione che se ne occupa, il simbolo alla voce del glossario.',
          'The definitions and formulas of the chapter, in the order in which they are met. The name leads back to the section that deals with it, the symbol to the glossary entry.',
        )}</p>
        <dl class="theory">
${concepts(path, heads)
  .map(
    ({ entry, section }) =>
      `          <div><dt><a href="#${section}">${entry.title[index]}</a></dt><dd class="symbol"><a href="../glossario/#${entry.id}">${escape(entry.symbol)}</a></dd><dd>${entry.text[index]}</dd></div>`,
  )
  .join('\n')}
        </dl>
        <h3>${t('Calcoli e dimostrazioni', 'Calculations and proofs')}</h3>
        <ol class="proofs">
${boxes
  .map(
    ({ id, depth, title, section }) =>
      `          <li><a href="#${id}">${title}</a> <small>${section.title}${depth === 3 ? ' · ' + t('livello avanzato', 'advanced level') : ''}</small></li>`,
  )
  .join('\n')}
        </ol>
      </section>`;
}

/** Il modulo assets/teoria.js, comune alle due edizioni. Ogni testo compare in italiano e in inglese. */
export function theoryModule() {
  const theory = {};
  for (const { path, labs } of chapters) {
    const [it, en] = ['it', 'en'].map((lang) => outline(path, lang));
    assert.deepEqual(
      it.boxes.map(({ id, depth }) => [id, depth]),
      en.boxes.map(({ id, depth }) => [id, depth]),
      path,
    );
    const twin = ({ id, title }) => [id, title, en.heads.find((head) => head.id === id).title];
    theory[path] = {
      concepts: concepts(path, it.heads)
        .filter(({ main }) => main)
        .map(({ entry, section }) => [section, ...entry.title]),
      labs: Object.fromEntries(
        labs.map((id) => [id, twin(it.inside(it.html.indexOf('{{nota:' + id + '}}')))]),
      ),
    };
  }
  return (
    '// Prodotto da scripts/libro/teoria.mjs durante la compilazione.\nexport const theory = ' +
    JSON.stringify(theory) +
    ';\n'
  );
}
