import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { notebooks } from '../assets/atlante/indice.js';
import { traces, entropy } from '../assets/experiments.js';
import { remainingCards } from '../assets/common/clues.js';

// Nelle formule cambiano soltanto le etichette e la notazione locale dei decimali.
// Riconosci le coppie della funzione s PRIMA di normalizzare i decimali italiani.
const labels = new Map([
  ['pioggia a Helion-9', 'rain at Helion-9'],
  ['varianza', 'variance'],
  ['stima', 'estimate'],
  ['tutto il nastro', 'whole tape'],
  ['A e B', 'A and B'],
  ['contesto', 'context'],
  ['Nuovo inizio', 'New start'],
  ['Nuova ampiezza', 'New width'],
  ['dati', 'data'],
  ['L totale', 'L(total)'],
  ['errore', 'error'],
  ['completa', 'full'],
  ['ridotta', 'reduced'],
  ['Attenzione', 'Attention'],
  ['prefisso', 'prefix'],
]);
function expressions(html, italian) {
  return Array.from(html.matchAll(/<div class="eq"[^>]*>([\s\S]*?)<\/div>/g), ([, eq]) => {
    let text = eq.replace(/<\/?(?:button|i|em|strong)\b[^>]*>/g, '').trim();
    if (italian) {
      for (const [it, en] of labels) text = text.replaceAll(it, en);
      text = text
        .replace(/(\d)\.(?=\d{3}\b)/g, '$1')
        .replace(/s\(([01]),\s*([01])\)/g, 's($1, $2)')
        .replace(/(\d),(?=\d)/g, '$1.');
    } else text = text.replace(/(\d),(?=\d{3}\b)/g, '$1');
    return text.replace(/\b(bits|bytes)\b/g, (unit) => unit.slice(0, -1)).replace(/\s+/g, '');
  });
}
let matched = 0;
for (const { path } of [...chapters, ...notebooks]) {
  const [it, en] = ['', 'en/'].map((prefix) =>
    readFileSync('dist/' + prefix + path + '/index.html', 'utf8'),
  );
  const original = expressions(it, true);
  assert.ok(original.length, path);
  assert.deepEqual(expressions(en, false), original, path);
  matched += original.length;
}
const scalar = (value) => '<div class="eq">' + value + '</div>';
assert.notDeepEqual(expressions(scalar('s(0,1)'), true), expressions(scalar('s(0.1)'), false));
assert.deepEqual(expressions(scalar('H₂(0,1)'), true), expressions(scalar('H₂(0.1)'), false));

const cards = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
];
for (const x of [true, false])
  for (const y of [true, false]) {
    const { count, on, bits } = remainingCards(cards, { x, y });
    assert.equal(count, 4 / (x ? 2 : 1) / (y ? 2 : 1));
    assert.equal(on, x && y ? 1 : 0.5);
    assert.equal(bits, x && y ? 0 : 1);
  }

// Si verificano le quantità citate nei paragrafi, oltre alle barre rigenerate.
const read = (id, input) => traces[id](input, 1).at(-1).measures;
const round = (n, d = 3) => Number(n.toFixed(d));
assert.equal(read('bayes', 70).posterior, 7 / 16);
assert.equal(read('bayes', 80).posterior, 8 / 14);
for (const p of [10, 50, 90, 100])
  assert.equal(round(read('mutua', p).mutualInformation), round(1 - entropy(p / 100)));
assert.equal(round(-Math.log2(7 / 64)), 3.193);
assert.equal(round(Math.log2(10), 2), 3.32);
const both = read('teste', 0);
const first = read('teste', 1);
assert.ok(first.verbBits > both.verbBits);
assert.equal(round(first.testDelta), -0.041);
assert.equal(round(read('teste', 2).testDelta), 0.497);
for (const [mode, expected] of [
  [0, 1.169],
  [1, 1.508],
]) {
  const steps = traces.addestramento(mode);
  assert.equal(round(steps[0].measures.validation), 1.285);
  assert.equal(round(steps.at(-1).measures.validation), expected);
}
const four = read('quantizzazione', 1),
  two = read('quantizzazione', 2);
assert.equal(four.bytes - two.bytes, 208);
assert.equal(round(two.testDelta - four.testDelta), 0.418);
assert.deepEqual(
  [0, 1, 2].map((i) => round(read('rag', i).correctBits)),
  [0.193, 1, 3],
);
// Un rinvio che nomina un capitolo per posto deve condurre al capitolo che occupa quel posto.
const ordinals = {
  it: 'primo secondo terzo quarto quinto sesto settimo ottavo nono decimo undicesimo dodicesimo tredicesimo',
  en: 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth',
};
let ranked = 0;
for (const [i, { path }] of chapters.entries())
  for (const lang of ['it', 'en']) {
    const html = readFileSync(`content/chapters/${path}/${lang}.html`, 'utf8');
    for (const [, target, words] of html.matchAll(
      /<a href="\.\.\/([a-z]+)\/[^"]*">([^<]*(?:capitolo|chapter)[^<]*)<\/a>/g,
    )) {
      const at = ordinals[lang].split(' ').findIndex((word) => words.includes(word + ' '));
      const place = /precedente|previous/.test(words)
        ? i - 1
        : /prossimo|next/.test(words)
          ? i + 1
          : at;
      assert.doesNotMatch(words, /\d/, path + ' · ' + words);
      if (place < 0) continue;
      assert.equal(chapters[place].path, target, path + ' · ' + lang + ' · ' + words);
      ranked++;
    }
  }
console.log(
  `Revisione · ${ranked} rinvii per posto, ${matched} formule confrontate tra IT ed EN, quattro combinazioni XOR e risultati dei confronti verificati.`,
);
