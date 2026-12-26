// Figure del nono capitolo. I conteggi sono rifatti qui, le prove ripetute sono riportate come dati.
import {
  ice,
  amber,
  paper,
  ink,
  sea,
  bronze,
  dim,
  t,
  line,
  repeat,
  rect,
  label,
  node,
  link,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';
const rust = '#d19573';
const faint = '#4a3b22';
const decimal = (value) => t(String(value).replace('.', ','), String(value)).replace('-', '−');
const cards = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];
const axes = (x, y, w, h) =>
  line(
    [
      [x, y - h],
      [x, y],
      [x + w, y],
    ],
    dim,
    1.4,
  );

// Correzioni di Rosenblatt. La spia è accesa se ax + by + c è almeno zero.
export function corrections(table, rounds) {
  const w = [0, 0, 0],
    out = [];
  for (let r = 0; r < rounds; r++)
    cards.forEach(([x, y], i) => {
      const wrong = table[i] - Number(w[0] * x + w[1] * y + w[2] >= 0);
      [x, y, 1].forEach((v, k) => (w[k] += wrong * v));
      out.push(wrong !== 0);
    });
  return out;
}
// Tabelle di due ingressi ottenute da una sola somma pesata.
export const separable = (table) => {
  const [a, b, c, d] = table;
  return !(a === d && b === c && a !== b);
};

function perceptron() {
  let s = '';
  const units = [44, 84, 124, 164, 204];
  s += repeat(100, (i) =>
    rect(42 + 13 * (i % 10), 60 + 13 * Math.floor(i / 10), 10, 10, i % 7 === 3 ? sea : ink, dim),
  );
  // Collegamenti estratti una volta per tutte, solo illustrativi.
  const ties = [
    [1, 0],
    [4, 2],
    [2, 1],
    [6, 0],
    [8, 3],
    [3, 4],
    [9, 1],
    [5, 3],
    [7, 4],
    [0, 2],
  ];
  s += ties
    .map(([row, to]) =>
      line(
        [
          [174, 65 + 13 * row],
          [286, units[to]],
        ],
        dim,
        1.1,
      ),
    )
    .join('');
  units.forEach((y, i) => {
    const a = [-0.7, 0.4, 1.1, -0.2, 0.8][i];
    s +=
      node(294, y, true, 8) +
      link(306, 352, y, dim) +
      node(376, y, false, 14) +
      line(
        [
          [376, y],
          [376 + 13 * Math.sin(a), y - 13 * Math.cos(a)],
        ],
        paper,
        2.4,
      ) +
      line(
        [
          [394, y],
          [560, 124],
        ],
        ice,
        1.2,
      );
  });
  return (
    s +
    node(574, 124, true, 15) +
    label(107, 218, t('400 fotocellule', '400 photocells'), paper, 17) +
    label(230, 34, t('A caso', 'At random'), dim, 16) +
    label(452, 34, t('512 motori', '512 motors'), amber, 17) +
    label(630, 118, t('Risposta', 'Response'), ice, 17)
  );
}

function rounds() {
  const rows = [
    [t('Almeno una alta', 'At least one high'), [0, 1, 1, 1]],
    [t('Una sola alta', 'Only one high'), [0, 1, 1, 0]],
  ];
  return (
    rows
      .map(([name, table], j) => {
        const y = 62 + 92 * j;
        return (
          label(116, y + 24, name, paper, 17) +
          corrections(table, 6)
            .map((wrong, i) =>
              rect(
                222 + 18 * i + 7 * Math.floor(i / 4),
                y,
                15,
                36,
                wrong ? bronze : sea,
                wrong ? amber : ice,
              ),
            )
            .join('')
        );
      })
      .join('') +
    repeat(6, (i) => label(256 + 79 * i, 40, i + 1, dim, 16)) +
    label(116, 40, t('Giro', 'Round'), dim, 16) +
    rect(236, 220, 16, 14, bronze, amber) +
    label(318, 233, t('Corretta', 'Corrected'), amber, 16) +
    rect(424, 220, 16, 14, sea, ice) +
    label(506, 233, t('Già giusta', 'Already right'), ice, 16)
  );
}

