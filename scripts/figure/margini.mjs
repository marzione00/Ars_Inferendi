// Figure del quaderno sui margini, sulle foreste e sulle correzioni.
import { random } from '../../assets/percorso/decoder.js';
import {
  ice,
  amber,
  paper,
  dim,
  t,
  line,
  rect,
  label,
  node,
  repeat,
  figure,
  dash,
  rust,
  faint,
  decimal,
  axes,
  curve,
  cell,
} from './tratti.mjs';

const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const sum = (a) => a.reduce((x, y) => x + y, 0);
const logistic = (x) => 1 / (1 + Math.exp(-x));
export const notches = [4, 5, 6, 7, 8, 9, 10, 11];
export const first = [0, 0, 0, 1, 0, 1, 1, 1];
export const second = [0, 0, 0, 0, 1, 1, 1, 1];

// Galton 1907, tavola dei centili da 5 a 95.
export const oxen = [
  1074, 1109, 1126, 1148, 1162, 1174, 1181, 1188, 1197, 1207, 1214, 1219, 1225, 1230, 1236, 1243,
  1254, 1267, 1293,
];
function ox() {
  const X = (w) => 110 + ((w - 1060) * 470) / 250,
    Y = (c) => 200 - 1.7 * c;
  return (
    axes(110, 200, 480, 180) +
    line(
      [
        [X(1198), 200],
        [X(1198), 28],
      ],
      amber,
      2,
      dash,
    ) +
    line(
      [
        [X(1060), Y(50)],
        [X(1207), Y(50)],
      ],
      faint,
      1.6,
      dash,
    ) +
    curve(
      oxen.map((w, i) => [X(w), Y(5 * (i + 1))]),
      ice,
    ) +
    oxen.map((w, i) => node(X(w), Y(5 * (i + 1)), i !== 9, i === 9 ? 7 : 4)).join('') +
    label(X(1198) - 58, 44, '1198', amber, 17) +
    label(X(1207) + 42, Y(50) + 22, '1207', paper, 17) +
    [1100, 1150, 1200, 1250, 1300].map((w) => label(X(w), 226, w, paper, 16)).join('') +
    [0, 25, 50, 75, 100].map((c) => label(76, Y(c) + 6, c + '%', paper, 16)).join('') +
    label(650, 226, t('Libbre', 'Pounds'), dim, 16)
  );
}
// Probabilità che un errore gaussiano di una tacca porti oltre la soglia la scheda più vicina.
const tail = (z) => {
  const n = 4000,
    h = (8 - z) / n;
  return (
    (sum(series(n, (i) => Math.exp(-((z + (i + 0.5) * h) ** 2) / 2))) * h) / Math.sqrt(2 * Math.PI)
  );
};
export const slip = (b) => tail(Math.min(b - 6, 9 - b));
function tremble() {
  const X = (b) => 120 + 150 * (b - 6),
    Y = (p) => 196 - 320 * p;
  const points = series(61, (i) => 6 + i / 20);
  return (
    axes(120, 196, 460, 176) +
    curve(
      points.map((b) => [X(b), Y(slip(b))]),
      ice,
    ) +
    [6.5, 7.5]
      .map(
        (b) =>
          node(X(b), Y(slip(b)), b === 6.5, 7) +
          label(
            X(b) + (b === 6.5 ? 52 : 0),
            Y(slip(b)) + (b === 6.5 ? 0 : -16),
            decimal((100 * slip(b)).toFixed(1)) + '%',
            b === 6.5 ? ice : amber,
            17,
          ),
      )
      .join('') +
    [6, 6.5, 7, 7.5, 8, 8.5, 9].map((b) => label(X(b), 222, decimal(b), paper, 16)).join('') +
    [0, 0.25, 0.5].map((p) => label(84, Y(p) + 6, 100 * p + '%', paper, 16)).join('') +
    label(646, 222, t('Soglia', 'Threshold'), dim, 16)
  );
}
export const hinge = (m) => Math.max(0, 1 - m);
function prices() {
  const X = (m) => 330 + 100 * m,
    Y = (v) => 196 - 52 * v;
  return (
    axes(110, 196, 440, 172) +
    line(
      [
        [X(0), 196],
        [X(0), 30],
      ],
      faint,
      1.6,
      dash,
    ) +
    line(
      [
        [X(-2.2), Y(1)],
        [X(0), Y(1)],
        [X(0), Y(0)],
        [X(2.2), Y(0)],
      ],
      rust,
      2.2,
    ) +
    curve(
      series(45, (i) => {
        const m = -2.2 + i / 10;
        return [X(m), Y(hinge(m))];
      }),
      amber,
    ) +
    curve(
      series(45, (i) => {
        const m = -2.2 + i / 10;
        return [X(m), Y(Math.log2(1 + Math.exp(-m)))];
      }),
      ice,
    ) +
    label(632, 70, t('Cerniera', 'Hinge'), amber, 17) +
    label(632, 106, t('Sorpresa, in bit', 'Surprise, in bits'), ice, 17) +
    label(632, 142, t('Errore', 'Error'), rust, 17) +
    [-2, -1, 0, 1, 2].map((m) => label(X(m), 222, decimal(m), paper, 16)).join('') +
    [0, 1, 2, 3].map((v) => label(84, Y(v) + 6, v, paper, 16)).join('')
  );
}
// Quattordici schede con due misure. La retta è la soluzione a margine massimo.
export const pairs = [
  [
    [3.5, 7.1],
    [2.9, 9.2],
    [4.2, 10.5],
    [5.0, 8.6],
    [5.9, 6.5],
    [4.6, 6.9],
    [3.8, 10.4],
  ],
  [
    [8.9, 6.0],
    [6.3, 5.1],
    [8.5, 4.3],
    [7.1, 5.8],
    [7.8, 6.4],
    [8.0, 2.7],
    [7.7, 4.8],
  ],
];
export const strip = (() => {
  // Tre schede toccano la fascia. (5,9, 6,5) da una parte, (6,3, 5,1) e (7,1, 5,8) dall'altra.
  const [p, q, r] = [pairs[0][4], pairs[1][1], pairs[1][3]];
  const d = [r[0] - q[0], r[1] - q[1]];
  const n = [d[1], -d[0]],
    size = Math.hypot(...n),
    u = n.map((v) => v / size);
  const a = u[0] * q[0] + u[1] * q[1],
    b = u[0] * p[0] + u[1] * p[1];
  return { u, c: (a + b) / 2, half: (a - b) / 2 };
})();
function street() {
  const X = (x) => 60 + 48 * x,
    Y = (y) => 214 - 19 * y;
  const { u, c, half } = strip;
  const wire = (k, color, w, extra) => {
    const y = (x) => (c + k - u[0] * x) / u[1];
    return line(
      [
        [X(4.4), Y(y(4.4))],
        [X(8.9), Y(y(8.9))],
      ],
      color,
      w,
      extra,
    );
  };
  const touch = [pairs[0][4], pairs[1][1], pairs[1][3]];
  return (
    axes(130, 206, 400, 186) +
    wire(0, amber, 2.6) +
    wire(half, dim, 1.6, dash) +
    wire(-half, dim, 1.6, dash) +
    pairs.map((g, k) => g.map(([x, y]) => node(X(x), Y(y), k === 1, 7)).join('')).join('') +
    touch
      .map(
        ([x, y]) =>
          `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="13" fill="none" stroke="${paper}" stroke-width="1.6"/>`,
      )
      .join('') +
    label(624, 70, 'Nereide-7', ice, 17) +
    label(624, 104, 'Helion-9', amber, 17) +
    label(624, 146, t('Tre sostegni', 'Three supports'), paper, 17) +
    label(340, 238, t('Umidità', 'Humidity'), dim, 16) +
    label(92, 26, t('Gradi', 'Degrees'), dim, 16)
  );
}
export const ruined = [1, 2, 10, 11],
  sound = [5, 6, 7];
