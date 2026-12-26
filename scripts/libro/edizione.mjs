import { illustrations } from '../figure/indice.mjs';
import assert from 'node:assert/strict';
import { chapters } from '../../assets/indice.js';
import { volumes } from '../../assets/atlante/indice.js';
import { renderPage } from '../atlante/render.mjs';
import { chapterCover } from '../tavole.mjs';
import { chapterPage } from './capitolo.mjs';
import { glossaryPage } from '../glossario/pagina.mjs';
import { prefix, lang } from './pagina.mjs';

export function render() {
  const files = new Map();
  function add(name, source) {
    assert.ok(/^(en\/)?[a-z]+\/[a-z][a-z0-9-]*\.(html|svg)$/.test(name) && !files.has(name), name);
    assert.doesNotMatch(source, /\b(?:NaN|undefined|Infinity)\b/, name);
    files.set(name, source);
  }
  const figures = illustrations(prefix, add);
  for (const [index, chapter] of chapters.entries()) {
    const path = prefix + chapter.path + '/';
    add(path + 'index.html', chapterPage(chapter, figures.page(chapter.path, index + 1)));
    add(
      path + (chapter.path === 'informazione' ? 'paesaggio' : 'tavola') + '.svg',
      chapterCover(chapter),
    );
  }
  for (const [i, volume] of volumes.entries())
    for (const [file, source] of Object.entries(
      renderPage(volume, i, figures.page(volume.path, i < 2 ? ['M', 'A'][i] : 'Q' + (i - 1))),
    ))
      add(file, source);
  for (const [file, source] of Object.entries(glossaryPage()))
    add(prefix + 'glossario/' + file, source);
  figures.verify();
  console.log(lang + ' · ' + chapters.length + ' capitoli, ' + volumes.length + ' percorsi');
  return files;
}