function sixteen() {
  return repeat(16, (n) => {
    const table = [n & 1, (n >> 1) & 1, (n >> 2) & 1, (n >> 3) & 1],
      ok = separable(table),
      x = 62 + 80 * (n % 8),
      y = 34 + 106 * Math.floor(n / 8);
    return (
      rect(x - 12, y - 12, 60, 60, ink, ok ? dim : rust) +
      cards.map(([a, b], i) => node(x + 36 * a, y + 36 - 36 * b, table[i] === 1, 7)).join('') +
      (ok
        ? ''
        : line(
            [
              [x - 12, y + 66],
              [x + 48, y + 66],
            ],
            rust,
            4,
          ))
    );
  });
}

const counts = [
  [1, 4, 4],
  [2, 14, 16],
  [3, 104, 256],
  [4, 1882, 65536],
];
function share() {
  const n = (v) => t(v.toLocaleString('de-DE'), v.toLocaleString('en-US'));
  return (
    counts
      .map(([k, ok, all], i) => {
        const y = 48 + 46 * i,
          w = 330;
        return (
          label(80, y + 6, k, paper, 20) +
          rect(140, y - 14, w, 28, ink, dim) +
          rect(140, y - 14, Math.max(4, (w * ok) / all), 28, sea, ice) +
          label(580, y + 6, n(ok) + ' / ' + n(all), i > 1 ? amber : paper, 18)
        );
      })
      .join('') + label(80, 226, t('Leve', 'Levers'), dim, 16)
  );
}

function fold() {
  const X = (x) => 92 + 130 * x,
    Y = (y) => 190 - 130 * y,
    U = (x) => 452 + 130 * x;
  return (
    axes(92, 190, 172, 166) +
    axes(452, 190, 172, 166) +
    cards.map(([x, y]) => node(X(x), Y(y), x !== y, 11)).join('') +
    link(302, 396, 116) +
    label(349, 100, 'ReLU', amber, 17) +
    line(
      [
        [U(-0.1), Y(0.62)],
        [U(0.62), Y(-0.1)],
      ],
      paper,
      2.2,
      dash,
    ) +
    node(U(0), Y(0), false, 14) +
    node(U(0), Y(0), false, 8) +
    node(U(1), Y(0), true, 11) +
    node(U(0), Y(1), true, 11) +
    label(276, 214, 'x', paper, 18) +
    label(72, 40, 'y', paper, 18) +
    label(636, 214, 'h₁', paper, 18) +
    label(428, 40, 'h₂', paper, 18) +
    label(U(0), 222, t('Due schede', 'Two cards'), amber, 16)
  );
}

// Mille partenze per ogni caso, ventimila correzioni sul gruppo.
const starts = [
  [1, 0, 0],
  [2, 780, 241],
  [3, 985, 506],
  [4, 999, 681],
  [8, 1000, 956],
];
function trials() {
  const H = (v) => (150 * v) / 1000;
  return (
    line(
      [
        [70, 196],
        [560, 196],
      ],
      dim,
      1.4,
    ) +
    starts
      .map(([h, sig, rel], i) => {
        const x = 84 + 96 * i;
        return (
          rect(x, 196 - H(sig), 34, Math.max(H(sig), 0.5), sea, ice) +
          rect(x + 38, 196 - H(rel), 34, Math.max(H(rel), 0.5), bronze, amber) +
          label(x + 17, 188 - H(sig), sig, ice, 14) +
          label(x + 55, 188 - H(rel), rel, amber, 14) +
          label(x + 36, 220, h, paper, 18)
        );
      })
      .join('') +
    label(636, 86, t('Sigmoide', 'Sigmoid'), ice, 18) +
    label(636, 116, 'ReLU', amber, 18) +
    label(628, 220, t('Unità', 'Units'), dim, 16)
  );
}