function bend() {
  const X = (x) => 120 + 36 * x,
    Y = (y) => 200 - 5.8 * y;
  return (
    line(
      [
        [X(0), 200],
        [X(12), 200],
      ],
      dim,
      1.4,
    ) +
    curve(
      series(56, (i) => [X(0.3 + i / 5), Y((0.3 + i / 5 - 6) ** 2)]).filter(([, y]) => y > 40),
      faint,
      1.6,
      dash,
    ) +
    line(
      [
        [X(0), Y(8.5)],
        [X(12), Y(8.5)],
      ],
      amber,
      2.6,
    ) +
    [...ruined, ...sound]
      .map((x) => {
        const y = (x - 6) ** 2,
          good = sound.includes(x);
        return (
          line(
            [
              [X(x), 200],
              [X(x), Y(y)],
            ],
            faint,
            1.2,
            dash,
          ) +
          node(X(x), Y(y), good, 7) +
          label(X(x), 226, x, paper, 16)
        );
      })
      .join('') +
    label(636, 78, t('Guaste', 'Spoilt'), amber, 17) +
    label(636, 192, t('Leggibili', 'Legible'), ice, 17) +
    label(300, 31, '(x − 6)²', dim, 16)
  );
}
export const entropy = (p) =>
  p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
// Le soglie migliori per otto schede contate più volte.
export function thresholds(counts, names = first) {
  let least = Infinity,
    best = [];
  for (let k = 1; k < 8; k++) {
    const side = (from, to) => {
      const n = sum(counts.slice(from, to));
      const y = sum(counts.slice(from, to).map((c, i) => c * names[from + i]));
      return n ? n * entropy(y / n) : 0;
    };
    const cost = side(0, k) + side(k, 8);
    if (cost < least - 1e-12) [least, best] = [cost, [k]];
    else if (Math.abs(cost - least) < 1e-12) best.push(k);
  }
  return best.map((k) => notches[k - 1]);
}
export const sacks = [
  [1, 2, 0, 2, 0, 1, 1, 1],
  [2, 1, 1, 2, 0, 2, 0, 0],
  [0, 0, 4, 0, 2, 1, 0, 1],
];
function draws() {
  return (
    sacks
      .map((counts, r) => {
        const y = 26 + 62 * r,
          b = thresholds(counts);
        return (
          counts
            .map((c, i) =>
              cell(130 + 52 * i, y, 48, 42, c ? '×' + c : '', c ? (first[i] ? 1 : 2) : 3, 17),
            )
            .join('') +
          line(
            [
              [130 + 52 * (b[0] - 3) - 2, y - 6],
              [130 + 52 * (b[0] - 3) - 2, y + 48],
            ],
            paper,
            3,
          ) +
          label(82, y + 27, ['I', 'II', 'III'][r], paper, 18) +
          label(626, y + 27, 'x > ' + b[0], paper, 18)
        );
      })
      .join('') + notches.map((x, i) => label(154 + 52 * i, 228, x, dim, 16)).join('')
  );
}
// Distribuzione esatta della soglia su tutti i modi di estrarre otto schede da otto.
export const lottery = (() => {
  const chance = Object.fromEntries(notches.map((x) => [x, 0]));
  const f = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
  const go = (left, counts) => {
    if (counts.length === 7) {
      const c = [...counts, left];
      const p = c.reduce((q, v) => q / f[v], f[8] / 8 ** 8);
      if (c.some((v, i) => v && first[i]) && c.some((v, i) => v && !first[i])) {
        const b = thresholds(c);
        for (const x of b) chance[x] += p / b.length;
      }
      return;
    }
    for (let v = 0; v <= left; v++) go(left - v, [...counts, v]);
  };
  go(8, []);
  const total = sum(Object.values(chance));
  for (const x of notches) chance[x] /= total;
  return chance;
})();
export const share = (x) => sum(notches.filter((b) => b < x).map((b) => lottery[b]));
function ballot() {
  const X = (x) => 130 + 58 * (x - 4),
    Y = (p) => 200 - 165 * p;
  return (
    axes(104, 200, 476, 182) +
    notches
      .map((b) =>
        lottery[b] > 0
          ? rect(X(b) - 13, Y(lottery[b]), 26, 200 - Y(lottery[b]), '#2d281c', dim)
          : '',
      )
      .join('') +
    curve(
      notches.map((x) => [X(x), Y(share(x))]),
      ice,
    ) +
    notches.map((x, i) => node(X(x), Y(share(x)), first[i] === 1, 6)).join('') +
    label(X(7) - 48, Y(share(7)) - 8, decimal((100 * share(7)).toFixed(1)) + '%', ice, 16) +
    label(X(8) + 48, Y(share(8)) + 14, decimal((100 * share(8)).toFixed(1)) + '%', amber, 16) +
    notches.map((x) => label(X(x), 226, x, paper, 16)).join('') +
    [0, 0.5, 1].map((p) => label(70, Y(p) + 6, 100 * p + '%', paper, 16)).join('') +
    label(640, 226, t('Tacche', 'Notches'), dim, 16)
  );
}
// Sei misure, sessanta schede. Alberi interi su sacchetti, con m misure offerte a ogni domanda.
export function forest(
  offered,
  { size = 60, trees = 64, sets = 60, tests = 400, seed = 1996 } = {},
) {
  const D = 6,
    rand = random(seed);
  const normal = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  const draw = (n) =>
    series(n, () => {
      const x = series(D, normal);
      return { x, y: Number(rand() < logistic(1.5 * sum(x))) };
    });
  const grow = (S) => {
    const ones = sum(S.map((p) => p.y));
    if (!ones || ones === S.length) return Number(ones > 0);
    const pool = series(D, (i) => i);
    for (let i = 0; i < offered; i++) {
      const j = i + Math.floor(rand() * (D - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    let best = [Infinity];
    for (const f of pool.slice(0, offered)) {
      const o = S.toSorted((a, b) => a.x[f] - b.x[f]);
      let left = 0;
      for (let i = 1; i < o.length; i++) {
        left += o[i - 1].y;
        if (o[i].x[f] === o[i - 1].x[f]) continue;
        const right = ones - left,
          k = o.length - i;
        const g = (left * (i - left)) / i + (right * (k - right)) / k;
        if (g < best[0]) best = [g, f, (o[i].x[f] + o[i - 1].x[f]) / 2];
      }
    }
    if (best[0] === Infinity) return Number(2 * ones > S.length);
    const [, f, c] = best;
    return [f, c, grow(S.filter((p) => p.x[f] <= c)), grow(S.filter((p) => p.x[f] > c))];
  };
  const ask = (tree, x) => {
    while (Array.isArray(tree)) tree = tree[x[tree[0]] <= tree[1] ? 2 : 3];
    return tree;
  };
  const errors = new Array(trees).fill(0);
  let agreement = 0,
    floor = 0;
  for (let s = 0; s < sets; s++) {
    const known = draw(size),
      fresh = draw(tests),
      votes = new Array(tests).fill(0);
    floor += sum(fresh.map((p) => Number(sum(p.x) > 0 !== (p.y === 1)))) / tests / sets;
    let before;
    for (let k = 0; k < trees; k++) {
      const tree = grow(series(size, () => known[Math.floor(rand() * size)]));
      const now = fresh.map((p) => ask(tree, p.x));
      if (before)
        agreement += sum(now.map((v, i) => Number(v === before[i]))) / tests / sets / (trees - 1);
      before = now;
      now.forEach((v, i) => (votes[i] += v));
      errors[k] +=
        sum(
          fresh.map((p, i) =>
            2 * votes[i] === k + 1 ? 0.5 : Number(2 * votes[i] > k + 1 !== (p.y === 1)),
          ),
        ) /
        tests /
        sets;
    }
  }
  return { errors, agreement, floor };
}
let grown;
export const woods = () => (grown ??= [forest(6), forest(2)]);
function wood() {
  const X = (k) => 110 + (440 * Math.log2(k)) / 6,
    Y = (e) => 204 - 760 * (e - 0.13);
  const [bags, random2] = woods();
  const path = (o, c) =>
    curve(
      series(64, (i) => [X(i + 1), Y(o.errors[i])]),
      c,
    );
  return (
    axes(110, 204, 450, 184) +
    line(
      [
        [110, Y(bags.floor)],
        [560, Y(bags.floor)],
      ],
      faint,
      1.8,
      dash,
    ) +
    path(bags, amber) +
    path(random2, ice) +
    label(640, Y(bags.errors[63]) - 4, t('Sei misure', 'Six measures'), amber, 16) +
    label(640, Y(random2.errors[63]) + 12, t('Due a caso', 'Two at random'), ice, 16) +
    label(640, Y(bags.floor) + 6, t('Minimo', 'Least'), dim, 16) +
    [1, 2, 4, 8, 16, 32, 64].map((k) => label(X(k), 228, k, paper, 16)).join('') +
    [0.15, 0.2, 0.25, 0.3, 0.35]
      .map((e) => label(76, Y(e) + 6, Math.round(100 * e) + '%', paper, 16))
      .join('')
  );
}
// Le domande successive, con i pesi alla maniera di AdaBoost.
export function reweigh(rounds, names = first) {
  let w = new Array(8).fill(1 / 8);
  const score = new Array(8).fill(0),
    log = [w];
  for (let r = 0; r < rounds; r++) {
    let best = [Infinity];
    for (const s of [1, -1])
      for (let k = 0; k <= 8; k++) {
        const wrong = sum(w.filter((_, i) => s * (i >= k ? 1 : -1) !== 2 * names[i] - 1));
        if (wrong < best[0] - 1e-12) best = [wrong, s, k];
      }
    const [e, s, k] = best,
      a = Math.log((1 - e) / e) / 2;
    w = w.map((v, i) => {
      const h = s * (i >= k ? 1 : -1);
      score[i] += a * h;
      return v * Math.exp(-a * h * (2 * names[i] - 1));
    });
    const z = sum(w);
    w = w.map((v) => v / z);
    log.push(w);
  }
  return { log, score };
}
function weights() {
  const { log } = reweigh(3);
  return [0, 1, 2]
    .map((r) => {
      const x = 60 + 218 * r,
        Y = (v) => 184 - 270 * v;
      return (
        line(
          [
            [x, 184],
            [x + 180, 184],
          ],
          dim,
          1.4,
        ) +
        log[r]
          .map((v, i) =>
            rect(
              x + 4 + 22 * i,
              Y(v),
              17,
              184 - Y(v),
              first[i] ? '#214047' : '#563f21',
              first[i] ? ice : amber,
            ),
          )
          .join('') +
        notches.map((n, i) => label(x + 12 + 22 * i, 204, n, dim, 14)).join('') +
        label(
          x + 90,
          234,
          [
            t('Pesi uguali', 'Equal weights'),
            t('Dopo la prima', 'After the first'),
            t('Dopo la seconda', 'After the second'),
          ][r],
          paper,
          16,
        )
      );
    })
    .join('');
}
// Correzioni a ceppi della perdita logistica. Ogni gruppo riceve la media dei residui.
export function mend(rounds, eta = 1, names = first) {
  let F = new Array(8).fill(0);
  const cost = (Y) => sum(F.map((f, i) => -Math.log2(logistic(Y[i] ? f : -f)))) / 8;
  const wrong = (Y) => sum(F.map((f, i) => Number(f > 0 !== (Y[i] === 1))));
  const log = [
    { F, train: cost(names), test: cost(second), errors: [wrong(names), wrong(second)] },
  ];
  for (let r = 0; r < rounds; r++) {
    const g = F.map((f, i) => names[i] - logistic(f));
    let best = [Infinity];
    for (let k = 1; k < 8; k++) {
      const a = sum(g.slice(0, k)) / k,
        b = sum(g.slice(k)) / (8 - k);
      const rest = sum(g.map((v, i) => (v - (i < k ? a : b)) ** 2));
      if (rest < best[0] - 1e-12) best = [rest, k, a, b];
    }
    const [, k, a, b] = best;
    F = F.map((f, i) => f + eta * (i < k ? a : b));
    log.push({
      F,
      train: cost(names),
      test: cost(second),
      errors: [wrong(names), wrong(second)],
      cut: notches[k - 1],
    });
  }
  return log;
}
function halt() {
  const log = mend(60),
    X = (r) => 110 + 7.6 * r,
    Y = (v) => 200 - 165 * v;
  return (
    axes(110, 200, 470, 180) +
    line(
      [
        [X(15), 200],
        [X(15), 26],
      ],
      faint,
      1.8,
      dash,
    ) +
    curve(
      log.map((o, r) => [X(r), Y(o.test)]),
      amber,
    ) +
    curve(
      log.map((o, r) => [X(r), Y(o.train)]),
      ice,
    ) +
    label(X(15) + 14, 40, '15', dim, 16) +
    label(646, Y(log[60].test) + 4, t('Secondo fascio', 'Second bundle'), amber, 16) +
    label(646, Y(log[60].train) + 4, t('Primo fascio', 'First bundle'), ice, 16) +
    [0, 15, 30, 45, 60].map((r) => label(X(r), 226, r, paper, 16)).join('') +
    [0, 0.5, 1].map((v) => label(80, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}

export const fences = {
  buoi: figure(
    t(
      'La curva dei centili di 787 stime. Quella di mezzo è 1207 libbre, il peso vero 1198.',
      'The centile curve of 787 estimates. The middlemost is 1207 pounds, the true weight 1198.',
    ),
    t(
      'Le stime della gara di Plymouth secondo la tavola di Galton. A ogni peso corrisponde la quota dei biglietti che non lo superano. Il tratteggio in ambra è il peso della carcassa.',
      'The estimates of the Plymouth competition from Galton’s table. To each weight corresponds the share of tickets that do not exceed it. The amber dashes are the weight of the carcass.',
    ),
    ox,
  ),
  tremore: figure(
    t(
      'La probabilità di sbagliare la scheda più esposta è 30,9% con soglia 6,5 e 6,7% con soglia 7,5.',
      'The probability of misjudging the most exposed card is 30.9% at threshold 6.5 and 6.7% at threshold 7.5.',
    ),
    t(
      'La probabilità che un errore dell’igrometro porti dalla parte sbagliata la scheda più vicina alla soglia. L’errore segue una campana di Gauss con scarto tipico di una tacca.',
      'The probability that an error of the hygrometer takes the card nearest to the threshold to the wrong side. The error follows a bell of Gauss with a typical deviation of one notch.',
    ),
    tremble,
  ),
  cerniera: figure(
    t(
      'Tre costi in funzione del margine. L’errore è un gradino, la cerniera scende a zero in uno, la sorpresa resta positiva.',
      'Three costs as functions of the margin. The error is a step, the hinge falls to zero at one, the surprise stays positive.',
    ),
    t(
      'Il costo di una scheda secondo la sua distanza dal confine, con il segno. A destra dello zero la risposta è giusta. La cerniera smette di farsi pagare oltre il bordo della fascia, la sorpresa mai.',
      'The cost of a card by its signed distance from the boundary. To the right of zero the answer is right. The hinge stops charging beyond the edge of the band, the surprise never does.',
    ),
    prices,
  ),
  strada: figure(
    t(
      'Due gruppi di schede separati da una retta con una fascia vuota. Tre schede ne toccano i bordi.',
      'Two groups of cards separated by a line with an empty band. Three cards touch its edges.',
    ),
    t(
      'Quattordici schede con umidità e temperatura, e la fascia vuota più larga che le separi. Le tre cerchiate la determinano. Le altre undici si potrebbero togliere senza spostarla.',
      'Fourteen cards with humidity and temperature, and the widest empty band that separates them. The three circled cards determine it. The other eleven could be removed without moving it.',
    ),
    street,
  ),
  arco: figure(
    t(
      'Sette schede su una parabola. Una retta orizzontale separa le tre leggibili dalle quattro guaste.',
      'Seven cards on a parabola. A horizontal line separates the three legible ones from the four spoilt ones.',
    ),
    t(
      'Le schede conservate a 1, 2, 10 e 11 tacche si sono guastate, quelle a 5, 6 e 7 sono leggibili. Sull’asse nessuna soglia le separa. Aggiungendo il quadrato della distanza dal centro basta una retta.',
      'The cards kept at 1, 2, 10 and 11 notches are spoilt, those at 5, 6 and 7 are legible. On the axis no threshold separates them. With the square of the distance from the centre added a line is enough.',
    ),
    bend,
  ),
  sacchi: figure(
    t(
      'Tre sacchetti di otto schede estratte con reimmissione danno le soglie 5, 6 e 8.',
      'Three sacks of eight cards drawn with replacement give thresholds 5, 6 and 8.',
    ),
    t(
      'Tre sacchetti di otto schede estratte dal primo fascio, rimettendo ogni volta la scheda al suo posto. In ambra Helion-9, in azzurro Nereide-7. Ogni sacchetto sceglie una soglia diversa.',
      'Three sacks of eight cards drawn from the first bundle, the card being put back each time. In amber Helion-9, in blue Nereide-7. Each sack chooses a different threshold.',
    ),
    draws,
  ),
  scrutinio: figure(
    t(
      'La quota di voti per Nereide-7 sale da zero a uno fra quattro e undici tacche, e vale quasi metà a sette e a otto.',
      'The share of votes for Nereide-7 rises from zero to one between four and eleven notches, and is almost one half at seven and eight.',
    ),
    t(
      'Le barre sono le probabilità delle soglie su tutti i sacchetti possibili. I punti sono la quota di voti per Nereide-7 a ogni umidità. Sulle due schede contese la foresta resta divisa.',
      'The bars are the probabilities of the thresholds over all possible sacks. The dots are the share of votes for Nereide-7 at each humidity. On the two disputed cards the forest stays divided.',
    ),
    ballot,
  ),
  bosco: figure(
    t(
      'Con sessantaquattro alberi l’errore scende da circa un terzo a un quarto. La foresta con due misure a caso arriva più in basso.',
      'With sixty-four trees the error falls from about a third to a quarter. The forest with two random measures goes lower.',
    ),
    t(
      'L’errore su schede nuove secondo il numero degli alberi, in media su sessanta fasci simulati con sei misure per scheda. Il tratteggio è l’errore di chi conoscesse la legge vera.',
      'The error on new cards by the number of trees, on average over sixty simulated bundles with six measures per card. The dashes are the error of anyone who knew the true law.',
    ),
    wood,
  ),
  cartellini: figure(
    t(
      'I pesi delle otto schede. Dopo la prima domanda la scheda con otto tacche vale metà del totale, dopo la seconda quella con sette.',
      'The weights of the eight cards. After the first question the card with eight notches is worth half the total, after the second the one with seven.',
    ),
    t(
      'I pesi delle otto schede, in quota del totale. Dopo ogni domanda le schede sbagliate vengono portate, insieme, a valere quanto tutte le altre.',
      'The weights of the eight cards, as shares of the total. After every question the misjudged cards are brought, together, to weigh as much as all the others.',
    ),
    weights,
  ),
  arresto: figure(
    t(
      'Il costo sul primo fascio scende sempre. Sul secondo è minimo dopo quindici correzioni e poi risale.',
      'The cost on the first bundle keeps falling. On the second it is least after fifteen corrections and then rises.',
    ),
    t(
      'Il costo in bit per scheda, correzione dopo correzione. Le prime quindici non distinguono le schede con sette e otto tacche e valgono per entrambi i fasci. Dalla sedicesima si imparano i nomi del primo.',
      'The cost in bits per card, correction after correction. The first fifteen do not tell apart the cards with seven and eight notches, and hold for both bundles. From the sixteenth on the names of the first are learned.',
    ),
    halt,
  ),
};
