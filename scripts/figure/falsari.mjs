// Figure del quaderno sui modelli che generano.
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
  figure,
  dash,
  rust,
  faint,
  decimal,
  axes,
  curve,
} from './tratti.mjs';

const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const bell = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));

// Reti che ordinano. Ogni confronto scambia due valori se il superiore è maggiore.
export const four = [
  [0, 1],
  [2, 3],
  [0, 2],
  [1, 3],
  [1, 2],
];
export const eight = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7],
  [0, 2],
  [1, 3],
  [4, 6],
  [5, 7],
  [1, 2],
  [5, 6],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
  [2, 4],
  [3, 5],
  [1, 2],
  [3, 4],
  [5, 6],
];
export function failures(net, n) {
  let count = 0;
  for (let m = 0; m < 1 << n; m++) {
    const a = series(n, (i) => (m >> i) & 1);
    for (const [i, j] of net) if (a[i] > a[j]) [a[i], a[j]] = [a[j], a[i]];
    if (a.some((v, i) => i && v < a[i - 1])) count++;
  }
  return count;
}
function sorter() {
  const Y = (i) => 50 + 48 * i,
    X = [190, 190, 300, 340, 450];
  const a = [7, 2, 9, 4],
    stops = [a.slice()];
  for (const [i, j] of four) {
    if (a[i] > a[j]) [a[i], a[j]] = [a[j], a[i]];
    stops.push(a.slice());
  }
  const at = (row, x, c) => row.map((v, i) => label(x, Y(i) + 6, v, c, 20)).join('');
  return (
    [0, 1, 2, 3]
      .map((i) =>
        line(
          [
            [130, Y(i)],
            [540, Y(i)],
          ],
          dim,
          1.8,
        ),
      )
      .join('') +
    four
      .map(
        ([i, j], k) =>
          line(
            [
              [X[k], Y(i)],
              [X[k], Y(j)],
            ],
            ice,
            2.6,
          ) +
          node(X[k], Y(i), true, 6) +
          node(X[k], Y(j), true, 6),
      )
      .join('') +
    at(stops[0], 100, amber) +
    at(stops[5], 572, ice) +
    [stops[2], stops[4]]
      .map((row, k) => row.map((v, i) => label([245, 395][k], Y(i) - 8, v, paper, 15)).join(''))
      .join('') +
    label(100, 236, t('Ingresso', 'Input'), amber, 16) +
    label(572, 236, t('In ordine', 'In order'), ice, 16)
  );
}
export const slack = eight.reduce(
  (best, _, i) => {
    const k = failures(
      eight.filter((_, j) => j !== i),
      8,
    );
    return k < best[0] ? [k, i] : best;
  },
  [Infinity],
);
function exam() {
  const X = (n) => 110 + 4.6 * n,
    Y = (p) => 200 - 170 * p,
    pass = (n) => (1 - slack[0] / 256) ** n;
  return (
    axes(110, 200, 470, 184) +
    curve(
      series(101, (n) => [X(n), Y(pass(n))]),
      amber,
    ) +
    [10, 50]
      .map(
        (n) =>
          node(X(n), Y(pass(n)), false, 7) +
          label(X(n) + 48, Y(pass(n)) - 8, decimal((100 * pass(n)).toFixed(1)) + '%', amber, 17),
      )
      .join('') +
    line(
      [
        [X(0), Y(1)],
        [X(1), Y(0)],
        [X(100), Y(0)],
      ],
      ice,
      2.6,
    ) +
    label(X(86), Y(0) - 14, t('Con un avversario', 'With an opponent'), ice, 17) +
    [0, 25, 50, 75, 100].map((n) => label(X(n), 226, n, paper, 16)).join('') +
    [0, 0.5, 1].map((p) => label(74, Y(p) + 6, 100 * p + '%', paper, 16)).join('') +
    label(646, 226, t('Sequenze', 'Sequences'), dim, 16)
  );
}
export const truth = (x) => (bell(x, 2, 1) + bell(x, 8, 1)) / 2;
const total = (f) => series(1201, (i) => f(-5 + i / 60)).reduce((a, b) => a + b, 0) / 60;
export const judge = (x, q) => truth(x) / (truth(x) + q(x));
export const spread = (x) => bell(x, 5, 3.1);
// Costo del generatore davanti al giudice migliore, in bit.
export const fee = (m, s = 1) =>
  total((x) => {
    const q = bell(x, m, s);
    return q < 1e-12
      ? 0
      : -q *
          Math.log2(
            Math.max(
              judge(x, (y) => bell(y, m, s)),
              1e-300,
            ),
          );
  });