function verbs() {
  const names = ['abbaia', 'abbaiano', 'dorme'],
    rows = [
      ['0', '0', '0', [1, 1, 1]],
      ['ln 2', '0', '0', [2, 1, 1]],
    ];
  return (
    rows
      .map(([a, b, c, w], j) => {
        const y = 70 + 84 * j,
          sum = w.reduce((p, q) => p + q);
        let x = 300;
        return (
          [a, b, c]
            .map(
              (v, i) =>
                rect(40 + 74 * i, y - 20, 66, 40, ink, dim) +
                label(73 + 74 * i, y + 7, v, i ? paper : amber, 19),
            )
            .join('') +
          link(262, 290, y) +
          w
            .map((v, i) => {
              const size = (390 * v) / sum,
                at = x;
              x += size;
              return (
                rect(at, y - 20, size - 3, 40, i ? sea : bronze, i ? ice : amber) +
                label(at + size / 2, y + 7, v + '/' + sum, i ? ice : amber, 19)
              );
            })
            .join('')
        );
      })
      .join('') +
    names.map((v, i) => label(73 + 74 * i, 34, v, i ? ice : amber, 15)).join('') +
    label(145, 216, t('Punteggi', 'Scores'), dim, 16) +
    label(495, 216, t('Probabilità', 'Probabilities'), dim, 16)
  );
}

const logistic = (w) => 1 / (1 + Math.exp(-w));
const mean = (w) => -0.75 * Math.log2(logistic(w)) - 0.25 * Math.log2(1 - logistic(w));
function push() {
  const X = (w) => 118 + 380 * w,
    Y = (l) => 190 - 690 * (l - 0.8),
    g = 0.2 / Math.LN2,
    points = [
      [0, t('Partenza', 'Start'), paper, 46, -12],
      [0.25 * g, t('Gruppo', 'Batch'), ice, 42, -4],
      [0.5 * g, t('Un sì', 'One yes'), amber, 44, -2],
      [0.2, 'Adam', rust, 38, 2],
    ];
  return (
    axes(118, 200, 520, 178) +
    line(
      Array.from({ length: 69 }, (_, i) => [X(i / 50), Y(mean(i / 50))]),
      dim,
      2.4,
    ) +
    points
      .map(
        ([w, name, c, dx, dy]) =>
          node(X(w), Y(mean(w)), c === ice, 7) + label(X(w) + dx, Y(mean(w)) + dy, name, c, 16),
      )
      .join('') +
    node(X(Math.log(3)), Y(mean(Math.log(3))), true, 7) +
    label(X(Math.log(3)), Y(mean(Math.log(3))) - 18, t('Minimo', 'Minimum'), ice, 16) +
    [0.8, 0.9, 1].map((v) => label(82, Y(v) + 6, decimal(v), paper, 16)).join('') +
    [0, 0.5, 1].map((v) => label(X(v), 224, decimal(v), paper, 16)).join('') +
    label(656, 224, 'w', dim, 17)
  );
}

// Lo stesso calcolo del laboratorio, passo dopo passo.
export function rows(steps) {
  let w = [
      [0.2, 0.1],
      [-0.2, 0.1],
      [0.1, -0.1],
    ],
    o = [
      [0.3, 0.1],
      [-0.3, -0.1],
    ];
  const trace = [w];
  for (let s = 0; s < steps; s++) {
    const err = w.map(
      (a, i) => logistic(a[0] * (o[0][0] - o[1][0]) + a[1] * (o[0][1] - o[1][1])) - Number(i !== 2),
    );
    const next = w.map((a, i) => a.map((v, k) => v - 0.25 * err[i] * (o[0][k] - o[1][k])));
    o = o.map((u, j) =>
      u.map((v, k) => v - 0.25 * (j ? -1 : 1) * err.reduce((q, e, i) => q + e * w[i][k], 0)),
    );
    trace.push((w = next));
  }
  return trace;
}
function map() {
  const X = (v) => 360 + 250 * v,
    Y = (v) => 124 - 128 * v,
    trace = rows(10),
    names = [
      ['cane', amber, 40, 18],
      ['cucciolo', ice, -52, -4],
      ['gatto', rust, -44, 4],
    ];
  return (
    line(
      [
        [X(-0.9), Y(0)],
        [X(1.05), Y(0)],
      ],
      faint,
      1.2,
    ) +
    line(
      [
        [X(0), Y(-0.75)],
        [X(0), Y(0.8)],
      ],
      faint,
      1.2,
    ) +
    names
      .map(
        ([name, c, dx, dy], i) =>
          line(
            trace.map((w) => [X(w[i][0]), Y(w[i][1])]),
            c,
            2,
          ) +
          trace.map((w) => node(X(w[i][0]), Y(w[i][1]), i === 1, 2.6)).join('') +
          node(X(trace[10][i][0]), Y(trace[10][i][1]), i === 1, 9) +
          label(X(trace[10][i][0]) + dx, Y(trace[10][i][1]) + dy, name, c, 18),
      )
      .join('')
  );
}

