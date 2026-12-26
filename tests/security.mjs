import { volumes } from '../assets/atlante/indice.js';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, lstatSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chapters } from '../assets/indice.js';
import { createProgress } from '../assets/common/progress.js';
import { escapeText } from '../assets/common/diagram.js';

const read = (path) => readFileSync(path, 'utf8');
process.chdir('dist');
const chapterDirs = [...[...chapters, ...volumes].map((entry) => entry.path), 'glossario'];
const htmlFiles = new Set(['index.html', ...chapterDirs.map((dir) => dir + '/index.html')]);
for (const page of [...htmlFiles]) htmlFiles.add('en/' + page);

// Le direttive obbligatorie hanno una sola sorgente ammessa ciascuna.
const directives = {
  'default-src': "'none'",
  'script-src': "'self'",
  'style-src': "'self'",
  'font-src': "'self'",
  'img-src': "'self'",
  'connect-src': "'none'",
  'base-uri': "'none'",
  'form-action': "'none'",
  'frame-src': "'none'",
  'object-src': "'none'",
  'worker-src': "'none'",
};
function checkPage(file) {
  const html = read(file);
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  assert.ok(csp && csp.index < html.search(/<(?:script|link|style)\b/i), file);
  const rules = csp[1].split(';').map((rule) => rule.trim().split(/\s+/));
  assert.equal(rules.length, Object.keys(directives).length, file);
  assert.ok(
    rules.every((pair) => pair.length === 2),
    file,
  );
  assert.deepEqual(Object.fromEntries(rules), directives, file);
  assert.match(html, /<meta name="referrer" content="no-referrer">/, file);
  assert.doesNotMatch(
    html,
    /<(?:base|iframe|form|object|embed|style)\b|\s(?:style|on\w+)\s*=|(?:href|src)="\s*(?:javascript:|data:|http:|\/\/)/i,
    file,
  );
  for (const [tag] of html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)) {
    assert.match(tag, /\ssrc="(?:\.\.\/)*[\w/-]+\.js\?v=[0-9a-f]{16}"[^>]*><\/script>/, file);
  }
  assert.equal((html.match(/<script\b/gi) || []).length, (html.match(/<\/script>/gi) || []).length);
  assert.doesNotMatch(html, /\ssrc="(?:https?:|\/)/i, file);
  assert.match(html, /creativecommons.org\/licenses\/by-nc-sa\/4\.0\//, file);
}

// Controlla il perimetro esatto copiato dal workflow Pages.
const folders = ['assets', 'docs', 'en', ...chapterDirs];
assert.deepEqual(
  readdirSync('.').sort(),
  ['index.html', 'CITATION.cff', 'LICENSE', ...folders].sort(),
);
for (const file of ['CITATION.cff', 'LICENSE']) assert.ok(lstatSync(file).isFile());
const publishedDirs = readdirSync('.').filter(
  (path) => lstatSync(path).isDirectory() && readdirSync(path).includes('index.html'),
);
assert.deepEqual(publishedDirs.sort(), [...chapterDirs, 'en'].sort());
const permitted = new Set(['.js', '.css', '.woff2', '.txt', '.md', '.html', '.svg']);
function examine(file) {
  const info = lstatSync(file);
  assert.ok(!info.isSymbolicLink(), file);
  if (info.isDirectory()) {
    for (const entry of readdirSync(file)) {
      assert.ok(!entry.startsWith('.'), entry);
      examine(join(file, entry));
    }
    return;
  }
  const type = extname(file);
  assert.ok(info.isFile() && permitted.has(type), file);
  if (type === '.html') {
    assert.ok(htmlFiles.delete(file.replaceAll('\\', '/')), file);
    checkPage(file);
  }
  if (type === '.js') {
    assert.doesNotMatch(
      read(file),
      /\b(?:eval|fetch|importScripts|WebSocket|XMLHttpRequest|sendBeacon|Function)\s*\(|document\.write\s*\(|\.cssText\s*=|\sstyle=["']|\son\w+=["']|(?:from|import)\s*['"](?:http|\/\/)/,
      file,
    );
  }
  if (type === '.svg')
    assert.doesNotMatch(read(file), /<(?:script|foreignObject)\b|(?:href|src)=|\son\w+=/i, file);
  if (type === '.css')
    assert.doesNotMatch(read(file), /@import|url\(\s*['"]?(?:https?:|data:|\/\/)/i, file);
}
for (const path of ['index.html', ...folders]) examine(path);
assert.equal(htmlFiles.size, 0);

process.chdir('..');
const workflow = read('.github/workflows/pubblica.yml');
assert.match(workflow, /permissions:\s+contents: read\s+concurrency:/);
assert.match(workflow, /persist-credentials: false/);
assert.match(workflow, /needs: controlla/);
assert.match(workflow, /run: npm test/);
assert.match(workflow, /path: dist\s/);
for (const [, action] of workflow.matchAll(/\buses:\s+(\S+)/g)) {
  assert.match(action, /^actions\/[\w-]+@[0-9a-f]{40}$/);
}
assert.deepEqual(Object.keys(JSON.parse(read('package.json')).dependencies ?? {}), []);

// Un archivio danneggiato o disabilitato non deve rompere la navigazione.
const saved = new Map([
  ['ars-inferendi-ultima', 'sconosciuto'],
  ['ars-inferendi-risolti', 'bit,altro,bit'],
]);
const storage = () => ({
  getItem: (key) => saved.get(key),
  setItem: (key, value) => saved.set(key, value),
});
const ids = ['bit', 'entropia', 'compressione'];
const progress = createProgress(ids, storage);
assert.equal(progress.last, '');
assert.equal(progress.size, 1);
progress.visit('entropia');
progress.solve('entropia');
progress.visit('altro');
progress.solve('altro');
assert.equal(createProgress(ids, storage).last, 'entropia');
assert.equal(createProgress(ids, storage).size, 2);
progress.reset();
assert.equal(createProgress(ids, storage).size, 0);
saved.set('ars-inferendi-risolti', 'bit,'.repeat(250));
assert.equal(createProgress(ids, storage).size, 0);
const isolated = createProgress(ids, () => {
  throw new Error('Storage off');
});
isolated.visit('bit');
isolated.solve('bit');
assert.equal(isolated.last, 'bit');
assert.ok(isolated.has('bit'));
assert.equal(escapeText('x < y & y > z'), 'x &lt; y &amp; y &gt; z');
console.log('Sicurezza · policy, risorse, flusso di pubblicazione e memoria locale verificati.');
