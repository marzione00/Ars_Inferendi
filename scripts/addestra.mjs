// Ricrea il modello incluso. Esegui dalla radice con Node.js.
import { writeFileSync } from 'node:fs';
import {
  init,
  blank,
  train,
  valid,
  test,
  update,
  run,
  tokens,
  vocab,
  evaluate,
  random,
} from '../assets/percorso/decoder.js';
import { range } from '../assets/common/numeri.js';
const w = init(),
  adam = { step: 0, m: blank(w), v: blank(w) },
  rand = random(129);
const history = [];
for (let i = 0; i <= 120; i++) {
  if (i % 20 === 0) {
    history.push([i, evaluate(w, train), evaluate(w, valid)]);
    console.log(...history.at(-1));
  }
  if (i < 120)
    update(
      w,
      range(8, () => train[Math.floor(rand() * train.length)]),
      0.006,
      adam,
    );
}
const data = Buffer.alloc(Object.values(w).reduce((n, a) => n + 4 * a.length, 0));
let i = 0;
for (const a of Object.values(w))
  for (const x of a) {
    data.writeFloatLE(x, i);
    i += 4;
  }
writeFileSync(
  new URL('../assets/percorso/pesi.js', import.meta.url),
  '// Generato da scripts/addestra.mjs. Float32 LE, ordine dei parametri di init().\nexport const history=' +
    JSON.stringify(history) +
    ';\nexport const weights="' +
    data.toString('base64') +
    '";\n',
);
console.log(vocab, data.length / 4, evaluate(w, test));
for (const doc of test) {
  const ids = tokens(doc),
    p = run(w, ids.slice(0, -2)).next;
  console.log(doc, p[ids.at(-2)], vocab[p.indexOf(Math.max(...p))]);
}
