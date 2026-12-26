import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { chapters } from '../../assets/indice.js';
import { localize as t } from '../../assets/i18n/locale.js';
import { lens } from '../../assets/misure/letture.js';
import { linksFor, sectionsFor } from './approfondimenti.mjs';

// Le pagine numerate sono curate a mano. Solo gli intervalli marcati si rigenerano.
const mark = (content) => `<!-- misure -->${content}<!-- /misure -->`;
export function annotate(check) {
  for (const { path, labs } of chapters) {
    const file = t('', 'en/') + path + '/index.html',
      current = readFileSync(file, 'utf8');
    let html = current.replace(/<!-- misure -->[\s\S]*?<!-- \/misure -->/g, '');
    const annotated = [];
    if (path === 'informazione') {
      html = html.replace(
        /(<section id="(bit|entropia)">[\s\S]*?)(<\/section>)/g,
        (_, body, id, end) => {
          annotated.push(id);
          return body + mark(lens(id)) + end;
        },
      );
    } else {
      html = html.replace(
        /<figure class="panel lab" data-lesson="(\w+)">[\s\S]*?<\/figure>/g,
        (figure, id) => {
          annotated.push(id);
          return figure + mark('\n        ' + lens(id));
        },
      );
    }
    assert.deepEqual(annotated, labs, file);
    const links = linksFor(path);
    if (links.length) {
      const nav = links.map(([id, title]) => `<a href="#${id}">${title}</a>`).join('');
      html = html
        .replace('<a href="#verifica">', (s) => mark(nav + '\n          ') + s)
        .replace('<section id="verifica">', (s) => mark(sectionsFor(path) + '\n      ') + s);
      for (const [id] of links)
        assert.ok(
          html.includes('data-deep="' + id + '"') && html.includes('href="#' + id + '"'),
          file,
        );
    }
    if (check) assert.equal(current === html, true, 'Rigenera con npm run atlante · ' + file);
    else if (current !== html) writeFileSync(file, html);
  }
}