export const distance = (m, s) =>
  total((x) => {
    const p = truth(x),
      q = bell(x, m, s),
      u = (p + q) / 2;
    return (
      (p > 1e-300 ? p * Math.log2(p / u) : 0) / 2 + (q > 1e-300 ? q * Math.log2(q / u) : 0) / 2
    );
  });
function expert() {
  const X = (x) => 90 + 50 * x,
    xs = series(141, (i) => -1 + i * 0.0857);
  const P = (v) => 116 - 440 * v,
    D = (v) => 216 - 78 * v;
  return (
    line(
      [
        [X(-0.6), 116],
        [X(10.6), 116],
      ],
      dim,
      1.4,
    ) +
    line(
      [
        [X(-0.6), 216],
        [X(10.6), 216],
      ],
      dim,
      1.4,
    ) +
    line(
      [
        [X(-0.6), D(0.5)],
        [X(10.6), D(0.5)],
      ],
      faint,
      1.6,
      dash,
    ) +
    curve(
      xs.map((x) => [X(x), P(truth(x))]).filter(([x]) => x > X(-0.6) && x < X(10.6)),
      ice,
    ) +
    curve(
      xs.map((x) => [X(x), P(spread(x))]).filter(([x]) => x > X(-0.6) && x < X(10.6)),
      amber,
    ) +
    curve(
      xs.map((x) => [X(x), D(judge(x, spread))]).filter(([x]) => x > X(-0.6) && x < X(10.6)),
      paper,
    ) +
    [2, 5, 8]
      .map(
        (x) =>
          node(X(x), D(judge(x, spread)), x !== 5, 6) +
          label(
            X(x),
            D(judge(x, spread)) + (x === 5 ? -12 : -11),
            decimal((100 * judge(x, spread)).toFixed(x === 5 ? 1 : 0)) + '%',
            x === 5 ? amber : ice,
            15,
          ),
      )
      .join('') +
    label(668, 60, t('Vere', 'Real'), ice, 17) +
    label(668, 92, t('False', 'Fake'), amber, 17) +
    label(668, 184, t('Giudizio', 'Verdict'), paper, 17) +
    [0, 2, 5, 8, 10].map((x) => label(X(x), 238, x + '°', dim, 15)).join('')
  );
}
function valleys() {
  const X = (m) => 110 + 46 * m,
    Y = (v) => 206 - 24 * v,
    ms = series(101, (i) => i / 10);
  return (
    axes(110, 206, 470, 186) +
    curve(
      ms.map((m) => [X(m), Y(fee(m))]).filter(([, y]) => y > 18),
      amber,
    ) +
    [2, 8]
      .map(
        (m) =>
          node(X(m), Y(fee(m)), true, 7) +
          label(X(m), Y(fee(m)) - 16, decimal(fee(m).toFixed(2)), ice, 17),
      )
      .join('') +
    node(X(5), Y(fee(5)), false, 6) +
    label(X(5) + 40, Y(fee(5)) + 4, decimal(fee(5).toFixed(2)), amber, 17) +
    [0, 2, 4, 6, 8, 10].map((m) => label(X(m), 230, m + '°', paper, 16)).join('') +
    [0, 2, 4, 6].map((v) => label(80, Y(v) + 6, v, paper, 16)).join('') +
    label(646, 230, t('Centro', 'Centre'), dim, 16)
  );
}
export function chase(together, steps, eta = 0.1) {
  let a = 1,
    b = 0;
  const path = [[a, b]];
  for (let k = 0; k < steps; k++) {
    if (together) [a, b] = [a - eta * b, b + eta * a];
    else {
      a -= eta * b;
      b += eta * a;
    }
    path.push([a, b]);
  }
  return path;
}
function spiral() {
  return [true, false]
    .map((together, i) => {
      const cx = 190 + 340 * i,
        cy = 112,
        s = 58,
        path = chase(together, 125);
      return (
        line(
          [
            [cx - 125, cy],
            [cx + 125, cy],
          ],
          faint,
          1.2,
        ) +
        line(
          [
            [cx, cy - 100],
            [cx, cy + 100],
          ],
          faint,
          1.2,
        ) +
        curve(
          path.map(([a, b]) => [cx + s * a, cy - s * b]),
          i ? ice : amber,
          2,
        ) +
        node(cx + s, cy, true, 5) +
        node(cx + s * path.at(-1)[0], cy - s * path.at(-1)[1], false, 6) +
        node(cx, cy, true, 4) +
        label(
          cx,
          238,
          i ? t('Uno alla volta', 'One at a time') : t('Insieme', 'Together'),
          i ? ice : amber,
          17,
        )
      );
    })
    .join('');
}
// Decodificatore x = √0,9 z + rumore di varianza 0,1. Il codice esatto ha media √0,9 x e varianza 0,1.
export const cards = [-1.5, -1.1, -0.8, 0.2, 0.9, 1.4];
export const blur = 0.1,
  gain = Math.sqrt(1 - blur);