// Passi, probabilità di «corre» e di «salta» con le righe comuni, probabilità con righe libere.
const loans = [
  [0, 25.01, 25.03, 25],
  [5, 24.87, 24.51, 22.27],
  [10, 26.4, 21.95, 19.53],
  [15, 30.36, 16.22, 16.99],
  [20, 33.74, 10.4, 14.77],
  [25, 34.52, 6.45, 12.88],
  [30, 33.06, 4.11, 11.31],
  [35, 30.25, 2.74, 10.01],
  [40, 26.8, 1.9, 8.93],
  [50, 19.66, 1, 7.27],
  [60, 13.65, 0.58, 6.08],
  [80, 6.44, 0.25, 4.52],
  [100, 3.33, 0.14, 3.57],
  [150, 1.18, 0.06, 2.31],
  [200, 0.68, 0.04, 1.69],
];
function loan() {
  const X = (s) => 112 + 2.35 * s,
    Y = (p) => 196 - 4.6 * p,
    curve = (k, c, extra) =>
      line(
        loans.map((r) => [X(r[0]), Y(r[k])]),
        c,
        2.6,
        extra,
      );
  return (
    axes(112, 196, 486, 176) +
    curve(3, dim, dash) +
    curve(2, rust) +
    curve(1, ice) +
    [0, 10, 20, 30].map((v) => label(72, Y(v) + 6, v + '%', paper, 16)).join('') +
    [0, 50, 100, 150, 200].map((v) => label(X(v), 222, v, paper, 16)).join('') +
    label(X(48) + 40, Y(31), 'corre', ice, 18) +
    label(X(10), Y(9), 'salta', rust, 18) +
    label(X(115) + 20, Y(9.5), t('Righe separate', 'Separate rows'), dim, 16) +
    label(650, 222, t('Passi', 'Steps'), dim, 16)
  );
}

