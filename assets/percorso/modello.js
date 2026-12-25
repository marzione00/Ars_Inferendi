import { copy } from '../i18n/modello.js';
import { unpack, tokens, run, vocab, series, V, D, sample } from './decoder.js';
import { weights } from './pesi.js';
export const w = unpack(weights);
export const prompt = 'il cane del vicino';
export const choices = [
  prompt,
  'i cani del vicino',
  'il gatto dei vicini',
  'i gatti dei vicini',
  'il cane dei vicini del vicino',
];
export const rank = (a) => a.map((v, i) => [v, i]).sort(([x], [y]) => y - x);
export const best = (a) => rank(a)[0][1];
export const at = (a, n = D) => a.slice(-n);
export const strategies = [
  { k: 1 },
  { temperature: 0.65 },
  { temperature: 1.6 },
  { k: 3 },
  { p: 0.9 },
];
export const methods = [
  copy.maximum,
  copy.temperature065,
  copy.temperature16,
  'Top-k · 3',
  'Top-p · 90%',
];
export function inspect(input, method = 0, draw = 0.42) {
  const ids = tokens(input).slice(-16);
  const a = run(w, ids),
    p = a.next;
  const { dist, id } = sample(p, strategies[method], draw);
  return {
    ...a,
    ids,
    p,
    dist,
    id,
    word: vocab[id],
    labels: ids.map((i) => vocab[i]),
    z: at(a.logits, V),
  };
}