function clouds() {
  const X = (z) => 330 + 105 * z;
  const prior = (x) => 200 - 190 * bell(x, 0, 1);
  return (
    line(
      [
        [60, 60],
        [600, 60],
      ],
      dim,
      1.4,
    ) +
    cards.map((x) => node(X(gain * x), 60, false, 6)).join('') +
    line(
      [
        [60, 200],
        [600, 200],
      ],
      dim,
      1.4,
    ) +
    curve(
      series(101, (i) => {
        const z = -2.5 + i / 20;
        return [X(z), prior(z)];
      }),
      faint,
      1.8,
      dash,
    ) +
    cards
      .map((x) =>
        curve(
          series(41, (i) => {
            const z = gain * x + (i - 20) * 0.05;
            return [X(z), 200 - 60 * bell(z, gain * x, Math.sqrt(blur)) * 0.8];
          }),
          ice,
          1.8,
        ),
      )
      .join('') +
    label(660, 66, t('Punti', 'Points'), amber, 17) +
    label(660, 190, t('Nuvole', 'Clouds'), ice, 17) +
    label(196, 112, t('Riferimento', 'Reference'), dim, 16) +
    [-2, -1, 0, 1, 2].map((z) => label(X(z), 226, decimal(z), paper, 16)).join('')
  );
}
export const rebuild = (v, x = 1.5) =>
  ((x - gain * gain * x) ** 2 + (1 - blur) * v) / (2 * blur * Math.LN2);
export const rate = (v, x = 1.5) => ((gain * x) ** 2 + v - 1 - Math.log(v)) / (2 * Math.LN2);
function width() {
  const X = (v) => 110 + (470 * Math.log10(v / 0.01)) / 2,
    Y = (c) => 204 - 26 * c,
    vs = series(81, (i) => 0.01 * 10 ** (i / 40));
  const wave = (f, c) =>
    curve(
      vs.map((v) => [X(v), Y(f(v))]).filter(([, y]) => y > 18),
      c,
    );
  return (
    axes(110, 204, 480, 186) +
    wave(rebuild, amber) +
    wave(rate, ice) +
    wave((v) => rebuild(v) + rate(v), paper) +
    node(X(blur), Y(rebuild(blur) + rate(blur)), true, 7) +
    label(X(blur), Y(rebuild(blur) + rate(blur)) - 16, decimal(blur), paper, 17) +
    label(650, 56, t('Somma', 'Sum'), paper, 17) +
    label(650, 90, t('Ricostruzione', 'Rebuilding'), amber, 17) +
    label(650, 124, t('Codice', 'Code'), ice, 17) +
    [0.01, 0.1, 1].map((v) => label(X(v), 230, decimal(v), paper, 16)).join('') +
    [0, 2, 4, 6].map((c) => label(80, Y(c) + 6, c, paper, 16)).join('')
  );
}
// Sessanta passi di nebbia. Le due stazioni stanno a −1 e +1, con scarto 1/3. La temperatura è 5 + 3x.
export const steps = 60,
  own = 1 / 3;
