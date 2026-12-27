// La trattazione teorica: accordo fra le due edizioni e verifica dei numeri citati.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { attention } from '../assets/percorso/attenzione.js';
import { D, F, H, L, V, random } from '../assets/percorso/decoder.js';
import { sum, range as list } from '../assets/common/numeri.js';

const range = (n) => list(n, (i) => i);
const file = (path, lang) => `content/theory/${path}/${lang}.md`;
/** Riduce una formula a ciò che le due lingue devono avere in comune. */
const neutral = (tex) =>
  tex
    .replaceAll('{,}', '.')
    .replace(/\\text\{[^}]*\}|\s+/g, '')
    .replace(/[.,;:]$/, '');
/** Segnala soltanto la prima differenza fra due elenchi. */
function same(it, en, where) {
  const at = range(Math.max(it.length, en.length)).find((i) => it[i] !== en[i]);
  assert.ok(at === undefined, `${where} · ${it[at]} · ${en[at]}`);
}
const sorted = (list) => [...list].sort();
function anatomy(path, lang) {
  const source = readFileSync(file(path, lang), 'utf8');
  const marks = [...source.matchAll(/^(#+ |:::[a-z]*)|\{#([a-z0-9-]+)\}/gm)].map(
    (m) => m[2] ?? m[1].trim(),
  );
  const display = [...source.matchAll(/\$\$([^$]+)\$\$/g)].map((m) => neutral(m[1]));
  const rest = source.replace(/\$\$[^$]+\$\$/g, '');
  const inline = [...rest.matchAll(/\$([^$]+)\$/g)].map((m) => neutral(m[1]));
  const prose = rest.replace(
    /§§? [\d.–, §]+|\$[^$]+\$|\]\([^)]*\)|\{#[^}]*\}|\(@[^)]*\)|\[@[^\]]*\]/g,
    ' ',
  );
  const numbers = [...prose.matchAll(/\d+(?:[.,]\d+)*/g)].map(([n]) =>
    lang === 'it' ? n.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.')) : n,
  );
  const links = [...source.matchAll(/\]\(([^)]*)\)|\(@([^)]*)\)|\[@([^\]]*)\]/g)].map(
    (m) => m[1] ?? m[2] ?? m[3],
  );
  assert.doesNotMatch(prose, lang === 'it' ? /[—–“”]/ : /[—«»]/, path + ' · ' + lang);
  return { source, marks, display, inline, numbers, links };
}
const written = chapters.map((entry) => entry.path).filter((path) => existsSync(file(path, 'it')));
const text = {};
let formulas = 0;
for (const path of written) {
  const [it, en] = ['it', 'en'].map((lang) => anatomy(path, lang));
  same(it.marks, en.marks, path);
  same(it.display, en.display, path);
  for (const key of ['inline', 'numbers', 'links'])
    same(sorted(it[key]), sorted(en[key]), path + ' · ' + key);
  formulas += it.display.length;
  text[path] = [it.source, en.source];
}

/** Il valore calcolato, arrotondato, deve comparire nei testi delle due lingue. */
let quoted = 0;
function quote(path, value, digits, group = false) {
  const en = value.toFixed(digits).replace('-', '');
  const spell = (lang) =>
    group
      ? value.toLocaleString(lang, { useGrouping: 'always' })
      : lang === 'it'
        ? en.replace('.', ',')
        : en;
  for (const [i, lang] of ['it', 'en'].entries())
    assert.ok(
      text[path][i].replaceAll('{,}', ',').includes(spell(lang)),
      `${path} · ${lang} · manca ${spell(lang)}`,
    );
  quoted++;
}
const near = (a, b, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≠ ${b}`);

// Capitolo «Dentro il Transformer».
{
  const q = (...args) => quote('transformer', ...args);
  const { weights, raw, result } = attention();
  const a = weights[3],
    s = raw[3],
    o = result[3];
  a.forEach((w) => q(w, 3));
  o.forEach((x) => q(x, 3));
  const entropy = -sum(a.map((w) => w * Math.log(w))),
    mean = sum(a.map((w, j) => w * s[j]));
  near(entropy + mean, Math.log(sum(s.map(Math.exp))));
  [mean, entropy, entropy + mean].forEach((x) => q(x, 3));
  // Derivata dell'uscita rispetto al punteggio di «cane» e confronto con un aumento di 0,1.
  const values = [
      [1, 0],
      [1, 2],
      [0, 2],
      [1, -2],
    ],
    slope = [0, 1].map((r) => a[1] * (values[1][r] - o[r]));
  slope.forEach((x) => q(x, 3));
  const raised = s.map((x, j) => Math.exp(x + (j === 1 ? 0.1 : 0))),
    total = sum(raised);
  for (const r of [0, 1]) {
    const now = sum(raised.map((w, j) => (w / total) * values[j][r]));
    q(now, 3);
    assert.equal(now.toFixed(3), (o[r] + 0.1 * slope[r]).toFixed(3));
  }
  // La maschera ripartisce i pesi liberi.
  const free = attention(undefined, false).weights[2],
    kept = sum(free.slice(0, 3));
  free.forEach((w) => q(w, 3));
  q(kept, 3);
  weights[2].slice(0, 3).forEach((w, j) => (near(w, free[j] / kept), q(w, 3)));
  // Il peso maggiore fra dieci fogli casuali di 256 coordinate, con e senza il divisore.
  const draw = random(5),
    normal = () => Math.sqrt(-2 * Math.log(1 - draw())) * Math.cos(2 * Math.PI * draw());
  const top = (scale) => {
    let all = 0;
    for (let t = 0; t < 1500; t++) {
      const query = range(256).map(normal);
      const scores = range(10).map(() => sum(query.map((x) => x * normal())) / scale);
      const high = Math.max(...scores);
      all += 1 / sum(scores.map((x) => Math.exp(x - high)));
    }
    return all / 1500;
  };
  const steep = top(1);
  near(steep, 0.93, 0.01);
  near(2 * (1 - steep), 0.14, 0.02);
  near(top(16), 0.32, 0.01);
  q(Math.log2(V), 3);
  assert.equal(V, 26);
  q((1000 * 1001) / 2, 0, true);
  q(4 * D * D, 0, true);
  q(4 * D * D + 2 * D * F, 0, true);
  assert.deepEqual([D, H, L, F], [32, 2, 2, 64]);
  assert.ok(0.8 ** 24 < 0.005);
  q(1.1 ** 24, 2);
  // Funzione degli errori per serie: Φ(1).
  const phi =
    0.5 +
    sum(range(30).map((k) => (-1) ** k / (2 ** k * factorial(k) * (2 * k + 1)))) /
      Math.sqrt(2 * Math.PI);
  q(phi, 3);
  q(1 - phi, 3);
  // Condizionate incompatibili e conto delle letture.
  near((0.8 * 0.8) / (0.2 * 0.2), 16);
  q((0.6 * 0.6) / (0.4 * 0.4), 2);
  for (const m of range(9))
    for (const n of range(9))
      near(m * m + (n * (n + 1)) / 2 + n * m - ((m + n) * (m + n + 1)) / 2, (m * (m - 1)) / 2);
}
function factorial(n) {
  return n ? n * factorial(n - 1) : 1;
}
console.log(
  `Teoria · ${written.length} trattazioni in due lingue, ${formulas} formule a sé confrontate e ${quoted} numeri ricalcolati.`,
);
