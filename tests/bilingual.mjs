import { volumes } from '../assets/atlante/indice.js';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const read = (file) => readFileSync(file, 'utf8');
const root = new URL('../dist/', import.meta.url);
const collect = (html, re) => Array.from(html.matchAll(re), (match) => match[1]);
function edition(language) {
  const script = fileURLToPath(new URL('edition.mjs', import.meta.url));
  return JSON.parse(execFileSync(process.execPath, [script, language], { encoding: 'utf8' }));
}
const it = edition('it'),
  en = edition('en');
for (const key of ['pages', 'corpus', 'choices']) assert.deepEqual(en[key], it[key], key);
assert.deepEqual(it.extra, en.extra);
assert.deepEqual(
  it.volumes.map(({ path, labs }) => [path, labs]),
  en.volumes.map(({ path, labs }) => [path, labs]),
);
const extraCount = Object.values(en.extra).reduce((total, entry) => total + entry.frames, 0);
assert.deepEqual(Object.keys(en.labs), Object.keys(it.labs));
assert.deepEqual(
  en.chapters.map(({ path, labs }) => [path, labs]),
  it.chapters.map(({ path, labs }) => [path, labs]),
);
let frames = 0;
for (const [id, lab] of Object.entries(en.labs)) {
  assert.notEqual(lab.name, it.labs[id].name, id);
  assert.notEqual(lab.question, it.labs[id].question, id);
  assert.deepEqual(lab.check, it.labs[id].check, id);
  frames += lab.check.frames;
}
const expectedRoutes = new Set([
  'inizio',
  'libro',
  'laboratori',
  'percorso',
  'quaderni',
  'contenuto',
  ...en.pages,
  ...Object.keys(en.labs),
]);
function validateLinks(html, dir) {
  for (const target of collect(html, /(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith('https://')) continue;
    const url = new URL(target, dir);
    assert.ok(url.href.startsWith(root.href), target);
    assert.ok(existsSync(url), dir.pathname + ' → ' + target);
    if (!url.hash) continue;
    const fragment = url.hash.slice(1);
    const page = new URL('index.html', url);
    if ([root.pathname, new URL('en/', root).pathname].includes(url.pathname)) {
      assert.ok(expectedRoutes.has(fragment), target);
    } else {
      assert.ok(read(page).includes('id="' + fragment + '"'), target);
    }
  }
}
function structure(html) {
  return {
    ids: collect(html, /\bid="([^"]+)"/g),
    actions: collect(html, /\b(data-(?:lesson|demo|depth)="[^"]+"|data-ok\b)/g),
    answers: html
      .split('<div class="quiz"')
      .slice(1)
      .map((block) =>
        collect(block.split('<details')[0], /<button([^>]*)>/g).map((tag) =>
          tag.includes('data-ok'),
        ),
      ),
    references: collect(html, /<a [^>]*href="([^"]+)"/g).filter(
      (href) => !href.includes('creativecommons.org'),
    ),
    equations: collect(html, /<button[^>]+data-term="[^"]+"[^>]*>([^<]*)/g).length,
  };
}
for (const { path, title } of [{ path: '' }, ...en.chapters, ...en.volumes]) {
  const dir = path ? path + '/' : '';
  const itURL = new URL(dir, root),
    enURL = new URL('en/' + dir, root);
  const docs = [itURL, enURL].map((url) => read(new URL('index.html', url)));
  const [italian, english] = docs;
  assert.ok(italian.includes('<html lang="it">') && english.includes('<html lang="en">'));
  if (path) assert.ok(english.includes('<title>' + title + ' · Ars Inferendi</title>'), path);
  for (const [i, url] of [itURL, enURL].entries()) {
    const doc = docs[i];
    validateLinks(doc, url);
    const alternate = collect(doc, /<link rel="alternate" hreflang="\w+" href="([^"]+)"/g);
    assert.deepEqual(
      alternate.map((h) => new URL(h, url).href),
      [itURL.href, enURL.href],
    );
    assert.deepEqual(
      collect(doc, /<a lang="\w+" hreflang="\w+" href="([^"]+)"/g).map((h) => new URL(h, url).href),
      [itURL.href, enURL.href],
    );
  }
  const clean = (html) => html.replace(/<nav class="locale"[\s\S]+?<\/nav>/, '');
  assert.deepEqual(structure(clean(english)), structure(clean(italian)), path);
  assert.doesNotMatch(
    english,
    /\b(?:Imparare|Inizia a leggere|Soluzione ragionata|La probabilità|Capitolo|Vai al testo|undefined|NaN)\b/,
  );
}
// I laboratori usano soltanto le due lingue del libro. Queste parole e questi segni sono francesi.
for (const folder of [
  'assets',
  'assets/atlante',
  'assets/misure',
  'assets/percorso',
  'assets/i18n',
]) {
  const dir = new URL(folder + '/', root);
  for (const name of readdirSync(dir).filter(
    (file) => file.endsWith('.js') && file !== 'pesi.js',
  )) {
    const source = read(new URL(name, dir));
    assert.doesNotMatch(
      source,
      /[êëîïôœûç]|\b(?:les|des|avec|dans|chaque|deux|leur|Carré|Rond)\b/,
      folder + '/' + name,
    );
    // I testi inglesi usano le virgolette inglesi.
    for (const [, english] of source.matchAll(
      /\b(?:localize|t)\(\s*'(?:[^'\\]|\\.)*',\s*'((?:[^'\\]|\\.)*)'/g,
    ))
      assert.doesNotMatch(english, /[«»]/, folder + '/' + name);
  }
}
// Verifica anche le stringhe dei controller DOM, non eseguiti nei processi numerici.
for (const folder of ['assets', 'assets/percorso', 'informazione']) {
  const dir = new URL(folder + '/', root);
  for (const name of readdirSync(dir).filter(
    (file) => file.endsWith('.js') && file !== 'pesi.js',
  )) {
    const source = read(new URL(name, dir));
    if (!source.includes('import { copy }')) continue;
    const filename = name === 'player.js' ? 'libro.js' : name;
    const catalog = await import(new URL('assets/i18n/' + filename, root));
    const requested = new Set(collect(source, /\bcopy\.(\w+)/g));
    assert.deepEqual([...requested].sort(), Object.keys(catalog.copy).sort(), name);
  }
}
console.log(
  'IT / EN · ' +
    (en.chapters.length + volumes.length + 1) * 2 +
    ' pagine, ' +
    Object.keys(en.labs).length +
    ' laboratori, ' +
    frames +
    ' fotogrammi di base + ' +
    extraCount +
    ' dei percorsi aggiuntivi per lingua.',
);
