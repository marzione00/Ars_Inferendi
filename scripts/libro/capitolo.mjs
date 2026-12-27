import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { header, prefs, footer, lang } from './pagina.mjs';
import { theorySection } from './teoria.mjs';
import { treatise } from './trattazione.mjs';
import { lens } from '../../assets/misure/letture.js';
import { links } from '../../assets/common/fonti.js';
import { linksFor, sectionsFor } from '../atlante/approfondimenti.mjs';
import { comparison, studies } from '../confronti.mjs';

// Le direttive appartengono al manoscritto e sono risolte una volta sola.
// Il compilatore non cerca punti di inserimento nell'HTML già pubblicato.
export function chapterPage(chapter, draw) {
  return manuscript('chapters', chapter, draw);
}
// Un quaderno con manoscritto usa le stesse direttive. Il fotogramma fissa il risultato
// di un laboratorio per chi legge senza JavaScript.
export const notebookPage = (volume, draw, still) => manuscript('notebooks', volume, draw, still);
function manuscript(folder, chapter, draw, still) {
  const { path, labs } = chapter;
  const source = readFileSync('content/' + folder + '/' + path + '/' + lang + '.html', 'utf8');
  const meta = source.match(/^<meta name="description" content="([^"]+)">\n/);
  assert.ok(meta, path + ' · descrizione mancante');
  const nav = linksFor(path);
  const seen = new Set(),
    notes = [];
  // La trattazione può contenere a sua volta rinvii alle fonti: si inserisce per prima.
  const theory = folder === 'chapters' ? treatise(path, lang) : null,
    placed = [];
  const text = source
    .slice(meta[0].length)
    .replace(/\{\{trattazione:([a-z0-9-]+)\}\}/g, (_, id) => {
      placed.push(id);
      return theory?.sections.get(id) ?? assert.fail(path + ' · trattazione assente ' + id);
    });
  assert.deepEqual(placed, [...(theory?.sections.keys() ?? [])], path);
  const levels = text.includes('data-depth=');
  const body = text.replace(/\{\{([^{}]+)\}\}/g, (_, slot) => {
    const [kind, key] = slot.split(':');
    assert.ok(
      /^[a-z-]+(?::[a-zA-Z0-9_-]+)?$/.test(slot) && (!seen.has(slot) || kind === 'fonte'),
      path + ' · direttiva ripetuta o non valida ' + slot,
    );
    seen.add(slot);
    if (slot === 'preferenze') return prefs(levels);
    if (slot === 'teoria' && folder === 'chapters') return theorySection(path, lang);
    if (kind === 'figura') return draw(key);
    if (kind === 'nota' && labs.includes(key)) {
      notes.push(key);
      return lens(key);
    }
    if (still && kind === 'fotogramma' && labs.includes(key)) return still(key);
    if (kind === 'fonte' && Object.hasOwn(links, key)) return links[key];
    if (kind === 'confronto' && labs.includes(key) && Object.hasOwn(studies, key))
      return comparison(key, lang);
    if (nav.length && slot === 'indice-misure')
      return nav.map(([id, title]) => `<a href="#${id}">${title}</a>`).join('\n          ');
    if (nav.length && slot === 'misure') return sectionsFor(path, levels);
    throw Error(path + ' · direttiva sconosciuta ' + slot);
  });
  assert.doesNotMatch(body, /\{\{|\}\}/);
  assert.deepEqual(notes, labs, path);
  assert.ok(seen.has('preferenze'));
  assert.equal(seen.has('teoria'), folder === 'chapters', path);
  assert.equal(seen.has('misure') && seen.has('indice-misure'), nav.length > 0);
  for (const id of labs) if (Object.hasOwn(studies, id)) assert.ok(seen.has('confronto:' + id), id);
  if (still) for (const id of labs) assert.ok(seen.has('fotogramma:' + id), id);
  return (
    header(chapter, meta[1], still ? 'notebook' : 'chapter') + '\n' + body + '</main>\n' + footer
  );
}