const beta = series(steps, (i) => 0.001 + (0.179 * i) / (steps - 1));
export const kept = beta.reduce((a, b) => [...a, a.at(-1) * (1 - b)], [1]);
export const fog = (x, A) => {
  const v = Math.sqrt(A * own * own + 1 - A);
  return (bell(x, -Math.sqrt(A), v) + bell(x, Math.sqrt(A), v)) / 2;
};
export function origin(x, A) {
  const v = A * own * own + 1 - A,
    r = Math.sqrt(A);
  const w = [-1, 1].map((m) => Math.exp(-((x - r * m) ** 2) / (2 * v)));
  return [-1, 1].reduce(
    (s, m, i) => s + (w[i] / (w[0] + w[1])) * (m + ((r * own * own) / v) * (x - r * m)),
    0,
  );
}
function mist() {
  return [0, 20, 35, 60]
    .map((k, i) => {
      const cx = 110 + 168 * i,
        A = kept[k];
      return (
        line(
          [
            [cx - 74, 190],
            [cx + 74, 190],
          ],
          dim,
          1.4,
        ) +
        curve(
          series(91, (j) => {
            const x = -3 + j / 15;
            return [cx + 24 * x, 190 - 250 * fog(x, A)];
          }),
          i ? (i === 3 ? amber : paper) : ice,
        ) +
        label(
          cx,
          220,
          k ? k + t(' passi', ' steps') : t('Schede', 'Cards'),
          i ? (i === 3 ? amber : paper) : ice,
          16,
        ) +
        label(
          cx,
          240,
          'ᾱ = ' + decimal(A < 0.01 ? A.toFixed(3) : A < 1 ? A.toFixed(2) : 1),
          dim,
          14,
        )
      );
    })
    .join('');
}
function hunch() {
  const X = (x) => 320 + 85 * x,
    Y = (v) => 112 - 62 * v;
  return (
    axes(80, 206, 480, 188) +
    [-1, 1]
      .map((v) =>
        line(
          [
            [80, Y(v)],
            [560, Y(v)],
          ],
          faint,
          1.6,
          dash,
        ),
      )
      .join('') +
    [
      [10, ice],
      [30, paper],
      [50, amber],
    ]
      .map(([k, c]) =>
        curve(
          series(113, (i) => {
            const x = -2.8 + i / 20;
            return [X(x), Y(origin(x, kept[k]))];
          }).filter(([, y]) => y > 16 && y < 206),
          c,
        ),
      )
      .join('') +
    label(640, 60, t('Dopo 10 passi', 'After 10 steps'), ice, 16) +
    label(640, 92, t('Dopo 30', 'After 30'), paper, 16) +
    label(640, 124, t('Dopo 50', 'After 50'), amber, 16) +
    [-2, -1, 0, 1, 2].map((x) => label(X(x), 230, decimal(x), paper, 16)).join('') +
    [-1, 0, 1].map((v) => label(56, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
export function descend(count, seed = 2020) {
  const rand = random(seed),
    normal = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  return series(count, () => {
    let x = normal();
    const path = [x];
    for (let k = steps; k > 0; k--) {
      const [A, B, b] = [kept[k], kept[k - 1], beta[k - 1]];
      x =
        ((Math.sqrt(B) * b) / (1 - A)) * origin(x, A) +
        ((Math.sqrt(1 - b) * (1 - B)) / (1 - A)) * x +
        (k > 1 ? Math.sqrt((b * (1 - B)) / (1 - A)) * normal() : 0);
      path.push(x);
    }
    return path;
  });
}
function rewind() {
  const X = (k) => 96 + 7.6 * k,
    Y = (x) => 112 - 34 * x,
    paths = descend(26);
  return (
    paths
      .map((p) =>
        curve(
          p.map((x, k) => [X(k), Y(Math.max(-2.7, Math.min(2.7, x)))]),
          p.at(-1) > 0 ? ice : amber,
          1.2,
          'opacity="0.75"',
        ),
      )
      .join('') +
    paths.map((p) => node(X(60), Y(p.at(-1)), p.at(-1) > 0, 4)).join('') +
    line(
      [
        [96, 214],
        [560, 214],
      ],
      dim,
      1.4,
    ) +
    [60, 40, 20, 0].map((k) => label(X(60 - k), 236, k, paper, 16)).join('') +
    [-1, 1].map((v) => label(606, Y(v) + 6, 5 + 3 * v + '°', v > 0 ? ice : amber, 18)).join('') +
    label(646, 236, t('Passi residui', 'Steps left'), dim, 14)
  );
}

export const forgers = {
  comparatori: figure(
    t(
      'Quattro fili con cinque confronti mettono in ordine 7, 2, 9 e 4.',
      'Four wires with five comparisons put 7, 2, 9 and 4 in order.',
    ),
    t(
      'Una rete che ordina quattro numeri con cinque confronti. Ogni tratto verticale confronta due fili e porta in alto il minore. Il risultato è giusto per qualunque ingresso.',
      'A network that sorts four numbers with five comparisons. Every vertical stroke compares two wires and brings the smaller to the top. The result is right for any input.',
    ),
    sorter,
  ),
  esame: figure(
    t(
      'Una rete difettosa supera dieci sequenze a caso nel 54,7% dei casi e cinquanta nel 4,9%.',
      'A faulty network passes ten random sequences in 54.7% of the cases and fifty in 4.9%.',
    ),
    t(
      'Una rete per otto numeri alla quale manca un confronto sbaglia 15 sequenze di zeri e uni su 256. La curva in ambra è la probabilità che superi un esame di sequenze a caso. Un avversario che le cerchi la scopre al primo colpo.',
      'A network for eight numbers that lacks one comparison gets 15 sequences of zeros and ones wrong out of 256. The amber curve is the probability that it passes an examination of random sequences. An opponent who looks for them finds it out at the first attempt.',
    ),
    exam,
  ),
  perito: figure(
    t(
      'Il giudice migliore dichiara vera al 71% una temperatura di 2 o di 8 gradi e al 3,3% una di 5.',
      'The best judge declares a temperature of 2 or 8 degrees real at 71% and one of 5 at 3.3%.',
    ),
    t(
      'In alto le temperature vere delle due stazioni e quelle di un falsario che usa una campana sola. In basso la probabilità che il giudice migliore assegna all’origine vera.',
      'Above, the real temperatures of the two stations and those of a forger who uses a single bell. Below, the probability that the best judge assigns to the real origin.',
    ),
    expert,
  ),
  avvallamenti: figure(
    t(
      'Il costo del falsario ha due minimi, a 2 e a 8 gradi, separati da una cima a 5.',
      'The cost of the forger has two minima, at 2 and at 8 degrees, separated by a peak at 5.',
    ),
    t(
      'Il costo, in bit, di un falsario che può soltanto spostare una campana larga un grado, davanti al giudice migliore. Ognuna delle due valli imita una stazione e tace dell’altra.',
      'The cost, in bits, of a forger who can only shift a bell one degree wide, before the best judge. Each of the two valleys imitates one station and is silent about the other.',
    ),
    valleys,
  ),
  inseguimento: figure(
    t(
      'Due percorsi attorno all’equilibrio. Le correzioni simultanee si allontanano, quelle alternate girano in tondo.',
      'Two paths around the equilibrium. Simultaneous corrections move away, alternate ones go round in circles.',
    ),
    t(
      'Due giocatori con interessi opposti sul prodotto dei loro numeri, dopo 125 mosse di passo 0,1. L’equilibrio è al centro. Correggendosi insieme se ne allontanano, a turno gli girano attorno.',
      'Two players with opposite interests in the product of their numbers, after 125 moves of step 0.1. The equilibrium is at the centre. When they correct themselves together they move away from it, and when they take turns they circle it.',
    ),
    spiral,
  ),
  nuvole: figure(
    t(
      'Sei codici puntiformi e sei codici a campana sotto la distribuzione di riferimento.',
      'Six point codes and six bell-shaped codes under the reference distribution.',
    ),
    t(
      'In alto sei schede ridotte ciascuna a un punto. In basso ciascuna occupa una campana, e le campane si sovrappongono. Un codice preso a sorte sotto il tratteggio cade quasi sempre vicino a qualche scheda.',
      'Above, six cards each reduced to a point. Below each occupies a bell, and the bells overlap. A code drawn at random under the dashes almost always falls close to some card.',
    ),
    clouds,
  ),
  larghezza: figure(
    t(
      'Il costo di ricostruzione cresce con la larghezza del codice, il costo del codice diminuisce. La somma è minima per varianza 0,1.',
      'The rebuilding cost grows with the width of the code, the cost of the code decreases. The sum is least at variance 0.1.',
    ),
    t(
      'I due costi di una scheda secondo la varianza del suo codice, in bit e a meno di una costante. Un codice stretto ricostruisce bene ed è caro da indicare. La somma è minima dove la varianza vale 0,1.',
      'The two costs of a card by the variance of its code, in bits and up to a constant. A narrow code rebuilds well and is dear to state. The sum is least where the variance is 0.1.',
    ),
    width,
  ),
  nebbia: figure(
    t(
      'Le due campane delle stazioni si allargano e si fondono in una sola dopo sessanta passi.',
      'The two bells of the stations widen and merge into one after sixty steps.',
    ),
    t(
      'Le temperature delle due stazioni mentre vi si aggiunge rumore. Dopo sessanta passi restano indistinguibili da una sola campana, uguale per qualunque archivio.',
      'The temperatures of the two stations as noise is added. After sixty steps they cannot be told from a single bell, the same for any archive.',
    ),
    mist,
  ),
  congettura: figure(
    t(
      'La migliore stima della scheda di partenza passa da −1 a +1, di scatto con poco rumore e con gradualità quando è molto.',
      'The best estimate of the starting card goes from −1 to +1, abruptly with little noise and gradually when there is much.',
    ),
    t(
      'La scheda di partenza che conviene indicare, in media, secondo il valore osservato. Con poco rumore si riconosce una delle due stazioni. Con molto rumore è una via di mezzo che nessuna stazione ha mai spedito.',
      'The starting card that it is best to name, on average, by the value observed. With little noise one of the two stations is recognised. With much noise it is a middle value that no station has ever sent.',
    ),
    hunch,
  ),
  risalita: figure(
    t(
      'Ventisei valori casuali risaliti in sessanta passi finiscono attorno a 2 oppure a 8 gradi.',
      'Twenty-six random values taken back through sixty steps end around 2 or around 8 degrees.',
    ),
    t(
      'Ventisei valori presi dalla sola campana del rumore e riportati indietro in sessanta passi. Ogni passo toglie un poco di rumore e ne rimette di meno. Alla fine sono temperature di una delle due stazioni.',
      'Twenty-six values taken from the noise bell alone and brought back in sixty steps. Every step removes a little noise and puts back less. At the end they are temperatures of one of the two stations.',
    ),
    rewind,
  ),
};
