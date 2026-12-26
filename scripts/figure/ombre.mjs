// Figure del quaderno sulle proiezioni e sulle miscele.
import { random } from '../../assets/percorso/decoder.js';
import { train } from '../../assets/atlante/modelli.js';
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
  thousands,
  axes,
  curve,
  cell,
} from './tratti.mjs';

const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const sea = [
  [2, 1],
  [1, 2],
  [-1, -2],
  [-2, -1],
];

function gauges() {
  const Y = (v) => 118 - 38 * v;
  const rod = (x, name) =>
    line(
      [
        [x, 30],
        [x, 206],
      ],
      dim,
      5,
    ) +
    repeat(5, (i) =>
      line(
        [
          [x - 9, Y(i - 2)],
          [x + 9, Y(i - 2)],
        ],
        dim,
        1.4,
      ),
    ) +
    label(x, 234, name, paper, 17);
  return (
    rod(255, t('Molo', 'Quay')) +
    rod(465, t('Diga', 'Breakwater')) +
    repeat(5, (i) => label(212, Y(i - 2) + 6, decimal((i > 2 ? '+' : '') + (i - 2)), dim, 15)) +
    sea
      .map(
        ([a, b], i) =>
          line(
            [
              [255, Y(a)],
              [465, Y(b)],
            ],
            i < 2 ? ice : amber,
            2,
          ) +
          node(255, Y(a), i < 2, 6) +
          node(465, Y(b), i < 2, 6),
      )
      .join('') +
    label(575, 84, t('Alta', 'High'), ice, 17) +
    label(575, 164, t('Bassa', 'Low'), amber, 17)
  );
}
function shadows() {
  return [45, -45]
    .map((angle, side) => {
      const u = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
      const X = (x) => 180 + 360 * side + 40 * x,
        Y = (y) => 110 - 40 * y;
      return (
        line(
          [
            [X(-2.5 * u[0]), Y(-2.5 * u[1])],
            [X(2.5 * u[0]), Y(2.5 * u[1])],
          ],
          amber,
          2.4,
        ) +
        sea
          .map(([a, b]) => {
            const z = a * u[0] + b * u[1];
            return line(
              [
                [X(a), Y(b)],
                [X(z * u[0]), Y(z * u[1])],
              ],
              rust,
              2,
              dash,
            );
          })
          .join('') +
        sea.map(([a, b]) => node(X(a), Y(b), true, 7)).join('') +
        sea
          .map(([a, b]) => {
            const z = a * u[0] + b * u[1];
            return node(X(z * u[0]), Y(z * u[1]), false, 5);
          })
          .join('') +
        label(
          180 + 360 * side,
          234,
          decimal(angle) + '° · ' + (side ? '10%' : '90%'),
          side ? rust : amber,
          18,
        )
      );
    })
    .join('');
}
export const kept = (degrees) => 2.5 + 2 * Math.sin((degrees * Math.PI) / 90);
function turning() {
  const X = (a) => 110 + ((a + 90) * 500) / 180,
    Y = (v) => 196 - 34 * v;
  return (
    axes(110, 196, 500, 176) +
    line(
      [
        [110, Y(5)],
        [610, Y(5)],
      ],
      faint,
      1.6,
      dash,
    ) +
    label(655, Y(5) + 6, t('Totale', 'Total'), dim, 16) +
    curve(
      series(181, (i) => [X(i - 90), Y(kept(i - 90))]),
      ice,
    ) +
    [-45, 45]
      .map(
        (a) =>
          node(X(a), Y(kept(a)), a < 0, 7) +
          label(X(a), Y(kept(a)) + (a > 0 ? 28 : -14), decimal(kept(a)), a > 0 ? amber : ice, 17),
      )
      .join('') +
    [-90, -45, 0, 45, 90].map((a) => label(X(a), 222, decimal(a) + '°', paper, 16)).join('') +
    [0, 2.5, 5].map((v) => label(82, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
function lines() {
  const X = (x) => 235 + 45 * x,
    Y = (y) => 125 - 45 * y;
  const ray = (s, c, w, extra) => {
    const r = Math.min(3.1, 2.55 / s);
    return line(
      [
        [X(-r), Y(-r * s)],
        [X(r), Y(r * s)],
      ],
      c,
      w,
      extra,
    );
  };
  return (
    ray(0.8, ice, 2.2, dash) +
    ray(1.25, rust, 2.2, dash) +
    ray(1, amber, 3) +
    sea.map(([a, b]) => node(X(a), Y(b), true, 7)).join('') +
    label(575, 62, t('Molo dalla diga', 'Quay from breakwater'), rust, 17) +
    label(575, 92, t('Pendenza 1,25', 'Slope 1.25'), rust, 15) +
    label(575, 128, t('Minima distanza, 1', 'Least distance, 1'), amber, 17) +
    label(575, 168, t('Diga dal molo', 'Breakwater from quay'), ice, 17) +
    label(575, 198, t('Pendenza 0,8', 'Slope 0.8'), ice, 15)
  );
}
export const digits = (variance, error = 0.1) => 0.5 * Math.log2(variance / error);
function bill() {
  const w = 92;
  const row = (y, name, values, tone) => {
    let x = 205;
    return (
      label(104, y + 32, name, tone[2], 18) +
      values
        .map((v, i) => {
          const s = cell(x, y, v * w - 3, 50, decimal(v.toFixed(3)), tone[i], 18);
          x += v * w;
          return s;
        })
        .join('') +
      label(x + 34, y + 32, decimal(values.reduce((a, b) => a + b).toFixed(3)), paper, 18)
    );
  };
  return (
    row(45, t('Molo e diga', 'Quay, breakwater'), [digits(2.5), digits(2.5)], [1, 1, ice]) +
    row(140, t('Asse e scarto', 'Axis, remainder'), [digits(4.5), digits(0.5)], [2, 1, amber]) +
    label(360, 226, t('Cifre binarie per marea', 'Binary digits per tide'), dim, 16)
  );
}
function brake() {
  const X = (k) => 96 + 27 * k,
    Y = (v) => 200 - 21.5 * v;
  const size = (on) => train([1, 0], 0.05, on, 16).map(([a, b]) => Math.hypot(a, b));
  const wild = size(false).filter((v) => v <= 8),
    tame = size(true);
  const plot = (values, c, side) =>
    curve(
      values.map((v, k) => [X(k), Y(v)]),
      c,
    ) + values.map((v, k) => node(X(k), Y(v), !side, 4)).join('');
  return (
    axes(96, 200, 460, 180) +
    plot(wild, amber, true) +
    plot(tame, ice, false) +
    label(X(12) + 78, Y(8) + 8, t('Senza freno', 'No brake'), amber, 17) +
    label(X(16) + 78, Y(1) + 6, t('Con il freno', 'With brake'), ice, 17) +
    [0, 4, 8, 12, 16].map((k) => label(X(k), 226, k, paper, 16)).join('') +
    [0, 1, 4, 8].map((v) => label(70, Y(v) + 6, v, paper, 16)).join('')
  );
}
// Mille neuroni leggono maree gaussiane. Dopo 600 cambia la covarianza.
export function drift(runs = 1000, eta = 0.01) {
  const rand = random(1926);
  const normal = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  const factor = (a, b, c) => [Math.sqrt(a), b / Math.sqrt(a), Math.sqrt(c - (b * b) / a)];
  const laws = [factor(2.5, 2, 2.5), factor(2.5, 1, 1)];
  const angles = series(1200, () => new Float64Array(runs));
  for (let r = 0; r < runs; r++) {
    let a = 1,
      b = 0;
    for (let k = 0; k < 1200; k++) {
      const [l, m, n] = laws[Number(k >= 600)],
        p = normal(),
        q = normal();
      const x = l * p,
        z = m * p + n * q,
        y = a * x + b * z;
      [a, b] = [a + eta * y * (x - y * a), b + eta * y * (z - y * b)];
      angles[k][r] = (Math.atan2(b, a) * 180) / Math.PI;
    }
  }
  return angles.map((row) => {
    row.sort();
    return [0.1, 0.5, 0.9].map((p) => row[Math.floor(p * (runs - 1))]);
  });
}
let track;
function compass() {
  track ??= drift();
  const X = (k) => 92 + (k * 520) / 1200,
    Y = (a) => 200 - 3.2 * a;
  const picks = series(121, (i) => (i ? 10 * i - 1 : 0));
  const band = [
    ...picks.map((k) => [X(k), Y(track[k][0])]),
    ...picks.toReversed().map((k) => [X(k), Y(track[k][2])]),
  ];
  return (
    '<path d="M' +
    band.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L') +
    'Z" fill="' +
    ice +
    '" opacity="0.22"/>' +
    axes(92, 200, 520, 180) +
    line(
      [
        [X(0), Y(45)],
        [X(600), Y(45)],
        [X(600), Y(26.565)],
        [X(1200), Y(26.565)],
      ],
      amber,
      2,
      dash,
    ) +
    curve([[X(0), Y(0)], ...picks.map((k) => [X(k), Y(track[k][1])])], ice) +
    [0, 300, 600, 900, 1200].map((k) => label(X(k), 226, thousands(k), paper, 16)).join('') +
    [0, 15, 30, 45].map((a) => label(64, Y(a) + 6, a + '°', paper, 16)).join('') +
    label(668, 226, t('Maree', 'Tides'), dim, 15) +
    label(500, 38, t('La diga si insabbia', 'The breakwater silts up'), amber, 16)
  );
}
export const share = (x) => 1 / (1 + Math.exp(((x - 8) ** 2 - (x - 2) ** 2) / 8));
function slope() {
  const X = (x) => 105 + 50 * x,
    Y = (p) => 196 - 160 * p;
  return (
    axes(105, 196, 510, 176) +
    line(
      [
        [X(0), Y(0)],
        [X(5), Y(0)],
        [X(5), Y(1)],
        [X(10), Y(1)],
      ],
      rust,
      2,
      dash,
    ) +
    curve(
      series(101, (i) => [X(i / 10), Y(share(i / 10))]),
      ice,
    ) +
    [3, 5, 7]
      .map(
        (x) =>
          node(X(x), Y(share(x)), false, 6) +
          label(
            X(x) + (x === 3 ? -6 : 46),
            Y(share(x)) + (x === 7 ? 24 : x === 3 ? -8 : 6),
            decimal(share(x).toFixed(3)),
            amber,
            16,
          ),
      )
      .join('') +
    [0, 2, 4, 6, 8, 10].map((x) => label(X(x), 222, x, paper, 16)).join('') +
    [0, 0.5, 1].map((p) => label(78, Y(p) + 6, decimal(p), paper, 16)).join('') +
    label(655, 222, '°C', dim, 16)
  );
}

// Weldon, mille granchi di Napoli. Rapporto fra fronte e lunghezza, classi di 0,004.
export const crabs = [
  1, 3, 5, 2, 7, 10, 13, 19, 20, 25, 40, 31, 60, 62, 54, 74, 84, 86, 96, 85, 75, 47, 43, 24, 19, 9,
  5, 0, 1,
];
const ratio = crabs.map((_, i) => 0.5815 + 0.004 * i);
const bell = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));
export const height = (x, { q, a, b, s, u }) => q * bell(x, a, s) + (1 - q) * bell(x, b, u);
export const price = (f) =>
  -crabs.reduce((sum, n, i) => sum + n * Math.log2(0.004 * f(ratio[i])), 0) / 1000;
const mean = (w, g) => w.reduce((s, v, i) => s + v * g(i), 0) / w.reduce((s, v) => s + v);
export const single = (() => {
  const m = mean(crabs, (i) => ratio[i]);
  return { m, s: Math.sqrt(mean(crabs, (i) => (ratio[i] - m) ** 2)) };
})();
export function alternate(p, steps, fixed = false) {
  for (let k = 0; k < steps; k++) {
    const r = ratio.map((x) => (p.q * bell(x, p.a, p.s)) / height(x, p));
    const v = crabs.map((n, i) => n * r[i]),
      w = crabs.map((n, i) => n * (1 - r[i]));
    const a = mean(v, (i) => ratio[i]),
      b = mean(w, (i) => ratio[i]);
    p = {
      q: fixed ? p.q : v.reduce((x, y) => x + y) / 1000,
      a,
      b,
      s: Math.sqrt(mean(v, (i) => (ratio[i] - a) ** 2)),
      u: Math.sqrt(mean(w, (i) => (ratio[i] - b) ** 2)),
    };
  }
  return p;
}
export const guess = { q: 0.5, a: 0.63, b: 0.66, s: 0.015, u: 0.015 };
// Le due soluzioni stampate nel 1894, riportate dalle unità di classe ai rapporti.
export const printed = [
  [0.4145, -3.517, 2.49, 4.4685, 3.1154],
  [0.5328, -2.428, 2.769, 4.7702, 2.878],
].map(([q, a, b, s, u]) => ({
  q,
  a: single.m + 0.004 * a,
  b: single.m + 0.004 * b,
  s: 0.004 * s,
  u: 0.004 * u,
}));
let best;
const optimum = () => (best ??= alternate(guess, 5000));
function catchOf() {
  const X = (x) => 90 + (x - 0.5795) * 4700,
    Y = (n) => 204 - 1.75 * n;
  const p = optimum();
  const wave = (f, c, w, extra) =>
    curve(
      series(117, (i) => {
        const x = 0.5795 + 0.001 * i;
        return [X(x), Y(4 * f(x))];
      }),
      c,
      w,
      extra,
    );
  return (
    crabs
      .map((n, i) => rect(X(0.5795 + 0.004 * i) + 1, Y(n), 16.8, 1.75 * n, faint, dim))
      .join('') +
    wave((x) => p.q * bell(x, p.a, p.s), amber, 2.4) +
    wave((x) => (1 - p.q) * bell(x, p.b, p.u), ice, 2.4) +
    wave((x) => height(x, p), paper, 1.6, dash) +
    line(
      [
        [84, 204],
        [642, 204],
      ],
      dim,
      1.4,
    ) +
    [0.58, 0.61, 0.64, 0.67, 0.69].map((x) => label(X(x), 230, decimal(x), paper, 16)).join('') +
    label(215, 92, decimal((100 * p.q).toFixed(1)) + '%', amber, 19) +
    label(585, 92, decimal((100 - 100 * p.q).toFixed(1)) + '%', ice, 19)
  );
}
function valley() {
  const X = (q) => 95 + 700 * (q - 0.15),
    Y = (v) => 192 - 33 * v;
  const floor = price((x) => height(x, optimum()));
  const extra = (p) => 1000 * (price((x) => height(x, p)) - floor);
  const curvePoints = series(27, (i) => {
    const q = 0.2 + 0.02 * i;
    return [X(q), Y(extra(alternate({ ...guess, q }, 1500, true)))];
  });
  return (
    axes(95, 192, 440, 172) +
    curve(
      curvePoints.filter(([, y]) => y > 22),
      ice,
    ) +
    node(X(optimum().q), Y(0), true, 7) +
    printed.map((p) => node(X(p.q), Y(extra(p)), false, 6)).join('') +
    label(615, 84, 'Pearson, 1894', amber, 17) +
    label(615, 118, t('A turno', 'By turns'), ice, 17) +
    [0.2, 0.3, 0.4, 0.5, 0.6, 0.7]
      .map((q) => label(X(q), 220, Math.round(q * 100) + '%', paper, 16))
      .join('') +
    [0, 1, 2, 3, 4, 5].map((v) => label(70, Y(v) + 6, v, paper, 16)).join('') +
    label(615, 220, t('Primo gruppo', 'First group'), dim, 15)
  );
}

export const shades = {
  aste: figure(
    t(
      'Due aste graduate. Ogni marea unisce una lettura al molo e una alla diga, entrambe alte o entrambe basse.',
      'Two graduated rods. Each tide joins a reading at the quay and one at the breakwater, both high or both low.',
    ),
    t(
      'Le quattro maree del registro, in decimetri dal livello medio. Quando sale al molo l’acqua sale anche alla diga, e la seconda lettura ripete in gran parte la prima.',
      'The four tides of the register, in decimetres from the mean level. When the water rises at the quay it rises at the breakwater too, and the second reading largely repeats the first.',
    ),
    gauges,
  ),
  ombre: figure(
    t(
      'Le stesse quattro maree proiettate su due rette perpendicolari fra loro.',
      'The same four tides projected onto two lines perpendicular to each other.',
    ),
    t(
      'Le ombre, in ambra, e ciò che si perde, tratteggiato. A 45° resta il 90% della varianza. A −45° le ombre si affollano attorno alla media e ne resta il 10%.',
      'The shadows, in amber, and what is lost, dashed. At 45° 90% of the variance is left. At −45° the shadows crowd around the mean and 10% is left.',
    ),
    shadows,
  ),
  angolo: figure(
    t(
      'La varianza delle ombre oscilla fra 0,5 a −45° e 4,5 a 45°.',
      'The variance of the shadows swings between 0.5 at −45° and 4.5 at 45°.',
    ),
    t(
      'La varianza delle ombre al ruotare della retta. La distanza dal tratteggio è l’errore quadratico medio di chi ricostruisce le due letture dall’ombra.',
      'The variance of the shadows as the line turns. The distance from the dashes is the mean squared error made in rebuilding the two readings from the shadow.',
    ),
    turning,
  ),
  rette: figure(
    t(
      'Tre rette per le stesse quattro maree, con pendenze 0,8, 1 e 1,25.',
      'Three lines for the same four tides, with slopes 0.8, 1 and 1.25.',
    ),
    t(
      'Chi prevede la diga dal molo misura gli scarti in verticale, chi prevede il molo dalla diga in orizzontale. La retta di Pearson usa le distanze perpendicolari e sta fra le due.',
      'Whoever predicts the breakwater from the quay measures the errors vertically, whoever predicts the quay from the breakwater horizontally. Pearson’s line uses the perpendicular distances and lies between the two.',
    ),
    lines,
  ),
  cambio: figure(
    t(
      'Due aste separate chiedono 4,644 cifre per marea. L’asse e lo scarto ne chiedono 3,907.',
      'Two separate rods need 4.644 digits per tide. The axis and the remainder need 3.907.',
    ),
    t(
      'Le cifre necessarie a trasmettere una marea con un errore quadratico medio di 0,1 per numero, supponendo letture gaussiane. La rotazione ne risparmia 0,737.',
      'The digits needed to send a tide with a mean squared error of 0.1 per number, for Gaussian readings. The rotation saves 0.737 of them.',
    ),
    bill,
  ),
  freno: figure(
    t(
      'Senza freno la lunghezza del peso supera 7,9 dopo dodici maree. Con il freno resta vicina a uno.',
      'Without a brake the length of the weight exceeds 7.9 after twelve tides. With the brake it stays close to one.',
    ),
    t(
      'La lunghezza del vettore dei pesi, marea dopo marea, con passo 0,05. In azzurro la regola di Oja. In ambra la stessa regola senza il termine che dimentica.',
      'The length of the weight vector, tide after tide, with step 0.05. In blue Oja’s rule. In amber the same rule without the forgetting term.',
    ),
    brake,
  ),
  deriva: figure(
    t(
      'La direzione mediana dei neuroni raggiunge 45 gradi, poi scende verso 26,6 quando cambiano le maree.',
      'The median direction of the neurons reaches 45 degrees, then falls towards 26.6 when the tides change.',
    ),
    t(
      'La direzione di mille neuroni che leggono maree simulate, con passo 0,01. La fascia ne contiene otto su dieci. Il tratteggio è l’asse calcolato dalle varianze, che cambia dopo seicento maree.',
      'The direction of a thousand neurons reading simulated tides, with step 0.01. The band contains eight out of ten. The dashes are the axis calculated from the variances, which changes after six hundred tides.',
    ),
    compass,
  ),
  stazioni: figure(
    t(
      'La probabilità della seconda stazione sale con gradualità da zero a uno attorno a cinque gradi.',
      'The probability of the second station rises gradually from zero to one around five degrees.',
    ),
    t(
      'La probabilità che una scheda venga dalla seconda stazione, con centri a 2 e 8 gradi. Il tratteggio è l’assegnazione al centro più vicino, che dichiara la stessa sicurezza a 5,1 e a 9 gradi.',
      'The probability that a card comes from the second station, with centres at 2 and 8 degrees. The dashes are the assignment to the nearest centre, which states the same confidence at 5.1 and at 9 degrees.',
    ),
    slope,
  ),
  granchi: figure(
    t(
      'L’istogramma dei mille granchi e le due campane trovate a turno, con quote del 43,3% e del 56,7%.',
      'The histogram of the thousand crabs and the two bells found in alternation, with shares of 43.3% and 56.7%.',
    ),
    t(
      'Mille granchi di Napoli secondo il rapporto fra la larghezza della fronte e la lunghezza del corpo, nelle classi pubblicate nel 1894. Il tratteggio è la somma delle due campane.',
      'A thousand crabs from Naples by the ratio of forehead breadth to body length, in the classes published in 1894. The dashes are the sum of the two bells.',
    ),
    catchOf,
  ),
  valle: figure(
    t(
      'Il costo in più resta sotto un bit su mille granchi per ogni quota del primo gruppo fra il 30% e il 55%.',
      'The extra cost stays below one bit over a thousand crabs for every share of the first group between 30% and 55%.',
    ),
    t(
      'I bit che si spendono in più, su tutti i mille granchi, fissando la quota del primo gruppo e scegliendo al meglio il resto. In ambra le due soluzioni stampate da Pearson.',
      'The extra bits spent, over all thousand crabs, when the share of the first group is fixed and the rest chosen as well as possible. In amber the two solutions printed by Pearson.',
    ),
    valley,
  ),
};
