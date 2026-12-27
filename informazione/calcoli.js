import { archiveDay } from './archivio.js';
import { copy } from '../assets/i18n/calcoli.js';
import { binaryEntropy as entropy, bits as surprise } from '../assets/common/informazione.js';
import { logistic } from '../assets/common/numeri.js';

export { surprise };
export function parts(p) {
  return [p, 1 - p].map((probability) => ({
    probability,
    cost: surprise(probability),
    contribution: probability === 0 ? 0 : probability * surprise(probability),
  }));
}
export function lookup(secret) {
  let lo = 1,
    hi = 8,
    code = '';
  const frames = [{ lo, hi, code }];
  while (lo < hi) {
    const mid = (lo + hi - 1) / 2;
    const right = secret > mid;
    code += right ? '1' : '0';
    if (right) lo = mid + 1;
    else hi = mid;
    frames.push({ lo, hi, mid, right, code });
  }
  return frames;
}

// Una serie riproducibile permette il confronto a parità di estrazioni.
export function draws(seed, n) {
  return Array.from({ length: n }, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  });
}
export function diary(samples, p) {
  const sums = [0],
    rain = [0],
    news = [];
  const two = parts(p);
  for (const u of samples) {
    const wet = u < p;
    const cost = two[wet ? 0 : 1].cost;
    news.push({ wet, cost, u });
    sums.push(sums.at(-1) + cost);
    rain.push(rain.at(-1) + Number(wet));
  }
  return { sums, rain, news, h: entropy(p) };
}
export function month(wet) {
  const raw = '0'.repeat(archiveDay - 1) + (wet ? '1' : '0') + '0'.repeat(30 - archiveDay);
  return { raw, code: wet ? '1' + raw : '0' };
}

// r è la frequenza nel campione, p è il clima e q è la previsione.
// Non sostituire p a r nel gradiente: all'algoritmo è noto solo il campione.
export const rate = 0.25;
export const logit = (q) => Math.log(q / (1 - q));
export const cross = (p, q) =>
  (p === 0 ? 0 : p * surprise(q)) + (p === 1 ? 0 : (1 - p) * surprise(1 - q));
export function model(w, r = rate) {
  const q = logistic(w);
  const loss = cross(r, q);
  const grad = (q - r) / Math.LN2;
  return { q, loss, extra: Math.max(0, loss - entropy(r)), grad, next: w - grad };
}

export const examples = {
  rocca: { name: 'Helion-9', p: 0.01, rain: 1, n: 100, wet: true },
  porto: { name: 'Nereide-7', p: 0.5, rain: 50, n: 100, wet: true },
  quattro: { name: copy.fourDays, p: 0.25, rain: 1, n: 4, wet: true },
  insolito: { name: copy.shortDiary, p: 0.01, rain: 1, n: 10, wet: true },
};
export function observation(data, p, n) {
  if (!n) return null;
  return { name: copy.yourDiary, p, n, rain: data.rain[n], wet: data.news[n - 1].wet };
}
export function machine(sample, w) {
  const { p, n, rain, wet } = sample;
  const r = rain / n;
  const current = model(w, r);
  const { q, next } = current;
  const proposed = logistic(next);
  const h = entropy(p),
    expected = cross(p, q);
  return {
    ...sample,
    ...current,
    r,
    w,
    proposed,
    h,
    expected,
    gap: Math.max(0, expected - h),
    estimated: cross(r, proposed),
    future: cross(p, proposed),
    chance: wet ? q : 1 - q,
    cost: surprise(wet ? q : 1 - q),
  };
}

// Il primo giorno è piovoso, tutti i successivi sono di sole.
export function contest(n) {
  return [0.5, 0.01].map((q) => surprise(q) + (n - 1) * surprise(1 - q));
}

// L'ordine delle cifre identifica quattro siti distinti. Si contano le
// configurazioni prima di calcolare l'informazione fornita dal quadrante.
const photographs = Array.from({ length: 16 }, (_, i) => i.toString(2).padStart(4, '0'));
export function magnetReading(k) {
  const states = photographs.filter((state) => state.split('1').length - 1 === k);
  const probability = states.length / photographs.length;
  return {
    states,
    probability,
    information: surprise(probability),
    remaining: Math.log2(states.length),
  };
}

// Ingresso uniforme e canale binario simmetrico. In questo caso particolare
// la probabilità a posteriori di una cifra corretta coincide con 1 - error.
export function portChannel(error) {
  const residual = entropy(error);
  return { posterior: 1 - error, residual, shared: 1 - residual };
}

// Per i banchi di 4, 20 e 100 siti, aggiorniamo la massa binomiale
// moltiplicando per il rapporto tra coefficienti consecutivi.
export function centralBand(n) {
  let mass = 2 ** -n,
    probability = 0;
  for (let k = 0; k <= n; k++) {
    if (5 * k >= 2 * n && 5 * k <= 3 * n) probability += mass;
    mass *= (n - k) / (k + 1);
  }
  return probability;
}
