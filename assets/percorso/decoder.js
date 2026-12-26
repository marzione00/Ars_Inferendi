import { bits } from '../common/informazione.js';
// Decoder causale. Matrici in ordine di riga. Ogni operazione registra il
// proprio aggiunto solo quando si richiede il gradiente. Nessuna libreria esterna.
export const D = 32,
  H = 2,
  L = 2,
  CAP = 16,
  F = 64,
  K = D / H;
const subjects = ['il cane', 'i cani', 'il gatto', 'i gatti'];
const predicates = ['abbaia', 'abbaiano', 'miagola', 'miagolano'];
const links = [
  '',
  'del custode',
  'dei custodi',
  'del vicino',
  'dei vicini',
  'di casa',
  'nel cortile',
  'sotto casa',
  'vicino al cancello',
];
const sentence = (s, t) => [subjects[s], links[t], predicates[s], '.'].filter(Boolean).join(' ');
export const valid = [sentence(2, 2), sentence(3, 1), sentence(0, 8), sentence(1, 7)];
export const test = [sentence(0, 3), sentence(1, 3), sentence(2, 4), sentence(3, 4)];
export const train = subjects
  .flatMap((_, i) => links.map((_, j) => sentence(i, j)))
  .filter((x) => !test.includes(x) && !valid.includes(x));
export const vocab = ['‹via›', '‹?›', ...new Set(train.join(' ').split(' '))];
export const V = vocab.length;
export const words = (s) => s.toLowerCase().match(/[\p{L}\p{M}]+|[^\s]/gu) || [];
export const tokens = (s) => [0, ...words(s).map((t) => Math.max(1, vocab.indexOf(t)))];
export const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
export const sum = (a) => a.reduce((s, x) => s + x, 0);
export const softmax = (a) => {
  const m = Math.max(...a),
    r = Array.from(a, (x) => Math.exp(x - m)),
    z = sum(r);
  return r.map((x) => x / z);
};
export const logistic = (x) => 1 / (1 + Math.exp(-x));
export { bits };
export function random(seed = 42) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const zeros = (n) => new Float64Array(n);
export function init(seed = 71) {
  const rand = random(seed);
  const matrix = (a, b) =>
    Float64Array.from({ length: a * b }, () => (rand() - 0.5) * Math.sqrt(12 / (a + b)));
  const w = { E: matrix(V, D), P: matrix(CAP, D) };
  for (let i = 0; i < L; i++) {
    for (const k of ['Q', 'K', 'V', 'O']) w[k + i] = matrix(D, D);
    w['A' + i] = matrix(D, F);
    w['B' + i] = matrix(F, D);
  }
  w.U = matrix(D, V);
  return w;
}
export function unpack(data) {
  const raw = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
  const dv = new DataView(raw.buffer),
    w = init();
  let i = 0;
  for (const a of Object.values(w))
    for (let j = 0; j < a.length; j++, i += 4) a[j] = dv.getFloat32(i, true);
  if (i !== raw.length) throw Error('Dimensione dei pesi errata');
  return w;
}
export const blank = (w) =>
  Object.fromEntries(Object.entries(w).map(([k, a]) => [k, zeros(a.length)]));
