import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { chapters } from '../assets/indice.js';
import { volumes } from '../assets/atlante/indice.js';
import { bits, entropy, binaryEntropy, kl } from '../assets/common/informazione.js';
import { links } from '../assets/common/fonti.js';
import { resourceRevision } from '../scripts/risorse.mjs';
import { plates } from '../scripts/figure/indice.mjs';

assert.equal(bits(0), Infinity);
assert.equal(bits(1), 0);
assert.equal(binaryEntropy(0), 0);
assert.equal(binaryEntropy(1), 0);
assert.equal(entropy([0.5, 0.25, 0.25, 0]), 1.5);
assert.equal(kl([1, 0], [0.5, 0.5]), 1);
assert.equal(kl([0, 1], [0, 1]), 0);
assert.equal(kl([0, 1], [1, 0]), Infinity);
for (const [id, url] of Object.entries(links)) assert.equal(new URL(url).protocol, 'https:', id);

function snapshot() {
  const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter((e) =>
    e.isFile(),
  );
  return new Map(
    files.map((entry) => {
      const path = join(entry.parentPath, entry.name);
      return [path, createHash('sha256').update(readFileSync(path)).digest('hex')];
    }),
  );
}
const files = snapshot();
const revision = resourceRevision();
for (const path of files.keys()) {
  if (!/\.(js|html)$/.test(path)) continue;
  const source = readFileSync(path, 'utf8');
  const links = path.endsWith('.js')
    ? /['"](\.\.?\/[\w./-]+\.js[^'"]*)['"]/g
    : /<script [^>]*src="([^"]+)"/g;
  for (const [, url] of source.matchAll(links)) {
    assert.ok(url.endsWith('?v=' + revision), path + ' → ' + url);
    assert.ok(files.has(join(path, '..', url.split('?')[0])), url);
  }
}
execFileSync(process.execPath, ['scripts/build.mjs']);
assert.deepEqual(snapshot(), files, 'La seconda compilazione ha prodotto risultati diversi');
const read = (path) => readFileSync(join('dist', path), 'utf8');
const pages = [...chapters, ...volumes];
const used = new Set();
for (const { path } of pages) {
  const figures = [];
  for (const lang of ['', 'en/']) {
    const dir = lang + path + '/';
    const html = read(dir + 'index.html');
    assert.doesNotMatch(html, /\{\{|\}\}|<!-- misure:/);
    if (path === 'informazione') {
      assert.ok(html.includes('src="paesaggio.svg?v=' + revision + '"'));
      assert.ok(html.includes('capitolo.css?v=' + revision + '"'));
    }
    const ids = [];
    for (const [block] of html.matchAll(/<figure class="woodcut">[\s\S]*?<\/figure>/g)) {
      const [, id, version] = block.match(/src="fig-([a-z-]+)\.svg\?v=([0-9a-f]{16})"/);
      assert.equal(version, revision);
      assert.ok(Object.hasOwn(plates, id), id);
      assert.ok(block.includes('href="fig-' + id + '.svg?v=' + revision + '"'));
      assert.match(block, /loading="lazy".+alt=".{15,}"/);
      assert.match(block, /<figcaption><strong>Fig\. [^<]+<\/strong> .{30,}<\/figcaption>/);
      const svg = read(dir + 'fig-' + id + '.svg');
      assert.match(svg, /viewBox="0 0 720 250"/);
      const title = svg.match(/<title>(.+?)<\/title>/)[1];
      assert.ok(block.includes('alt="' + title.replaceAll('"', '&quot;') + '"'));
      ids.push([id, svg.replace(/<(text|title)\b[^>]*>[^<]+<\/\1>/g, '')]);
      if (!lang) {
        assert.ok(!used.has(id));
        used.add(id);
      }
    }
    assert.ok(
      ids.length >=
        (path === 'informazione'
          ? 22
          : path === 'inferenza'
            ? 19
            : ['compressione', 'comunicazione'].includes(path)
              ? 11
              : 'apprendimento strutture generazione testo strati memoria transformer gpt scala assistente curiosita proiezioni confini visione sintesi azioni selezione'
                    .split(' ')
                    .includes(path)
                ? 10
                : 1),
      path,
    );
    figures.push(ids);
  }
  assert.deepEqual(...figures, path + ' · figure diverse nelle due edizioni');
}
assert.deepEqual(used, new Set(Object.keys(plates)));
assert.equal([...files.keys()].filter((k) => k.endsWith('.html')).length, (pages.length + 1) * 2);
assert.equal(
  [...files.keys()].filter((k) => k.endsWith('.svg') && !k.endsWith('mark.svg')).length,
  (pages.length + used.size) * 2,
);
console.log(
  'Edizioni riproducibili · ' + pages.length + ' percorsi e ' + used.size + ' figure per lingua.',
);