export const knobs = {
  percettrone: figure(
    t(
      'Le fotocellule raggiungono le unità attraverso collegamenti fissati a caso. A ogni unità corrisponde una manopola mossa da un motore.',
      'The photocells reach the units through connections fixed at random. A knob moved by a motor corresponds to each unit.',
    ),
    t(
      'La disposizione del Mark I, con poche unità in luogo di 512 e una sola delle otto risposte. Soltanto le manopole in ambra venivano corrette. I collegamenti a sinistra restavano quelli iniziali.',
      'The layout of the Mark I, with a few units in place of 512 and only one of the eight responses. Only the knobs in amber were corrected. The connections on the left remained as they were at the start.',
    ),
    perceptron,
  ),
  giri: figure(
    t(
      'Con «almeno una alta» le correzioni cessano al quarto giro. Con «una sola alta» dal terzo giro in poi ogni scheda richiede una correzione.',
      'With “at least one high” the corrections cease in the fourth round. With “only one high” every card calls for a correction from the third round onwards.',
    ),
    t(
      'Sei giri delle quattro schede. In ambra le schede dopo le quali i motori si sono mossi. La prima regola si apprende con cinque correzioni, la seconda non si apprende.',
      'Six rounds of the four cards. Amber marks the cards after which the motors moved. The first rule is learnt with five corrections, the second is not learnt.',
    ),
    rounds,
  ),
  sedici: figure(
    t(
      'Le sedici tabelle possibili per due leve. Due sono segnate perché nessuna retta le realizza.',
      'The sixteen possible tables for two levers. Two are marked because no line produces them.',
    ),
    t(
      'Le sedici tabelle di due leve. In orizzontale l’umidità, in verticale la temperatura, in azzurro le schede con la spia accesa. Le due sottolineate hanno gli angoli accesi su una diagonale.',
      'The sixteen tables of two levers. Humidity runs across, temperature upwards, and blue marks the cards with the light on. In the two underlined the lit corners lie on a diagonal.',
    ),
    sixteen,
  ),
  quota: figure(
    t(
      'Con una leva una somma pesata realizza 4 tabelle su 4, con due 14 su 16, con tre 104 su 256, con quattro 1.882 su 65.536.',
      'With one lever a weighted sum produces 4 tables out of 4, with two 14 out of 16, with three 104 out of 256, with four 1,882 out of 65,536.',
    ),
    t(
      'La parte delle tabelle che una sola somma pesata può realizzare, al crescere delle leve. Con quattro leve è inferiore al 3%.',
      'The share of tables that a single weighted sum can produce as the levers increase. With four levers it is below 3%.',
    ),
    share,
  ),
  piega: figure(
    t(
      'I quattro angoli del quadrato diventano tre punti. Le due schede con misure uguali cadono nell’origine e una retta le separa dalle altre.',
      'The four corners of the square become three points. The two cards with equal measurements fall on the origin and a line separates them from the others.',
    ),
    t(
      'Le quattro schede prima e dopo lo stadio di mezzo. Quelle con misure uguali finiscono nello stesso punto. Una retta basta a isolarle.',
      'The four cards before and after the middle stage. Those with equal measurements end up at the same point. One line is enough to isolate them.',
    ),
    fold,
  ),
  partenze: figure(
    t(
      'Con due unità riescono 780 prove su mille con la sigmoide e 241 con la ReLU. Con otto unità 1000 e 956.',
      'With two units 780 trials in a thousand succeed with the sigmoid and 241 with ReLU. With eight units 1000 and 956.',
    ),
    t(
      'Apprendimento della regola «una sola alta» da mille partenze casuali per ogni caso. L’altezza è il numero delle prove riuscite dopo ventimila correzioni.',
      'Learning the rule “only one high” from a thousand random starts in each case. The height is the number of successful trials after twenty thousand corrections.',
    ),
    trials,
  ),
  verbi: figure(
    t(
      'Con punteggi 0, 0, 0 le probabilità sono tre terzi uguali. Con ln 2, 0, 0 diventano 2/4, 1/4 e 1/4.',
      'With scores 0, 0, 0 the probabilities are three equal thirds. With ln 2, 0, 0 they become 2/4, 1/4 and 1/4.',
    ),
    t(
      'Dai punteggi alle probabilità. Alzando il solo punteggio di «abbaia» diminuiscono anche le altre due quote, perché il totale rimane uno.',
      'From scores to probabilities. Raising only the score of “abbaia” also reduces the other two shares, since the total remains one.',
    ),
    verbs,
  ),
  spinta: figure(
    t(
      'La curva del costo medio parte da un bit e scende fino a 0,811. Le tre correzioni si fermano a 0,975, a 0,952 e a 0,935 bit.',
      'The curve of the mean cost starts at one bit and falls to 0.811. The three corrections stop at 0.975, 0.952 and 0.935 bits.',
    ),
    t(
      'Il costo medio delle quattro sere, in bit, al variare del punteggio w. Una correzione sola ne percorre un breve tratto. Il minimo si trova dove la probabilità annunciata è 3/4.',
      'The mean cost of the four evenings, in bits, as the score w varies. A single correction covers a short stretch of it. The minimum lies where the probability announced is 3/4.',
    ),
    push,
  ),
  mappa: figure(
    t(
      'In dieci correzioni «cane» e «cucciolo» salgono verso destra, «gatto» scende verso sinistra.',
      'In ten corrections “cane” and “cucciolo” move up to the right, “gatto” down to the left.',
    ),
    t(
      'Le righe delle tre voci durante dieci correzioni, viste come punti del piano. «Cucciolo» parte più vicino a «gatto» e arriva accanto a «cane».',
      'The rows of the three entries during ten corrections, seen as points of the plane. “Cucciolo” starts nearer to “gatto” and arrives beside “cane”.',
    ),
    map,
  ),
  prestito: figure(
    t(
      'La probabilità di «corre» dopo «cucciolo» sale al 34,5% dopo venticinque passi e scende sotto l’1% dopo duecento.',
      'The probability of “corre” after “cucciolo” rises to 34.5% after twenty-five steps and falls below 1% after two hundred.',
    ),
    t(
      'Probabilità di due verbi mai letti dopo «cucciolo». Con le righe di due coordinate «corre» riceve credito da «cane». Con righe separate i due verbi restano pari, sulla linea tratteggiata. Medie di mille partenze.',
      'Probabilities of two verbs never read after “cucciolo”. With rows of two coordinates “corre” receives credit from “cane”. With separate rows the two verbs stay equal, on the dashed line. Means over a thousand starts.',
    ),
    loan,
  ),
};
