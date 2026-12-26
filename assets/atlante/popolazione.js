// Popolazione di nastri binari, secondo il capitolo 19 di MacKay. Il merito è il numero degli uni.
import { random } from '../percorso/decoder.js';

const ones = (v) => {
  v -= (v >>> 1) & 0x55555555;
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
  return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
};
export const entropy = (p) =>
  p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
// Bit acquisiti, G log₂(2F/G), quando tutte le posizioni hanno la stessa frequenza di uni.
export const acquired = (F, G) => G * Math.log2((2 * F) / G);

// Ogni generazione produce il doppio dei nastri e ne conserva la metà migliore. Senza merito
// la metà che resta è presa a sorte, e una funzione può sostituire il conteggio degli uni. Quattro figli per coppia quando i nastri si incrociano.
export function evolve({
  size = 1000,
  length = 1000,
  flips = 0,
  cross = false,
  merit = true,
  generations = 100,
  seed = 19,
  every = 1,
  start = 0.5,
}) {
  const rand = random(seed),
    // Si usano i sedici bit alti di due estrazioni, perché quelli bassi hanno periodo breve.
    word = () => ((rand() * 65536) << 16) | (rand() * 65536),
    W = Math.ceil(length / 32),
    rate = flips / length,
    gap = Math.log(1 - rate);
  const mask = new Uint32Array(W).fill(4294967295);
  if (length % 32) mask[W - 1] = 2 ** (length % 32) - 1;
  let parents = new Uint32Array(size * W),
    children = new Uint32Array(2 * size * W);
  if (start === 0.5) parents = parents.map((_, i) => word() & mask[i % W]);
  else
    for (let i = 0; i < size * length; i++)
      if (rand() < start)
        parents[Math.floor(i / length) * W + (i % length >> 5)] |= 1 << (i % length & 31);
  const order = Array.from({ length: size }, (_, i) => i),
    log = [];
  const look = (t) => {
    let total = 0;
    for (const w of parents) total += ones(w);
    let doubt = 0;
    for (let g = 0; g < length; g++) {
      let k = 0;
      for (let i = 0; i < size; i++) k += (parents[i * W + (g >> 5)] >>> (g & 31)) & 1;
      doubt += entropy(k / size);
    }
    const mean = total / size;
    log.push({ t, mean, bits: acquired(mean, length), entropy: doubt, tapes: parents.slice() });
    return mean;
  };
  look(0);
  for (let t = 1; t <= generations; t++) {
    if (cross)
      for (let i = size - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    const rank = new Float64Array(2 * size);
    for (let i = 0; i < 2 * size; i++) {
      const o = i * W;
      if (cross) {
        const q = i >> 2,
          a = order[2 * q] * W,
          b = order[2 * q + 1] * W;
        for (let w = 0; w < W; w++) {
          const r = word();
          children[o + w] = (parents[a + w] & r) | (parents[b + w] & ~r);
        }
      } else for (let w = 0; w < W; w++) children[o + w] = parents[(i >> 1) * W + w];
      if (rate > 0)
        for (let g = Math.floor(Math.log(1 - rand()) / gap); g < length; ) {
          children[o + (g >> 5)] ^= 1 << (g & 31);
          g += 1 + Math.floor(Math.log(1 - rand()) / gap);
        }
      let f = 0;
      if (merit === true) for (let w = 0; w < W; w++) f += ones(children[o + w]);
      else if (merit) f = merit(children, o, W);
      rank[i] = f + rand();
    }
    // I ranghi sono tutti diversi, e basta la soglia che divide le due metà.
    const cut = rank.toSorted()[size],
      next = new Uint32Array(size * W);
    for (let i = 0, k = 0; i < 2 * size; i++)
      if (rank[i] >= cut) next.set(children.subarray(i * W, i * W + W), k++ * W);
    parents = next;
    if (t % every === 0 || t === generations) look(t);
  }
  return log;
}
