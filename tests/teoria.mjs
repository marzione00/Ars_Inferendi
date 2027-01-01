// La trattazione teorica: accordo fra le due edizioni e verifica dei numeri citati.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { attention } from '../assets/percorso/attenzione.js';
import {
  D,
  F,
  H,
  L,
  V,
  evaluate,
  init,
  random,
  run,
  softmax,
  test,
  tokens,
  train,
  valid,
} from '../assets/percorso/decoder.js';
import { w } from '../assets/percorso/modello.js';
import { quantize } from '../assets/percorso/scala.js';
import { sum, range as list } from '../assets/common/numeri.js';
import { nile } from '../assets/common/annali.js';
import { orders } from '../assets/percorso/serie.js';
import { tuned } from '../assets/percorso/catena.js';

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
    /(?:§§?|esercizio|exercise|teorema|theorem|riquadro|box) [\d.]+(?:(?:, | e | and |–)[\d.]*\d)*|\$[^$]+\$|\]\([^)]*\)|\{#[^}]*\}|\(@[^)]*\)|\[@[^\]]*\]/g,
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
const written = chapters.map((entry) => entry.path);
const text = {};
let formulas = 0;
const kinds = { ':::definizione': 0, ':::esempio': 0, ':::teorema': 0, ':::proposizione': 0 };
for (const path of written) {
  const [it, en] = ['it', 'en'].map((lang) => anatomy(path, lang));
  same(it.marks, en.marks, path);
  same(it.display, en.display, path);
  for (const key of ['inline', 'numbers', 'links'])
    same(sorted(it[key]), sorted(en[key]), path + ' · ' + key);
  formulas += it.display.length;
  text[path] = [it.source, en.source];
  for (const [i, mark] of it.marks.entries()) {
    if (Object.hasOwn(kinds, mark)) kinds[mark]++;
    // Dopo il nome dell'enunciato e quelli delle sue formule si chiude il riquadro e si apre la dimostrazione.
    if (mark === ':::teorema' || mark === ':::proposizione')
      assert.equal(
        it.marks.slice(i + 2).filter((next) => next.startsWith(':::'))[1],
        ':::dimostrazione',
        path + ' · senza dimostrazione · ' + it.marks[i + 1],
      );
  }
}
const readme = readFileSync('README.md', 'utf8');
const proved = kinds[':::teorema'] + kinds[':::proposizione'];
assert.ok(
  readme.includes(
    `${kinds[':::definizione']} definizioni, ${kinds[':::esempio']} esempi svolti e ${proved} teoremi e proposizioni`,
  ) &&
    readme.includes(
      `${kinds[':::definizione']} definitions, ${kinds[':::esempio']} worked examples and ${proved} theorems and propositions`,
    ),
  JSON.stringify(kinds),
);

// Distinguere il segno unario dalla sottrazione fra due termini.
function normalise(source) {
  return source
    .replaceAll('{,}', ',')
    .replaceAll('−', '-')
    .replace(/(^|[($=,]|\\approx)(\s*)-\s+(?=\d)/gm, '$1$2-');
}
function matches(source, expected, section, unit) {
  const part = section ? source.split(/^# /m).find((s) => s.startsWith(section + '\n')) : source;
  if (!part) return false;
  const raw = normalise(part);
  for (const match of raw.matchAll(/-?\d+(?:[,.]\d+)*/g)) {
    if (match[0] !== expected) continue;
    if (!unit || unit.test(raw.slice(match.index + expected.length))) return true;
  }
  return false;
}
const demo = '# segno\n$−0{,}721$ in bit\n# altro\n0,721 in nat';
assert.ok(matches(demo, '-0,721', 'segno', /^\$ in bit\b/));
assert.ok(!matches(demo.replace('−', ''), '-0,721', 'segno', /^\$ in bit\b/));
assert.ok(!matches(demo.replace('segno', 'prima').replace('altro', 'segno'), '-0,721', 'segno'));
assert.ok(!matches(demo, '-0,721', 'segno', /^\$ in nat\b/));
assert.ok(!matches('10,721', '0,721'));
assert.ok(!matches('0,7214', '0,721'));
let quoted = 0;
function quote(path, value, digits, group = false, section, unit) {
  const en = value.toFixed(digits);
  const spell = (lang) =>
    group
      ? value.toLocaleString(lang, { useGrouping: 'always' })
      : lang === 'it'
        ? en.replace('.', ',')
        : en;
  for (const [i, lang] of ['it', 'en'].entries())
    assert.ok(
      matches(text[path][i], spell(lang), section, unit?.[i]),
      [path, lang, section, spell(lang), unit?.[i]].filter(Boolean).join(' · '),
    );
  quoted++;
}
quote('gpt', -0.5, 1, false, 'allenamento', [/^\$ in nat\b/, /^\$ in nats\b/]);
quote('gpt', -0.5 / Math.LN2, 3, false, 'allenamento', [/^\$ in bit\b/, /^\$ in bits\b/]);
quote('inferenza', Math.log2(19), 2, false, 'wald');
quote('curiosita', 27, 0, false, 'ritorno', [/^\/230\$/, /^\/230\$/]);
const near = (a, b, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≠ ${b}`);

// Capitolo «Dentro il Transformer».
{
  const q = (...args) => quote('transformer', ...args);
  const { weights, raw, result } = attention();
  const a = weights[3],
    s = raw[3],
    o = result[3];
  a.forEach((w) => q(w, 3, false, 'pendenze'));
  o.forEach((x) => q(x, 3, false, 'pendenze'));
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
  q(phi, 3, false, 'blocco');
  // GELU(−1) = −Φ(−1), non la sola probabilità della coda.
  q(phi - 1, 3, false, 'blocco');
  // Condizionate incompatibili e conto delle letture.
  near((0.8 * 0.8) / (0.2 * 0.2), 16);
  q((0.6 * 0.6) / (0.4 * 0.4), 2);
  for (const m of range(9))
    for (const n of range(9))
      near(m * m + (n * (n + 1)) / 2 + n * m - ((m + n) * (m + n + 1)) / 2, (m * (m - 1)) / 2);
}

// Capitolo «Un piccolo GPT in italiano».
{
  const q = (...args) => quote('gpt', ...args);
  const all = [...train, ...valid, ...test];
  const costs = (doc) => {
    const ids = tokens(doc),
      { probs } = run(w, ids.slice(0, -1));
    return sum(ids.slice(1).map((id, i) => -Math.log2(probs[i][id])));
  };
  const total = all.map(costs),
    mean = sum(total) / all.length,
    mass = sum(total.map((c) => 2 ** -c));
  assert.deepEqual([all.length, train.length], [36, 28]);
  for (const n of [36, 28, 9]) q(Math.log2(n), 3);
  q(mean, 3);
  q(mean - Math.log2(36), 3);
  q(mass, 3);
  q(-Math.log2(mass), 3);
  q(mean - Math.log2(36) + Math.log2(mass), 3);
  // La prova di MacKay, § 6.1: tentativi per ciascuno dei 36 caratteri della frase.
  const guesses = '1 1 1 5 1 1 2 1 1 2 1 1 15 1 17 1 1 1 2 1 3 2 1 2 2 7 1 1 1 1 4 1 1 1 1 1'.split(
      ' ',
    ),
    tally = [...new Set(guesses)].map((g) => guesses.filter((x) => x === g).length);
  assert.deepEqual([guesses.length, tally[0], tally[2]], [36, 24, 6]);
  q(sum(tally.map((n) => (-n / 36) * Math.log2(n / 36))), 3);
  q(Math.log2(27), 3);
  // Lunghezze del codice dell'intervallo.
  const digits = test.map((doc) => (q(costs(doc), 3), Math.ceil(costs(doc)) + 1));
  assert.deepEqual(digits, [11, 12, 11, 9]);
  assert.equal(sum(digits), 43);
  q(evaluate(init(), train), 3);
  // Punteggi dopo «il cane»: temperatura, filtri e valore ideale.
  const ids = tokens('il cane'),
    z = Array.from(run(w, ids).logits).slice(-V);
  const entropy = (T) => sum(softmax(z.map((x) => x / T)).map((p) => (p ? -p * Math.log2(p) : 0)));
  for (const T of [0.5, 1, 2]) q(entropy(T), 3);
  const p = softmax(z),
    average = sum(p.map((x, i) => x * z[i])),
    variance = sum(p.map((x, i) => x * (z[i] - average) ** 2)),
    h = 1e-4;
  near(((entropy(1 + h) - entropy(1 - h)) / (2 * h)) * Math.LN2, variance, 1e-6);
  q((4 / 9) * Math.log2(4.5) + (5 / 9) * Math.log2(9), 3);
  const ranked = [...p].sort((a, b) => b - a),
    head = (k) => sum(ranked.slice(0, k));
  assert.ok(head(5) < 0.9 && head(6) >= 0.9);
  q(head(6), 3);
  q(-Math.log2(head(6)), 3);
  q(-Math.log2(head(3)), 3);
  q(100 * (1 - 0.05 ** (1 / 4)), 1);
  assert.ok(1 - 0.05 ** (1 / 100) < 0.03);
}

// Capitolo «Alla scala degli LLM».
{
  const q = (...args) => quote('scala', ...args);
  // Modello del preventivo: 4.096 voci, 256 coordinate, otto blocchi.
  const [voices, d, blocks] = [4096, 256, 8],
    weights = voices * d + 12 * blocks * d * d;
  assert.equal(weights, 7340032);
  assert.equal(voices / (2 * blocks) + 6 * d, 1792);
  assert.equal(weights / (2 * blocks * d), 1792);
  q(6 * d, 0, true);
  q((6 * weights * 1e8) / 1e15, 1);
  q(2 * blocks * d * 2 * 8, 0, true);
  assert.equal(2 * 8 * 12 * 1024 * 64 * 2, 24 * 2 ** 20);
  const small = V * D + 16 * D + V * D + L * (4 * D * D + 2 * D * F);
  q(small, 0, true);
  q((small * 16 * Math.LN2 + Math.log(2 / 0.05)) / (2 * 0.1 ** 2) / 1e6, 1);
  const calls = [4, 1, 1].map((n) => n / 6);
  q(-sum(calls.map((x) => x * Math.log2(x))), 3);
  q(Math.log2(3), 3);
  q(20 * Math.log10(2), 2);
  // Arrotondamento della tabella di uscita: errore misurato, errore previsto e costo.
  const table = Array.from(w.U),
    peak = Math.max(...table.map(Math.abs)),
    base = evaluate(w, test);
  assert.equal(table.length, 832);
  q(peak, 3);
  q(base, 3);
  const measured = Object.fromEntries(
    [8, 4, 2].map((b) => {
      const { values, scale, bytes } = quantize(table, b);
      near(scale, peak / (2 ** (b - 1) - 1), 1e-12);
      const rms = Math.sqrt(sum(values.map((x, i) => (x - table[i]) ** 2)) / 832);
      q(rms / (scale / Math.sqrt(12)), 3);
      return [b, { scale, bytes, loss: evaluate({ ...w, U: values }, test) }];
    }),
  );
  for (const [b, factor] of [
    [4, 2],
    [2, 2],
  ]) {
    const deviation = Math.sqrt((D * measured[b].scale ** 2) / 12);
    q(deviation, 3);
    q(Math.exp(deviation), factor);
    q(measured[b].loss, 3);
  }
  const saved = 8 * (measured[4].bytes - measured[2].bytes);
  q(saved, 0, true);
  q(Math.floor(saved / (measured[2].loss - measured[4].loss)), 0, true);
  // Il vettore normalizzato ha lunghezza √D.
  const { final } = run(w, tokens('il cane del vicino'));
  const last = Array.from(final).flat().slice(-D);
  near(Math.sqrt(sum(last.map((x) => x * x))), Math.sqrt(D), 1e-3);
}

// Capitolo «Dal testo all'assistente».
{
  const q = (...args) => quote('assistente', ...args);
  const sigma = (x) => 1 / (1 + Math.exp(-x)),
    binary = (p) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  // Cinque correzioni sul solo martedì, con il passo del laboratorio.
  let b = 0;
  for (let i = 0; i < 5; i++) b += (0.5 * (1 - sigma(b))) / Math.LN2;
  const days = [-Math.log2(sigma(b)), -Math.log2(1 - sigma(b))];
  days.forEach((x) => q(x, 3));
  q(sum(days) / 2, 3);
  // Premio ln 3 e distanza dal riferimento uniforme.
  for (const beta of [4, 1, 0.25]) {
    const p = sigma(Math.log(3) / beta);
    q(p, 3);
    q(1 - binary(p), 3);
  }
  q(1 - sigma(Math.log(3) / 0.25), 3);
  q(-Math.log2(3 / 4), 3);
  // Avviso pertinente, avviso di un altro giorno e loro media.
  q(Math.log2(7 / 8 / 0.5), 3);
  q((Math.log2(7 / 8 / 0.5) + Math.log2(1 / 8 / 0.5)) / 2, 3);
  q(1 - 1 / Math.log2(30), 3);
  q(Math.log2(30), 3);
  assert.ok(2 ** 4 < 30 && 2 ** 5 > 30);
  // Il merito medio dei candidati con un dato punteggio, per somma su una griglia.
  const weight = (u, r) => Math.exp((-u * u) / 2 - (r - u) ** 2 / 2),
    grid = range(4001).map((i) => (i - 2000) / 200);
  near(sum(grid.map((u) => u * weight(u, 1.4))) / sum(grid.map((u) => weight(u, 1.4))), 0.7, 1e-6);
}
// Capitolo «Dal testo alla previsione».
{
  const q = (...args) => quote('testo', ...args);
  const lines = [
    'il cane del vicino abbaia',
    'i cani del vicino abbaiano',
    'il cane del vicino dorme',
    'i cani del vicino dormono',
  ];
  // Costo medio con le frequenze del registro e contesti sempre più lunghi.
  for (const size of range(4)) {
    const table = new Map();
    for (const line of lines) {
      const list = ['', '', '', ...line.split(' ')];
      for (let i = 3; i < 8; i++) {
        const context = list.slice(i - size, i).join(' ');
        table.set(context, [...(table.get(context) ?? []), list[i]]);
      }
    }
    const cost = sum(
      [...table.values()].flatMap((row) =>
        row.map((x) => -Math.log2(row.filter((y) => y === x).length / row.length)),
      ),
    );
    q(cost / 20, 3);
  }
  q(-Math.log2(0.21), 3);
  q(-Math.log2(0.84), 3);
  q(Math.log2(13 / 7), 3);
  // Le prime due fusioni di «cane cani cane».
  let units = [...'cane cani cane'],
    kinds = new Set(units).size;
  q(units.length * Math.log2(kinds), 3);
  for (const pair of ['ca', 'can']) {
    units = units.reduce(
      (list, x) => (list.at(-1) + x === pair ? [...list.slice(0, -1), pair] : [...list, x]),
      [],
    );
    q(units.length * Math.log2(++kinds), pair === 'ca' ? 3 : 0);
  }
  assert.deepEqual([units.length, kinds], [8, 8]);
  near(1 - Math.log(1000) / Math.log(1001), 1.5e-4, 1e-5);
  // La regola di Turing su tutte le sequenze di quattro parole, per somma esatta.
  const p = [0.5, 0.3, 0.2];
  let fresh = 0,
    singles = 0;
  for (const i of range(81)) {
    const drawn = range(4).map((k) => Math.floor(i / 3 ** k) % 3),
      weight = drawn.reduce((x, k) => x * p[k], 1);
    singles += weight * range(3).filter((k) => drawn.filter((x) => x === k).length === 1).length;
    if (!drawn.slice(0, 3).includes(drawn[3])) fresh += weight;
  }
  near(fresh, singles / 4);
}
// Capitolo «Dal neurone agli strati».
{
  const q = (...args) => quote('strati', ...args);
  // Limite del percettrone per «almeno una misura alta»: margine 1/3, lunghezza al quadrato 3.
  const cards = [
    [0, 0, 1],
    [1, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ];
  const u = [2 / 3, 2 / 3, -1 / 3],
    margin = Math.min(...cards.map((x, i) => (i ? 1 : -1) * sum(x.map((v, k) => v * u[k]))));
  near(margin, 1 / 3);
  q(3 / margin ** 2, 0);
  // Le tabelle realizzabili seguono la ricorrenza di Cover.
  const T = (n, k) => (n === 1 || k === 1 ? 2 : T(n - 1, k) + T(n - 1, k - 1));
  const choose = (n, k) => (k > n ? 0 : factorial(n) / factorial(k) / factorial(n - k));
  for (const n of range(8).map((x) => x + 1))
    for (const k of range(5).map((x) => x + 1)) {
      assert.equal(T(n, k), 2 * sum(range(k).map((j) => choose(n - 1, j))));
      if (n <= k) assert.equal(T(n, k), 2 ** n);
      if (n === 2 * k) assert.equal(T(n, k), 2 ** n / 2);
    }
  for (const n of [4, 5, 6]) q(T(n, 3) / 2 ** n, [, , , , 3, 4, 1][n]);
  // I tratti della rete profonda raddoppiano a ogni strato.
  const fold = (x) => 2 * Math.max(0, x) - 4 * Math.max(0, x - 0.5);
  const values = range(1025).map((i) => range(6).reduce((x) => fold(x), i / 1024));
  const slopes = range(1024).map((i) => Math.sign(values[i + 1] - values[i]));
  assert.equal(1 + slopes.filter((s, i) => i && s !== slopes[i - 1]).length, 2 ** 6);
  q(Math.E / 2 / (1 + Math.E / 2), 3);
  q(-Math.log2(Math.E / 2 / (1 + Math.E / 2)), 3);
  // Oscillazione residua della discesa con rumore, per iterazione della sua legge.
  const [eta, h, noise] = [0.3, 1.7, 0.4];
  near(
    range(400).reduce((m) => (1 - eta * h) ** 2 * m + eta ** 2 * noise, 5),
    (eta * noise) / (h * (2 - eta * h)),
  );
}
// Capitolo «La memoria di una sequenza».
{
  const q = (...args) => quote('memoria', ...args);
  const sigmoid = (x) => 1 / (1 + Math.exp(-x));
  const entropy = (p) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  // Coda della gaussiana, per somma dei trapezi.
  const tail = (z) =>
    sum(range(20000).map((i) => Math.exp(-((z + (i + 0.5) / 2000) ** 2) / 2))) /
    2000 /
    Math.sqrt(2 * Math.PI);
  assert.ok(tail(Math.sqrt(10)) < 1e-3);
  q(100 * tail(Math.sqrt(5)), 1);
  q(Math.floor(1000 / (4 * Math.log(1000) + 2 * Math.log(100))), 0);
  q(2 * 0.138 * (1 - entropy(0.016)), 2);
  // L'energia del quadro diminuisce a ogni cambiamento, su un quadro di dodici lampade.
  const memories = [0b101101001011, 0b011100110101, 0b110010101110].map((code) =>
    range(12).map((i) => ((code >> i) & 1 ? 1 : -1)),
  );
  const wire = range(12).map((i) =>
    range(12).map((j) => (i === j ? 0 : sum(memories.map((x) => x[i] * x[j])))),
  );
  const energy = (x) => -sum(x.map((a, i) => a * sum(x.map((b, j) => wire[i][j] * b)))) / 2;
  for (const code of range(4096)) {
    const x = range(12).map((i) => ((code >> i) & 1 ? 1 : -1));
    for (const i of range(12)) {
      const signal = sum(x.map((b, j) => wire[i][j] * b)),
        before = energy(x);
      if (signal * x[i] < 0) {
        x[i] = -x[i];
        near(energy(x) - before, -2 * Math.abs(signal));
      }
    }
  }
  // Lo stato a un'unità, con il costo del plurale e i fattori del ritorno.
  let h = 1,
    factor = 1;
  for (const t of range(13)) {
    if (t) {
      h = Math.tanh(0.8 * h);
      factor *= 0.8 * (1 - h * h);
    }
    if ([1, 2, 4, 12].includes(t)) q(h, 3);
    if ([0, 1, 2, 4, 12].includes(t)) {
      q(sigmoid(3 * h), 3);
      q(-Math.log2(sigmoid(3 * h)), 3);
    }
    if (t === 4 || t === 12) q(factor, 3);
  }
  q(0.8 ** 4, 3);
  const rest = range(200).reduce((x) => Math.tanh(1.5 * x), 1),
    slope = 1.5 * (1 - rest ** 2);
  q(rest, 3);
  q(slope, 3);
  q(slope ** 4, 3);
  for (const t of [4, 8]) {
    const kept = 0.8 ** (2 * t);
    q(Math.log2(1 + (kept * (1 - 0.64)) / (0.04 * (1 - kept))) / 2, 3);
  }
  q(0.6 ** 6, 3);
  q(1.6 ** 6, 3);
  // Le porte.
  const kept = 0.95 ** 4,
    shown = 0.9 * Math.tanh(kept);
  for (const x of [kept, shown, sigmoid(3 * shown), -Math.log2(sigmoid(3 * shown))]) q(x, 3);
  for (const t of [16, 32]) q(-Math.log(2 ** (1 / t) - 1), 2);
  q(2 ** 16, 0, true);
  q(4 * (2 + 4 + 1), 0);
  q(4 * 4 * (2 + 4 + 1), 0);
  // L'attenzione con tre stati.
  const raised = [1, 0, -1].map((x) => Math.exp(Math.tanh(x))),
    weight = raised.map((x) => x / sum(raised));
  q(raised[0], 3);
  q(raised[2], 3);
  for (const x of weight) q(x, 3);
  q(weight[0] - weight[2], 3);
  q(sigmoid(3 * (weight[0] - weight[2])), 3);
  q(weight[1] / (1 - weight[0]), 3);
  q(weight[2] / (1 - weight[0]), 3);
}
// Capitolo «Neuroni e sequenze».
{
  const q = (...args) => quote('generazione', ...args);
  const sigmoid = (x) => 1 / (1 + Math.exp(-x));
  const entropy = (p) => (p % 1 ? -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) : 0);
  // Le due unità riconoscono la simmetria di ogni striscia fino a dieci cifre.
  for (const m of [1, 2, 3, 4, 5])
    for (const code of range(4 ** m)) {
      const x = range(2 * m).map((k) => (code >> k) & 1),
        s = sum(range(m).map((k) => 2 ** (m - 1 - k) * (x[k] - x[2 * m - 1 - k])));
      assert.equal(
        Math.abs(s) < 0.5,
        x.every((v, k) => v === x[2 * m - 1 - k]),
      );
    }
  // La mattina velata.
  const loss = (w, v) => -Math.log2(sigmoid(v * sigmoid(w * 0.8)));
  const h = sigmoid(0.8),
    delta = (sigmoid(-h) - 1) / Math.LN2,
    [dw, dv] = [-delta * h * (1 - h) * 0.8, delta * h];
  q(delta, 3);
  q(dv, 4);
  q(dw, 4);
  near((loss(1, -0.99) - loss(1, -1.01)) / 0.02, dv, 1e-4);
  q(loss(1, -0.99), 6);
  q(loss(1, -1.01), 6);
  q(loss(1, -1), 3);
  q(loss(1, -1) - 0.8 * (dw ** 2 + dv ** 2), 3);
  q(loss(1 - 0.8 * dw, -1 - 0.8 * dv), 3);
  q(2.79 - 13.74, 2);
  // Le frequenze a lungo andare e i lanci.
  const [a, b] = [7 / 8, 6 / 7],
    rest = b / (a + b);
  let pi = 1;
  for (const t of range(9)) {
    near(pi - rest, (1 - a - b) ** t * (1 - rest));
    pi = (1 - a) * pi + b * (1 - pi);
  }
  q(rest, 3);
  q(1 - a - b, 3);
  q(entropy(a), 3);
  q(entropy(b), 3);
  const rate = rest * entropy(a) + (1 - rest) * entropy(b);
  q(rate, 3);
  q(1000 * rate, 0);
  q(1000 * entropy(0.01), 0);
  // Una e due cifre di memoria sulle stesse venti posizioni delle due strisce.
  const cost = [1, 2].map((size) => {
    const table = {};
    for (const strip of ['010101010101', '000000111111'])
      for (let i = 2; i < 12; i++) (table[strip.slice(i - size, i)] ??= []).push(+strip[i]);
    if (size === 2) {
      for (const context of ['00', '01', '10', '11']) {
        const ones = sum(table[context]);
        const pair = '(' + (table[context].length - ones) + ', ' + ones + ')';
        assert.ok(text.generazione[0].includes(pair + ' dopo ' + context));
        assert.ok(text.generazione[1].includes(pair + ' after ' + context));
      }
    }
    const rows = Object.values(table);
    return (
      sum(rows.map((row) => row.length * entropy(sum(row) / row.length))) /
      sum(rows.map((row) => row.length))
    );
  });
  for (const x of [...cost, cost[0] - cost[1]]) q(x, 3);
}
// Capitolo «Le serie nel tempo».
{
  const q = (...args) => quote('serie', ...args);
  const half = (x) => Math.log2(x) / 2;
  q(1 / (1 - 0.6 ** 2), 4);
  for (const share of [0.2, 0.6]) {
    q(half(1 / (1 - share ** 2)), 3);
    q(half(2 / (1 + share)), 3);
  }
  const window = (100 ** 2 - 1) / 600;
  q(window, 3);
  q(half(window), 3);
  // I due pesi di Yule: correlazioni, smorzamento, periodo e prezzo di un peso.
  const [a, b] = [1.336, -0.65],
    first = a / (1 - b);
  q(first, 3);
  q(a * first + b, 3);
  q(Math.sqrt(-b), 3);
  q((2 * Math.PI) / Math.acos(a / 2 / Math.sqrt(-b)), 2);
  // Il confronto riserva i primi cinque anni ai ritardi, qualunque sia l’ordine.
  const observations = orders[0].errors.length;
  assert.equal(observations, 176 - 5);
  assert.ok(orders.every(({ errors }) => errors.length === observations));
  q(half(observations), 2);
  // La differenza frazionaria: covarianze dalla risposta all'impulso, esponente e misure equivalenti.
  const d = 0.4,
    echo = [1];
  for (const k of range(100)) echo.push((echo[k] * (k + d)) / (k + 1 - d));
  q(echo[1], 3);
  q(echo[100], 3);
  q(100 / (1 + 2 * sum(range(99).map((k) => (1 - (k + 1) / 100) * echo[k + 1]))), 1);
  const small = 0.2,
    answer = [1];
  for (const k of range(400000)) answer.push((answer[k] * (k + small)) / (k + 1));
  near(
    sum(answer.slice(0, -1).map((v, i) => v * answer[i + 1])) / sum(answer.map((v) => v * v)),
    small / (1 - small),
    1e-3,
  );
  q(4 ** 5, 0, true);
  for (const h of [1, 2, 3]) q(half(1 / (1 - 0.36 ** h)), 3);
  q(1 / 1.36, 3);
  q(1 / Math.sqrt(1.36), 3);
  q(half(1.36), 3);
  // Il gradino del Nilo.
  const mean = (list) => sum(list) / list.length,
    spread = (list) => mean(list.map((x) => (x - mean(list)) ** 2));
  const parts = [nile.slice(0, 28), nile.slice(28)],
    share = (0.28 * 0.72 * (mean(parts[0]) - mean(parts[1])) ** 2) / spread(nile);
  q(100 * share, 0);
  const flat = parts.flatMap((list) => list.map((x) => x - mean(list)));
  for (const k of [1, 2, 3]) {
    const own = sum(flat.slice(k).map((x, i) => x * flat[i])) / 100 / spread(flat);
    q(own, 2);
    q(own * (1 - share) + share, 2);
  }
  q(Math.log2(99), 1);
}
// Capitolo «Gli stati nascosti», con il calcolo rifatto su tutte le storie.
{
  const q = (...args) => quote('catena', ...args);
  const [first, moves, signs] = [
    [0.75, 0.25],
    [
      [0.9, 0.1],
      [0.3, 0.7],
    ],
    [0.1, 0.3],
  ];
  const chance = (tape, story) =>
    [...tape].reduce((p, sign, t) => {
      const s = (story >> t) & 1,
        before = (story >> (t - 1)) & 1;
      return p * (t ? moves[before][s] : first[s]) * (sign === '1' ? signs[s] : 1 - signs[s]);
    }, 1);
  const rain = (tape, day) => {
    const all = range(2 ** tape.length).map((story) => [story, chance(tape, story)]);
    return (
      sum(all.filter(([story]) => (story >> day) & 1).map((x) => x[1])) / sum(all.map((x) => x[1]))
    );
  };
  const doubt = (p) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  const tape = '0010111000',
    total = sum(range(1024).map((story) => chance(tape, story)));
  q(-Math.log2(total), 3);
  q(-4 * Math.log2(0.15) - 6 * Math.log2(0.85), 3);
  const smooth = range(10).map((day) => rain(tape, day)),
    online = range(10).map((day) => rain(tape.slice(0, day + 1), day));
  q(100 * smooth[3], 1);
  q(Math.log2(smooth[3] / (1 - smooth[3])) - Math.log2(online[3] / (1 - online[3])), 3);
  q(sum(online.map(doubt)), 3);
  q(sum(smooth.map(doubt)), 3);
  // I due diari, con gli errori attesi e la probabilità di essere esatti.
  const wet = sum([2, 3, 4, 5, 6].map((t) => 2 ** t));
  for (const story of [wet, 0]) {
    q(sum(smooth.map((p, t) => ((story >> t) & 1 ? 1 - p : p))), 2);
    q((100 * chance(tape, story)) / total, 1);
  }
  assert.ok(range(1024).every((story) => chance(tape, story) <= chance(tape, 0)));
  // Covarianza fra scatti e previsione dopo una serie di scatti.
  q(0.2 ** 2 * 0.25 * 0.75 * 0.6, 4);
  let next = 0.25;
  for (const k of range(4)) {
    near(0.1 + 0.2 * next, [0.15, 0.18, 0.2, 0.21][k]);
    next = 0.1 + (0.6 * 0.3 * next) / (0.1 + 0.2 * next);
  }
  q(0.1 + 0.2 * range(200).reduce((x) => 0.1 + (0.18 * x) / (0.1 + 0.2 * x), 0.25), 3);
  // Il Nilo: prove annuali e svantaggio iniziale.
  const { levels, spread, moves: jumps } = tuned(60);
  q((levels[0] - levels[1]) ** 2 / (2 * spread ** 2 * Math.LN2), 1);
  q(jumps[0][1], 3);
  q(-Math.log2(jumps[0][1]), 1);
  q(spread, 0);
}
// Capitolo «La rotta e il rumore».
{
  const q = (...args) => quote('rotta', ...args);
  const half = (x) => Math.log2(x) / 2;
  q(half(5), 3);
  const golden = (1 + Math.sqrt(5)) / 2;
  q(golden, 3);
  q(golden / (golden + 1), 3);
  near(1 / (1 / 4 + 1 / 1), 0.8);
  // Le due vie verso la media mobile danno la stessa correlazione.
  const theta = golden / (golden + 1) - 1;
  near(theta / (1 + theta ** 2), -1 / 3);
  // La navetta: otto letture, quattro minuti di silenzio, una lettura.
  let [p, c, v] = [1, 0, 4];
  const ahead = () => ([p, c, v] = [p + 2 * c + v + 0.09 / 4, c + v + 0.09 / 2, v + 0.09]);
  const listen = () => {
    const total = p + 16,
      gains = [p / total, c / total];
    [p, c, v] = [p * (1 - gains[0]), c * (1 - gains[0]), v - gains[1] * c];
    return gains;
  };
  let gains;
  for (let round = 0; round < 8; round++) {
    ahead();
    gains = listen();
  }
  for (const x of [...gains, p, c, v]) q(x, 3);
  const quiet = p + 8 * c + 16 * v + (0.09 * 4 * 63) / 12;
  for (let round = 0; round < 4; round++) ahead();
  near(p, quiet);
  q(quiet, 2);
  q(Math.sqrt(quiet), 1);
  ahead();
  gains = listen();
  for (const x of gains) q(x, 3);
  q(7.3 * gains[0], 1);
  // Il Nilo a regime e nei vuoti.
  const [drift, error] = [1469, 15099],
    prior = (drift + Math.sqrt(drift ** 2 + 4 * drift * error)) / 2,
    gain = prior / (prior + error),
    calm = (1 - gain) * prior;
  q(gain, 3);
  q(1 / gain, 1);
  q(Math.sqrt(drift), 1);
  q(Math.sqrt(calm), 1);
  q(Math.sqrt(calm + 20 * drift), 0);
  q(Math.sqrt(((calm + 10 * drift) * (calm + 11 * drift)) / (2 * calm + 21 * drift)), 1);
  const mean = (list) => sum(list) / list.length;
  q(0.28 * (mean(nile.slice(0, 28)) - mean(nile.slice(28))), 0);
  q(2 ** 11, 0);
  // Il battello e la campana che gli somiglia di più.
  const at = range(20001).map((i) => (i - 10000) / 1000),
    weight = at.map((x) => Math.exp(-((3.4 - Math.abs(x)) ** 2) / 4.5)),
    wide = Math.sqrt(sum(at.map((x, i) => x * x * weight[i])) / sum(weight));
  q(wide, 2);
  q((100 * sum(weight.filter((_, i) => Math.abs(at[i]) < 1))) / sum(weight), 0);
  q(
    (100 * sum(range(2000).map((i) => Math.exp(-(((i - 999.5) / 1000 / wide) ** 2) / 2)))) /
      1000 /
      wide /
      Math.sqrt(2 * Math.PI),
    0,
  );
  q(3 ** 10, 0, true);
}
// Capitolo «Le strutture nei dati».
{
  const q = (...args) => quote('strutture', ...args);
  const doubt = (p) => (p % 1 ? -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) : 0);
  // Guadagni delle soglie sulle otto schede, con le settanta disposizioni dei nomi.
  const names = [0, 0, 0, 1, 0, 1, 1, 1];
  const gain = (list, cut) => {
    const parts = [list.slice(0, cut), list.slice(cut)];
    return (
      doubt(sum(list) / list.length) -
      sum(parts.map((x) => (x.length * doubt(sum(x) / x.length)) / list.length))
    );
  };
  q(doubt(1 / 5), 3);
  q(doubt(1 / 4), 3);
  q(gain(names, 3), 3);
  q(gain(names, 4), 3);
  q(gain(names.slice(3), 2), 3);
  near(gain(names, 3) + (5 / 8) * gain(names.slice(3), 2) + 2 / 8, 1);
  q(Math.log2(7), 2);
  q(8 * gain(names, 3), 2);
  q(5 * gain(names.slice(3), 2), 2);
  const shuffles = range(256)
    .map((code) => range(8).map((i) => (code >> i) & 1))
    .filter((list) => sum(list) === 4);
  const best = shuffles.map((list) => Math.max(...range(7).map((i) => gain(list, i + 1))));
  assert.equal(shuffles.length, 70);
  q(sum(best) / 70, 3);
  assert.equal(best.filter((g) => g > gain(names, 3) - 1e-9).length, 16);
  q(sum(shuffles.map((list) => gain(list, 4))) / 70, 3);
  // Le sei temperature: scomposizione e partenze.
  const cards = [1, 2, 3, 6, 9, 10],
    mean = (list) => sum(list) / list.length,
    spread = (list) => sum(list.map((x) => (x - mean(list)) ** 2));
  q(spread(cards), 2);
  q(3 * (2 - mean(cards)) ** 2 + 3 * (25 / 3 - mean(cards)) ** 2, 2);
  const settle = (a, b) => {
    const near = cards.filter((x) => Math.abs(x - a) <= Math.abs(x - b)),
      far = cards.filter((x) => !near.includes(x)),
      next = [mean(near), mean(far)];
    return next[0] === a && next[1] === b ? spread(near) + spread(far) : settle(...next);
  };
  const ends = cards.flatMap((a, i) => cards.slice(i + 1).map((b) => settle(a, b)));
  assert.equal(ends.length, 15);
  assert.equal(ends.filter((x) => Math.abs(x - 32 / 3) < 1e-9).length, 9);
  for (const cut of range(5))
    q(spread(cards.slice(0, cut + 1)) + spread(cards.slice(cut + 1)), [0, 1, 2, 1, 1][cut]);
  // Un bit per una campana, la costante di Panter e Dite e il limite.
  q(Math.sqrt(2 / Math.PI), 3);
  q(1 - 2 / Math.PI, 3);
  q(20 * Math.log10(2), 2);
  const step = 0.001,
    root = sum(
      range(40000).map(
        (i) => (Math.exp(-(((i - 20000) * step) ** 2) / 2) / Math.sqrt(2 * Math.PI)) ** (1 / 3),
      ),
    );
  near((root * step) ** 3 / 12, (Math.PI * Math.sqrt(3)) / 2, 1e-6);
  q((Math.PI * Math.sqrt(3)) / 2, 2);
  for (const [bits, digits] of [
    [1, 2],
    [2, 4],
    [3, 4],
  ])
    q(4 ** -bits, digits);
  // Un giro del metodo EM sulle sei temperature.
  const width = 16 / 9,
    cost = (m) =>
      -sum(
        cards.map((x) =>
          Math.log2(
            sum(m.map((c) => Math.exp(-((x - c) ** 2) / 2 / width))) /
              2 /
              Math.sqrt(2 * Math.PI * width),
          ),
        ),
      );
  const start = [2, 25 / 3],
    share = cards.map(
      (x) => 1 / (1 + Math.exp(((x - start[0]) ** 2 - (x - start[1]) ** 2) / 2 / width)),
    ),
    moved = [share, share.map((w) => 1 - w)].map(
      (w) => sum(w.map((v, i) => v * cards[i])) / sum(w),
    );
  for (const m of moved) q(m, 2);
  q(cost(start), 3);
  q(cost(moved), 3);
  q(((6 - 2) ** 2 - (6 - 25 / 3) ** 2) / (2 * width * Math.LN2), 2);
  q(((3 - 25 / 3) ** 2 - 1) / (2 * width * Math.LN2), 2);
  q(100 * (1 - share[3]), 1);
}
// Capitolo «L'apprendimento».
{
  const q = (...args) => quote('apprendimento', ...args);
  const [x, y] = [
    [2, 4, 3, 1],
    [6, 8, 5, 3],
  ];
  /** Minimi quadrati con le potenze da `low` a `high`, per eliminazione. */
  const solve = (xs, ys, low, high) => {
    const powers = range(high - low + 1).map((i) => i + low);
    const rows = powers.map((i) => [
      ...powers.map((j) => sum(xs.map((v) => v ** (i + j)))),
      sum(xs.map((v, k) => v ** i * ys[k])),
    ]);
    for (const i of range(rows.length))
      for (const j of range(rows.length))
        if (i !== j) {
          const ratio = rows[j][i] / rows[i][i];
          rows[j] = rows[j].map((v, k) => v - ratio * rows[i][k]);
        }
    const weights = rows.map((row, i) => row.at(-1) / row[i]);
    return (v) => sum(weights.map((w, i) => w * v ** powers[i]));
  };
  const squares = (rule) => sum(x.map((v, i) => (rule(v) - y[i]) ** 2));
  q(squares(solve(x, y, 1, 1)), 3);
  q(squares(solve(x, y, 0, 1)), 1);
  q(
    squares((v) => 1.8408 * v),
    3,
  );
  // Convalida, escludendo una sera alla volta.
  for (const [low, high, digits] of [
    [1, 1, 2],
    [0, 1, 2],
    [0, 2, 1],
  ])
    q(
      sum(
        x.map((v, i) => {
          const rest = (list) => list.filter((_, j) => j !== i);
          return (solve(rest(x), rest(y), low, high)(v) - y[i]) ** 2;
        }),
      ),
      digits,
    );
  // Curvature della valle.
  const [large, small] = [1, -1].map((s) => 17 + s * Math.sqrt(17 ** 2 - 20));
  q(large, 2);
  q(small, 3);
  q(large / small, 1);
  q(Math.sqrt(100 * 0.055 * 0.945), 2);
  q(Math.floor(100 * Math.sqrt(1.6)) / 100, 2);
  const divergence = (p, r) => p * Math.log2(p / r) + (1 - p) * Math.log2((1 - p) / (1 - r));
  q(divergence(0.8, 0.6), 3);
  q(divergence(0.8, 0.99), 3);
  q(1 / (4 * Math.LN2), 3);
  q(8 * Math.LN2, 2);
  // Regressione logistica sulle ottanta schede, con il metodo di Newton.
  const sigmoid = (z) => 1 / (1 + Math.exp(-z)),
    saved = [20, 18, 18, 16];
  let [a, b] = [0, 0],
    table;
  for (let round = 0; round < 40; round++) {
    const p = saved.map((_, i) => sigmoid(a + b * (i + 1)));
    const slope = [0, 1].map((k) => sum(p.map((v, i) => (20 * v - saved[i]) * (i + 1) ** k)));
    table = [0, 1, 2].map((k) =>
      sum(p.map((v) => 20 * v * (1 - v)).map((v, i) => v * (i + 1) ** k)),
    );
    const det = table[0] * table[2] - table[1] ** 2;
    a -= (table[2] * slope[0] - table[1] * slope[1]) / det;
    b -= (table[0] * slope[1] - table[1] * slope[0]) / det;
  }
  const det = table[0] * table[2] - table[1] ** 2,
    width = Math.sqrt((table[2] - 10 * table[1] + 25 * table[0]) / det);
  q(b, 3);
  for (const i of range(4)) q(sigmoid(a + b * (i + 1)), 3);
  q(Math.sqrt(table[0] / det), 3);
  q(a + 5 * b, 3);
  q(width, 3);
  q(100 * sigmoid(a + 5 * b), 1);
  q(100 * sigmoid(a + 5 * b - width), 0);
  q(100 * sigmoid(a + 5 * b + width), 0);
  q(Math.log2(squares(solve(x, y, 1, 1)) / 3.2) / 2, 3);
  q(2 * Math.log2(squares(solve(x, y, 1, 1)) / 3.2), 3);
}
// Capitolo «Comunicare nel rumore».
{
  const q = (...args) => quote('comunicazione', ...args);
  const H = (p) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  const choose = (n, k) => range(k).reduce((x, i) => (x * (n - i)) / (i + 1), 1);
  const wrong = (n, p, k) => choose(n, k) * p ** k * (1 - p) ** (n - k);
  const odd = (n, p) => (1 - (1 - 2 * p) ** n) / 2;
  for (const n of [1, 5, 8, 13])
    near(odd(n, 0.07), sum(range(n + 1).map((k) => (k % 2 ? wrong(n, 0.07, k) : 0))));
  q(0.99 ** 7, 3);
  q(100 * odd(8, 0.01), 2);
  q(100 * (1 - odd(8, 0.01) - 0.99 ** 8), 2);
  const vote = (n, p) => sum(range(n + 1).map((k) => (2 * k > n ? wrong(n, p, k) : 0)));
  q(vote(3, 0.1), 3);
  q(vote(5, 0.1), 4);
  q(vote(7, 0.1), 4);
  assert.ok(vote(61, 0.1) < 1.2e-15 && vote(59, 0.1) > 1.2e-15);
  for (const n of [3, 5, 7, 9]) assert.ok(vote(n, 0.1) <= (4 * 0.1 * 0.9) ** (n / 2) / 2);
  // Il codice di Hamming con undici cifre, con la sindrome letta come numero.
  const useful = [3, 5, 6, 7, 9, 10, 11];
  const words = range(128).map((code) => {
    const word = Array(12).fill(0);
    useful.forEach((place, i) => (word[place] = (code >> i) & 1));
    for (const check of [1, 2, 4, 8])
      word[check] = sum(range(12).map((i) => (i & check ? word[i] : 0))) % 2;
    return word;
  });
  const syndrome = (word) => word.reduce((s, bit, i) => (bit ? s ^ i : s), 0);
  assert.ok(words.every((word) => syndrome(word) === 0));
  const card = words.find((word) => useful.map((i) => word[i]).join('') === '0101001');
  assert.equal(card.slice(1).join(''), '10001011001');
  assert.equal(syndrome(card.map((bit, i) => (i === 5 ? 1 - bit : bit))), 5);
  const lost = 1 - wrong(11, 0.01, 0) - wrong(11, 0.01, 1);
  q(lost, 4);
  q(vote(3, 0.01), 6);
  q(1 - (1 - vote(3, 0.01)) ** 7, 4);
  q(100 * (1 - lost) ** 9, 1);
  q(H(0.1), 3, false, 'spia');
  q(1 - H(0.1), 3, false, 'spia', [/^\$ bit\b/, /^\$ bits\b/]);
  q(7 / 11, 3);
  q(100 * (1 - (1 - H(0.1)) / (7 / 11)), 1);
  // Codici estratti a caso di cento cifre, con il raggio migliore.
  const chance = Math.min(
    ...range(12).map((radius) => {
      const inside = range(radius + 1);
      return (
        1 -
        sum(inside.map((k) => wrong(100, 0.01, k))) +
        2 ** (700 / 11 - 100) * sum(inside.map((k) => choose(100, k)))
      );
    }),
  );
  q(100 * chance, 2);
  q(1 - 0.2 - H(0.2) / 100, 3);
  // Dieci tratte con due livelli: coda della gaussiana per trapezi.
  const tail =
    sum(range(40000).map((i) => Math.exp(-((Math.sqrt(15) + (i + 0.5) / 5000) ** 2) / 2))) /
    5000 /
    Math.sqrt(2 * Math.PI);
  assert.ok(Math.abs(1 / tail - 18600) < 10);
  const ten = odd(10, tail);
  q(Math.round(1 / ten), 0, true);
  q(Math.round(2000 * (1 - H(ten))), 0, true);
  q(Math.round(1000 * Math.log2(2.5)), 0, true);
  q(1.380649e-2 * 300 * Math.LN2, 2);
  q(10 * Math.log10(Math.LN2), 2);
  const start = -Math.log2(99),
    copy = Math.log2(9),
    back = (w) => 100 / (1 + 2 ** -w);
  q(start, 2);
  q(copy, 2);
  q(start + 3 * copy, 3);
  q(start + copy, 3);
  q(back(start + 3 * copy), 1);
  q(back(start + copy), 1);
  q(-start / copy, 2);
  q(100 / 21, 1);
}
// Capitolo «Comprimere le strutture».
{
  const q = (...args) => quote('compressione', ...args);
  const H = (p) => (p % 1 ? -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) : 0);
  const choose = (n, k) => range(k).reduce((x, i) => (x * (n - i)) / (i + 1), 1);
  q(H(0.432), 3);
  q(0.432 * H(0.128) + 0.568 * H(0.663), 3);
  for (const n of range(40).map((x) => x + 1))
    for (const k of range(n + 1)) {
      const count = Math.log2(choose(n, k));
      assert.ok(count <= n * H(k / n) + 1e-9 && count >= n * H(k / n) - Math.log2(n + 1) - 1e-9);
    }
  q(Math.log2(924), 3);
  q(Math.log2(13), 2);
  // I mesi di Helion-9, con il codice dei tre inizi e i blocchi di Huffman.
  const dry = 0.99 ** 30,
    one = 0.3 * 0.99 ** 29,
    starts = [dry, one, 1 - dry - one],
    length = dry + 7 * one + 32 * starts[2],
    least = 30 * H(0.01);
  // I 31 mesi con al più una pioggia hanno già una parola propria.
  const kraft = 2 ** -1 + 30 * 2 ** -7 + (2 ** 30 - 31) * 2 ** -32;
  near(kraft, 63 / 64 - 31 * 2 ** -32, 1e-12);
  for (const x of [length, least, length - least, -Math.log2(kraft), -Math.log2(dry)]) q(x, 3);
  q(-sum(starts.map((p) => p * Math.log2(p))), 3);
  const huffman = (list) => {
    const heap = [...list];
    let total = 0;
    while (heap.length > 1) {
      heap.sort((a, b) => b - a);
      const pair = heap.pop() + heap.pop();
      total += pair;
      heap.push(pair);
    }
    return total;
  };
  let blocks = [1];
  for (const n of [1, 2, 3, 4]) {
    blocks = blocks.flatMap((p) => starts.map((s) => p * s));
    q(huffman(blocks) / n, 3);
  }
  // Costi dei taccuini con una tacca e con mezza tacca.
  const cost = (strip, mark) => {
    const books = [
      [mark, mark],
      [mark, mark],
    ];
    return [...strip].reduce((bits, digit, i) => {
      if (!i) return 1;
      const book = books[strip[i - 1]],
        p = book[digit] / (book[0] + book[1]);
      book[digit]++;
      return bits - Math.log2(p);
    }, 0);
  };
  const tide = '01'.repeat(6);
  q(cost(tide, 1), 3);
  q(cost('000000111111', 1), 3);
  q(cost('001101100011', 1), 3);
  q(cost(tide, 0.5), 3);
  q(cost('001101100011', 0.5), 3);
  q(cost('01'.repeat(360), 1), 3);
  q(cost('01'.repeat(360), 0.5), 3);
  q(cost('01'.repeat(360), 1) / 720, 3);
  // Mezza tacca: eccedenza al più pari a metà logaritmo più uno, fino a duecento esiti.
  let table = [0];
  for (const n of range(200)) {
    table = range(n + 2).map((k) =>
      k <= n
        ? table[k] - Math.log2((n - k + 0.5) / (n + 1))
        : table[n] - Math.log2((n + 0.5) / (n + 1)),
    );
    for (const [k, bits] of table.entries())
      assert.ok(bits - (n + 1) * H(k / (n + 1)) <= Math.log2(n + 1) / 2 + 1 + 1e-9);
  }
  q(100 * ((5 * Math.LN2 + Math.log(20)) / 100), 1);
  near((13 * Math.LN2 + Math.log(20)) / 12, 1, 1e-3);
}
// Inferenza: il registro del banco, i silenzi, la passerella, le tarature.
{
  const q = (...args) => quote('inferenza', ...args);
  const D = (p, r) => p * Math.log2(p / r) + (1 - p) * Math.log2((1 - p) / (1 - r));
  q((100 * 0.01 * 0.3) / (0.01 * 0.3 + 0.99 * 0.1), 2);
  q(10 * Math.log10(3), 2);
  q(Math.log2(3), 3);
  q(Math.log2(0.9 / 0.7), 3);
  near(12.9 / Math.log10(2), 42.9, 0.05);
  // Guadagno di ciascuna lettura e loro media.
  const click = D(6 / 14, 0.2),
    quiet = D(14 / 86, 0.2);
  q(click, 4);
  q(quiet, 4);
  q(0.14 * click + 0.86 * quiet, 4);
  // Undici silenzi e uno scatto: pesi 7, 27 e 9.
  const e = 0.1,
    s = 0.3,
    weigh = (day) => (day < 12 ? 0.9 ** 10 * (1 - s) * e : 0.9 ** 11 * (day === 12 ? s : e));
  const unit = 0.9 ** 10 * 0.01;
  near(weigh(1) / unit, 7);
  near(weigh(12) / unit, 27);
  near(weigh(20) / unit, 9);
  const days = range(30).map((d) => weigh(d + 1) / unit),
    all = days.reduce((a, b) => a + b);
  near(all, 266, 1e-9);
  q((100 * days[11]) / all, 2);
  q((100 * days.slice(0, 12).reduce((a, b) => a + b)) / all, 2);
  q((100 * 14) / 32, 2);
  q(0.8 * 0.9 + 0.2 * 0.1, 2);
  q(0.1 * 0.9 + 0.9 * 0.1, 2);
  const seen = days.map((w, d) => w * (d === 11 ? 74 : 18)),
    both = seen.reduce((a, b) => a + b);
  near(both, 6300, 1e-9);
  near(
    seen.slice(0, 12).reduce((a, b) => a + b),
    3384,
    1e-9,
  );
  q((100 * 3384) / 6300, 2);
  // I delegati chiedono la data esatta. Il Consiglio chiedeva se fosse già piovuto.
  near(seen[11], 1998);
  const remaining = (weights, total) =>
    -sum(weights.map((x) => (x / total) * Math.log2(x / total)));
  for (const lang of ['it', 'en']) {
    const readChapter = (path) => readFileSync(`content/chapters/${path}/${lang}.html`, 'utf8');
    const printed = (n, k) =>
      n.toLocaleString(lang, {
        useGrouping: 'always',
        minimumFractionDigits: k,
        maximumFractionDigits: k,
      });
    const dates = readChapter('assistente');
    for (const x of [seen[11], both]) assert.ok(dates.includes(printed(x, 0)));
    const account = readChapter('curiosita');
    for (const x of [remaining(days, all), remaining(seen, both)])
      assert.ok(account.includes(printed(x, 3)));
  }
  // Conteggio uniforme sul tavolo e densità della taratura.
  const choose = (n, k) => factorial(n) / factorial(k) / factorial(n - k);
  const area = (k, n) => (factorial(k) * factorial(n - k)) / factorial(n + 1);
  for (const n of [1, 3, 7])
    for (const k of range(n + 1)) near(area(k, n) * choose(n, k), 1 / (n + 1), 1e-12);
  near(area(3, 4) / area(2, 3), 3 / 5, 1e-12);
  const spread = (k, n) => {
    const m = (k + 1) / (n + 2);
    near((m * (k + 2)) / (n + 3) - m * m, (m * (1 - m)) / (n + 3), 1e-12);
    return [m, Math.sqrt((m * (1 - m)) / (n + 3))];
  };
  q(spread(6, 20)[0], 3);
  q(spread(6, 20)[1], 3);
  q(spread(6000, 20000)[0], 3);
  q(spread(6000, 20000)[1], 4);
  near(12 * (1 / 3 - 1 / 4 - (1 / 24 - 1 / 64)), 11 / 16, 1e-12);
  // Due relè da riconoscere in cento prove.
  const binomial = (p, k) =>
    range(k).reduce((x, i) => (x * (100 - i)) / (i + 1), 1) * p ** k * (1 - p) ** (100 - k);
  const mistake = (p, r) =>
    50 * range(101).reduce((x, k) => x + Math.min(binomial(p, k), binomial(r, k)), 0);
  const arc = (p, r) => 2 * (Math.asin(Math.sqrt(r)) - Math.asin(Math.sqrt(p)));
  q(0.99 ** 100, 4);
  q(0.94 ** 100, 4);
  q(mistake(0.01, 0.06), 2);
  q(mistake(0.45, 0.5), 2);
  q(Math.PI / 6, 3);
  near(arc(0.25, 0.5), Math.PI / 6, 1e-12);
  for (const [p, r, digits] of [
    [0.01, 0.06, 4],
    [0.45, 0.5, 5],
  ]) {
    q(arc(p, r), 3);
    q(D(p, r), digits);
    // Le due approssimazioni concordano solo al secondo ordine.
    q((r - p) ** 2 / (2 * p * (1 - p) * Math.LN2), digits);
    q(arc(p, r) ** 2 / (2 * Math.LN2), digits);
  }
  // Prova sequenziale: errore sotto un diciannovesimo.
  const goal = Math.log2(19);
  q(goal, 2);
  q(100 / 19, 1);
  q(Math.log2(6), 3);
  q(Math.log2(0.99 / 0.94), 3);
  assert.equal(Math.ceil(goal / Math.log2(0.99 / 0.94)), 57);
  const walk = (p, r, truth) => {
    let live = new Map([[0, 1]]),
      mean = 0,
      drift = 0,
      wrong = 0;
    for (let n = 1; n <= 12000 && live.size; n++) {
      const next = new Map();
      for (const [k, m] of live) {
        for (const [hits, chance] of [
          [k, 1 - truth],
          [k + 1, truth],
        ]) {
          const mass = m * chance,
            w = hits * Math.log2(p / r) + (n - hits) * Math.log2((1 - p) / (1 - r));
          if (Math.abs(w) >= goal) {
            const right = truth === p ? w : -w;
            mean += n * mass;
            drift += right * mass;
            if (right < 0) wrong += mass;
          } else if (mass > 1e-16) next.set(hits, (next.get(hits) ?? 0) + mass);
        }
      }
      live = next;
    }
    return { mean, drift, wrong };
  };
  for (const [p, r] of [
    [0.01, 0.06],
    [0.45, 0.5],
  ]) {
    const first = walk(p, r, p),
      second = walk(p, r, r);
    near(first.drift, first.mean * D(p, r), 1e-6);
    assert.ok(first.wrong < 1 / 19 && second.wrong < 1 / 19);
    q(first.mean, 1);
    q(first.drift, 2);
    q((first.mean + second.mean) / 2, 0);
    q(50 * (first.wrong + second.wrong), 1);
  }
}
// Informazione: calore, domande, magneti, diari, nastro.
{
  const q = (...args) => quote('informazione', ...args);
  const H = (p) => (p % 1 ? -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) : 0);
  const D = (p, r) => p * Math.log2(p / r) + (1 - p) * Math.log2((1 - p) / (1 - r));
  const choose = (n, k) => range(k).reduce((x, i) => (x * (n - i)) / (i + 1), 1);
  const sum = (values) => values.reduce((a, b) => a + b, 0);
  q(12 / 400, 2);
  q(12 / 300, 2);
  q(12 / 300 - 12 / 400, 2);
  near(300 * (12 / 300 - 12 / 400), 12 * (1 - 300 / 400), 1e-12);
  // Media minima delle domande: formula e ricerca esaustiva del costo ottimo.
  const best = [0, 0];
  for (let m = 2; m <= 64; m++)
    best[m] = m + Math.min(...range(m - 1).map((i) => best[i + 1] + best[m - i - 1]));
  for (let m = 1; m <= 64; m++) {
    const k = Math.floor(Math.log2(m));
    near(best[m] / m, k + (2 * (m - 2 ** k)) / m, 1e-12);
  }
  q(best[6] / 6, 3);
  q(Math.log2(6), 3);
  q(Math.log2(100), 3);
  q(Math.log2(200), 3);
  q(H(0.25), 3);
  q(H(0.01), 4);
  // Letture dei quattro magneti.
  const readings = [1, 4, 6, 4, 1].map((x) => x / 16);
  q(-sum(readings.map((p) => p * Math.log2(p))), 3);
  q((8 / 16) * 2 + (6 / 16) * Math.log2(6), 3);
  q(1.380649 * Math.LN2 * 10, 2);
  const inside = sum(range(101).map((k) => (k > 40 && k < 60 ? choose(100, k) : 0)));
  q(100 * (1 - inside / 2 ** 100), 1);
  near(1 / (1 + 1 / 3), 3 / 4, 1e-12);
  // Entropia canonica: derivata uguale a beta, massimo a temperature uguali.
  const levels = [0, 1, 2.5];
  const state = (beta) => {
    const w = levels.map((e) => Math.exp(-beta * e)),
      z = sum(w),
      u = sum(w.map((x, i) => (x * levels[i]) / z));
    return { u, s: beta * u + Math.log(z) };
  };
  for (const beta of [0.2, 0.7, 1.4]) {
    const a = state(beta - 1e-4),
      b = state(beta + 1e-4);
    near((b.s - a.s) / (b.u - a.u), beta, 1e-6);
    assert.ok(b.u < a.u);
  }
  // Varianza della sorpresa e diari tipici.
  const v = 0.01 * 0.99 * Math.log2(99) ** 2;
  q(v, 3);
  q(Math.sqrt(v / 100), 3);
  q(Math.sqrt(v / 36525), 4);
  const bits = (k) => -(k * Math.log2(0.01) + (1000 - k) * Math.log2(0.99));
  const typical = range(1001).filter((k) => Math.abs(bits(k) / 1000 - H(0.01)) < 0.04);
  assert.deepEqual([typical[0], typical.at(-1)], [4, 16]);
  q(100 * sum(typical.map((k) => choose(1000, k) * 2 ** -bits(k))), 1);
  q(Math.log2(sum(typical.map((k) => choose(1000, k)))), 0);
  near(1 / 0.99 ** 1000, 23000, 500);
  q(bits(0), 1);
  q(bits(10), 1);
  q(Math.log2(choose(1000, 10)), 1);
  q(30 * H(0.01), 3);
  q(1 + 30 * (1 - 0.99 ** 30), 3);
  // Linea rumorosa, previsioni e macchina.
  q(1 - H(0.1), 3);
  q(0.01 * 0.9 + 0.99 * 0.1, 3);
  q(H(0.108) - H(0.1), 3);
  q(D(0.01, 0.5), 3);
  q(D(0.5, 0.01), 3);
  const cost = (r, p) => -r * Math.log2(p) - (1 - r) * Math.log2(1 - p);
  const step = (p, r) => {
    const w = Math.log(p / (1 - p)) - (p - r) / Math.LN2;
    return [w, 1 / (1 + Math.exp(-w))];
  };
  q(-step(0.5, 0.25)[0], 3);
  q(100 * step(0.5, 0.25)[1], 2);
  const moved = step(0.01, 0.1)[1];
  q(100 * moved, 2);
  q(cost(0.1, 0.01), 3);
  q(cost(0.1, moved), 3);
  q(cost(0.01, 0.01), 5);
  q(cost(0.01, moved), 5);
  q(cost(0.01, 0.1), 3);
  q(-Math.log2(0.9708), 2);
  // Nastro: cifre lette prima che la risposta sia decisa.
  const reading = range(30).map((day) => {
    const digits = (x) => x.toString(2).padStart(5, '0');
    return range(5).find((i) => {
      const left = range(30).filter((x) => digits(x).startsWith(digits(day).slice(0, i + 1)));
      return new Set(left.map((x) => x < 12)).size === 1;
    });
  });
  assert.deepEqual(
    [0, 1, 2].map((i) => reading.filter((x) => x === i).length),
    [14, 8, 8],
  );
  q(sum(reading.map((i) => i + 1)) / 30, 1);
  q(Math.log2(30), 3);
  q(Math.log2(30 / 4), 3);
  q(H(0.4), 3);
}
// Agire per sapere: la guardiana, la messaggera, i conteggi.
{
  const q = (...args) => quote('curiosita', ...args);
  const H = (p) => (p % 1 ? -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) : 0);
  const D = (p, r) =>
    [
      [p, r],
      [1 - p, 1 - r],
    ].reduce((x, [a, b]) => x + (a && a * Math.log2(a / b)), 0);
  // Credenza sull'umido dopo la lampada: distanza, complessità e spiegazione.
  const miss = (p) => -p * Math.log2(3 / 4) - (1 - p) * Math.log2(1 / 4);
  for (const p of [0, 0.3, 0.5, 0.75, 1]) near(D(p, 0.75) + 1, D(p, 0.5) + miss(p), 1e-12);
  q(D(0.5, 0.75), 3);
  q(1 + D(0.5, 0.75), 3);
  q(D(1, 0.75), 3);
  q(D(0.75, 0.5), 3);
  q(miss(0.75), 3);
  q(Math.log2(7), 3);
  // Lettura e quaderno.
  q(2 * 0.1 * 0.9, 2);
  q(1 - H(0.1), 3);
  q(1 - H(0.18), 3);
  // Stanza: regime, avvicinamento e sorpresa media.
  const damp = (r, days) => range(days).reduce((v) => v * (1 - r) + (1 - v) / 7, 0);
  for (const [r, u] of [
    [1 / 7, 1 / 2],
    [4 / 7, 1 / 5],
    [1, 1 / 8],
  ]) {
    near(damp(r, 400), u, 1e-12);
    if (u !== 1 / 2) q(H(u), 3);
    if (u !== 1 / 8) q(D(u, 1 / 8), 3);
    q(H(u) + D(u, 1 / 8), 3);
  }
  assert.ok(1 / 2 - damp(1 / 7, 14) < 0.005);
  q(Math.log2(8 / 7), 3);
  // Preferenze e scelta della strada.
  for (const w of [8, 1, 1 / 8]) q((100 * w) / 9.125, 1);
  near((8 * 8) / 73, 8 / 9.125, 1e-12);
  near(2 ** 4 / (2 ** 4 + 2 + 2), 0.8, 1e-12);
  // Somma di rischio e ambiguità: due luoghi, osservazione certa o con due errori su cento.
  for (const error of [0, 0.02]) {
    const prefer = [0.7, 0.3],
      see = [
        [1 - error, error],
        [error, 1 - error],
      ],
      out = [0, 1].map((o) => (see[0][o] + see[1][o]) / 2);
    const info = 1 - H(error),
      liked = out[0] * Math.log2(prefer[0]) + out[1] * Math.log2(prefer[1]);
    near(-(info + liked), D(out[0], prefer[0]) + H(error), 1e-12);
  }
  for (const c of [0.5, 3, 7])
    for (const b of [0.6, 0.74, 0.76, 0.9])
      assert.equal(H(b) + c > H(b) + 2 * c * (2 * b - 1), b < 3 / 4);
  q(1 - H(0.02), 3);
  q(H(0.02), 3);
  q(Math.log2(30), 3);
  q(Math.log2(6), 3);
  q(Math.log2(30) + 1, 3);
  // Conteggi: viaggi a vuoto, memoria che si accorcia, novità.
  const journeys = (n) => {
    let k = 0;
    while ((8 + n) / (16 + n + k) > 3 / 4) k++;
    return k;
  };
  for (let n = 16; n < 100; n++) assert.equal(journeys(n), Math.ceil((n - 16) / 3));
  q((32 - 16) / 3, 2);
  assert.equal(Math.ceil(Math.log(4 / 3) / -Math.log(0.9)), 3);
  near(1 / range(2000).reduce((x, i) => x + (0.1 * 0.9 ** i) ** 2, 0), 19, 1e-9);
  const harmonic = (n) => range(n).reduce((x, i) => x + 1 / (i + 1), 0);
  const novelty = (a, b) =>
    H(a / (a + b)) -
    [a, b].reduce((x, y) => x + (y / (a + b)) * (harmonic(a + b) - harmonic(y)), 0) / Math.LN2;
  q(novelty(8, 8), 3);
  q(novelty(24, 8), 3);
  q(1 / (2 * 17 * Math.LN2), 3);
  q(1 / (2 * 33 * Math.LN2), 3);
}
// Esempi numerici dei capitoli dal 10 al 17.
{
  const log = Math.log2,
    mean = (p) => -(3 / 4) * log(p) - (1 / 4) * log(1 - p),
    sigma = (x) => 1 / (1 + Math.exp(-x));
  quote('transformer', -log(0.8), 3);
  quote('transformer', log(0.8 / 0.25), 3);
  quote('assistente', -log(3 / 4), 3);
  quote('assistente', (2 - log(3 / 4)) / 2, 3);
  assert.equal(4 * (1024 + 1024), 8192);
  quote('assistente', 1024 ** 2, 0, true);
  // Otto blocchi di lato 256 con un lessico di 4.096 voci e rete interna quadrupla.
  const parts = [4096 * 256, 8 * 4 * 256 ** 2, 8 * 8 * 256 ** 2],
    whole = parts.reduce((a, b) => a + b);
  for (const part of [...parts, whole]) quote('scala', part, 0, true);
  assert.deepEqual(
    [...parts, whole].map((x) => (2 * x) / 1024 ** 2),
    [2, 4, 8, 14],
  );
  quote('scala', (2 * whole) / (2 * 256 * 8 * 2), 0, true);
  assert.equal(Math.round(0.23 / 0.1), 2);
  quote('gpt', 0.86844, 5);
  near(1.98028 * 0.43854, 0.86844, 2e-5);
  near(Math.exp(7.02793), 1127.69, 0.02);
  quote('gpt', 1127.69 / 1161.65, 5);
  quote('gpt', -log(1127.69 / 1161.65), 3);
  assert.equal(32 * (26 + 16 + 26) + 2 * (4 * 32 ** 2 + 2 * 32 * 64), 18560);
  quote('gpt', 16 * 18560, 0, true);
  quote('testo', log(20), 3);
  const seen = [2132, 703, 352, 226];
  for (const r of [1, 2, 3]) quote('testo', ((r + 1) * seen[r]) / seen[r - 1], 2);
  for (const bits of [15.721, 12.129]) {
    quote('testo', bits / 5, 3);
    quote('testo', 2 ** (bits / 5), 2);
    quote('testo', bits / 25, 3);
  }
  for (const [goal, w] of [
    [1, null],
    [0, null],
    [3 / 4, null],
    [3 / 4, 0.2],
  ]) {
    const slope = (0.5 - goal) / Math.LN2,
      next = w ?? -0.2 * slope;
    quote('strati', slope, 4);
    quote('strati', next, 4);
    quote('strati', mean(sigma(next)), 3);
  }
  quote('strati', Math.log(3), 3);
  quote('strati', mean(3 / 4), 3);
}
function factorial(n) {
  return n ? n * factorial(n - 1) : 1;
}
console.log(
  `Teoria · ${written.length} trattazioni in due lingue, ${formulas} formule a sé confrontate e ${quoted} numeri ricalcolati.`,
);