export function run(w, ids, { grad, targets, cache, keepHeads = [1, 1] } = {}) {
  const N = ids.length,
    offset = cache?.length || 0;
  if (!N || N + offset > CAP || ids.some((i) => !(i >= 0 && i < V)))
    throw RangeError('Contesto non valido');
  if (grad && (cache || targets?.length !== N))
    throw Error('Per il gradiente servono tutti i bersagli');
  const ops = [],
    blocks = [];
  const buf = (d = D) => ({ v: zeros(N * d), g: grad ? zeros(N * d) : null });
  const x = buf();
  for (let t = 0; t < N; t++)
    for (let j = 0; j < D; j++) x.v[t * D + j] = w.E[ids[t] * D + j] + w.P[(offset + t) * D + j];
  function linear(a, key, d = D, out = D) {
    const y = buf(out),
      m = w[key];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < d; j++) {
        const v = a.v[i * d + j];
        for (let k = 0; k < out; k++) y.v[i * out + k] += v * m[j * out + k];
      }
    if (grad)
      ops.push(() => {
        const dm = grad[key];
        for (let i = 0; i < N; i++)
          for (let j = 0; j < d; j++) {
            const s = i * d + j;
            let v = 0;
            for (let k = 0; k < out; k++) {
              const g = y.g[i * out + k];
              v += m[j * out + k] * g;
              dm[j * out + k] += a.v[s] * g;
            }
            a.g[s] += v;
          }
      });
    return y;
  }
  function norm(a) {
    const y = buf(),
      inv = zeros(N);
    for (let i = 0; i < N; i++) {
      const p = i * D;
      let mu = 0,
        s = 0;
      for (let j = p; j < p + D; j++) mu += a.v[j] / D;
      for (let j = p; j < p + D; j++) s += (a.v[j] - mu) ** 2 / D;
      inv[i] = 1 / Math.sqrt(s + 1e-5);
      for (let j = p; j < p + D; j++) y.v[j] = (a.v[j] - mu) * inv[i];
    }
    if (grad)
      ops.push(() => {
        for (let i = 0; i < N; i++) {
          const p = i * D;
          let m = 0,
            c = 0;
          for (let j = p; j < p + D; j++) {
            m += y.g[j] / D;
            c += (y.g[j] * y.v[j]) / D;
          }
          for (let j = p; j < p + D; j++) a.g[j] += (y.g[j] - m - c * y.v[j]) * inv[i];
        }
      });
    return y;
  }
  function gelu(a) {
    const y = buf(F),
      s = Math.sqrt(2 / Math.PI),
      b = 0.044715,
      dt = grad ? zeros(N * F) : null;
    for (let j = 0; j < a.v.length; j++) {
      const v = a.v[j],
        t = Math.tanh(s * (v + b * v ** 3));
      y.v[j] = 0.5 * v * (1 + t);
      if (grad) dt[j] = 0.5 * (1 + t + v * (1 - t * t) * s * (1 + 3 * b * v * v));
    }
    if (grad)
      ops.push(() => {
        for (let j = 0; j < y.v.length; j++) a.g[j] += dt[j] * y.g[j];
      });
    return y;
  }
  function add(a, b) {
    const y = buf();
    for (let j = 0; j < y.v.length; j++) y.v[j] = a.v[j] + b.v[j];
    if (grad)
      ops.push(() => {
        for (let j = 0; j < y.v.length; j++) {
          a.g[j] += y.g[j];
          b.g[j] += y.g[j];
        }
      });
    return y;
  }
  function attend(a, l) {
    const q = linear(a, 'Q' + l),
      k = linear(a, 'K' + l),
      v = linear(a, 'V' + l);
    const y = buf(),
      scale = 1 / Math.sqrt(K);
    const join = (prev, now) => {
      if (!prev) return now;
      const both = zeros(prev.length + now.length);
      both.set(prev);
      both.set(now, prev.length);
      return both;
    };
    const ks = join(cache?.[l]?.k, k.v),
      vs = join(cache?.[l]?.v, v.v);
    if (cache) cache[l] = { k: ks, v: vs };
    const att = series(H, (h) =>
      series(N, (i) => {
        const r = i * D + h * K;
        const prob = softmax(
          series(offset + i + 1, (j) => {
            let z = 0;
            for (let u = 0; u < K; u++) z += q.v[r + u] * ks[j * D + h * K + u];
            return z * scale;
          }),
        );
        for (let j = 0; j < prob.length; j++)
          for (let u = 0; u < K; u++) y.v[r + u] += keepHeads[h] * prob[j] * vs[j * D + h * K + u];
        if (grad)
          ops.push(() => {
            const g = zeros(i + 1);
            let avg = 0;
            for (let j = 0; j <= i; j++) {
              const start = j * D + h * K;
              for (let u = 0; u < K; u++) {
                const dy = keepHeads[h] * y.g[r + u];
                g[j] += dy * v.v[start + u];
                v.g[start + u] += prob[j] * dy;
              }
              avg += prob[j] * g[j];
            }
            for (let j = 0; j <= i; j++) {
              const start = j * D + h * K,
                s = prob[j] * (g[j] - avg) * scale;
              for (let u = 0; u < K; u++) {
                q.g[r + u] += s * k.v[start + u];
                k.g[start + u] += s * q.v[r + u];
              }
            }
          });
        return prob;
      }),
    );
    return { mix: linear(y, 'O' + l), att, q: q.v, k: k.v, v: v.v };
  }
  let state = x;
  for (let l = 0; l < L; l++) {
    const n = norm(state),
      { mix, att, q, k, v } = attend(n, l);
    const mid = add(state, mix);
    const wide = gelu(linear(norm(mid), 'A' + l, D, F)),
      ff = linear(wide, 'B' + l, F, D);
    const out = add(mid, ff);
    blocks.push({
      input: state.v,
      n: n.v,
      mix: mix.v,
      mid: mid.v,
      wide: wide.v,
      ff: ff.v,
      out: out.v,
      att,
      q,
      k,
      v,
    });
    state = out;
  }
  if (cache) cache.length = N + offset;
  const final = norm(state),
    logits = linear(final, 'U', D, V);
  const probs = series(N, (i) => softmax(logits.v.subarray(i * V, (i + 1) * V)));
  let loss = 0;
  if (targets)
    for (let i = 0; i < N; i++) {
      loss += bits(probs[i][targets[i]]) / N;
      if (grad)
        for (let j = 0; j < V; j++)
          logits.g[i * V + j] = (probs[i][j] - Number(j === targets[i])) / (N * Math.LN2);
    }
  if (grad) {
    for (let t = ops.length - 1; t >= 0; t--) ops[t]();
    for (let i = 0; i < N; i++)
      for (let j = 0; j < D; j++) {
        grad.E[ids[i] * D + j] += x.g[i * D + j];
        grad.P[i * D + j] += x.g[i * D + j];
      }
  }
  return { blocks, final: final.v, logits: logits.v, probs, next: probs.at(-1), loss };
}
export function evaluate(w, docs, options = {}) {
  let cost = 0,
    n = 0;
  for (const sentence of docs) {
    const ids = tokens(sentence),
      targets = ids.slice(1);
    cost += run(w, ids.slice(0, -1), { ...options, targets }).loss * targets.length;
    n += targets.length;
  }
  return cost / n;
}
export function update(w, batch, eta, adam) {
  const grad = blank(w);
  for (const doc of batch) {
    const t = tokens(doc);
    run(w, t.slice(0, -1), { targets: t.slice(1), grad });
  }
  if (adam) adam.step++;
  for (const key in grad) {
    for (let j = 0; j < w[key].length; j++) {
      let g = grad[key][j] / batch.length;
      if (adam) {
        const { m, v, step } = adam;
        m[key][j] = 0.9 * m[key][j] + 0.1 * g;
        v[key][j] = 0.999 * v[key][j] + 0.001 * g * g;
        g = m[key][j] / (1 - 0.9 ** step) / (Math.sqrt(v[key][j] / (1 - 0.999 ** step)) + 1e-8);
      }
      w[key][j] -= eta * g;
    }
  }
}
export function sample(probs, { temperature = 1, k = V, p = 1 } = {}, draw = 0.42) {
  const scores = probs.map((x) => Math.log(x) / temperature);
  const sorted = softmax(scores)
    .map((v, i) => [i, v])
    .sort((a, b) => b[1] - a[1]);
  let z = 0;
  const keep = sorted.slice(0, k).filter(([, v]) => {
    if (z >= p) return false;
    z += v;
    return true;
  });
  const dist = probs.map(() => 0);
  for (const [i, v] of keep) dist[i] = v / z;
  let u = draw;
  for (const [i] of keep) {
    u -= dist[i];
    if (u < 0) return { dist, id: i };
  }
  return { dist, id: keep.at(-1)[0] };
}
