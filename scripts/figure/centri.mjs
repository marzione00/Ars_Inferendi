// Figure del sesto capitolo. Guadagni, medie e costi si ricavano dagli stessi due fasci del testo.
import {
  ice,
  amber,
  paper,
  ink,
  copper,
  sea,
  bronze,
  dim,
  t,
  line,
  repeat,
  rect,
  label,
  node,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';
const rust = '#d19573';
const decimal = (value) => t(String(value).replace('.', ','), String(value)).replace('-', '−');
const names = 'HHHNHNNN';
const dawns = [1, 2, 3, 6, 9, 10];
const entropy = (s) => {
  const p = [...s].filter((c) => c === 'H').length / s.length;
  return [p, 1 - p].reduce((h, q) => (q ? h - q * Math.log2(q) : h), 0);
};
const gain = (s, n) =>
  entropy(s) - (n * entropy(s.slice(0, n)) + (s.length - n) * entropy(s.slice(n))) / s.length;
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const spread = (a) => a.reduce((s, x) => s + (x - mean(a)) ** 2, 0);
const tint = (c) => (c === 'H' ? [bronze, amber] : [sea, ice]);

function card(x, y, c, value, w = 40, h = 44) {
  const [fill, edge] = tint(c);
  return (
    rect(x - w / 2, y - h / 2, w, h, fill, edge) +
    label(x, y + (h > 34 ? 7 : 6), value, edge, h > 34 ? 21 : 18)
  );
}
// Scala delle temperature con le sei schede e i centri.
function thermometer(X, y, groups, centres, border) {
  return (
    line(
      [
        [X(0.4), y],
        [X(10.6), y],
      ],
      dim,
      1.4,
    ) +
    (border === undefined
      ? ''
      : line(
          [
            [X(border), y - 19],
            [X(border), y + 19],
          ],
          paper,
          1.5,
          dash,
        )) +
    dawns
      .map((v, i) => {
        const [fill, edge] = tint(groups[i] ? 'N' : 'H');
        return rect(X(v) - 6, y - 10, 12, 20, fill, edge);
      })
      .join('') +
    centres
      .map((c, i) => {
        const x = X(c),
          e = i ? ice : amber;
        return `<path d="M${x} ${y + 12}l8 14h-16Z" fill="${ink}" stroke="${e}" stroke-width="2"/>`;
      })
      .join('')
  );
}

// Segnale continuo e copia a quattro livelli, quelli ottimi per una campana di potenza uno.
function levels() {
  const q = [-1.51, -0.453, 0.453, 1.51],
    X = (x) => 100 + 540 * x,
    Y = (v) => 122 - 50 * v;
  const f = (x) =>
    0.98 * Math.sin(2 * Math.PI * (1.5 * x + 0.04)) +
    0.72 * Math.sin(2 * Math.PI * (3.6 * x + 0.1));
  const near = (v) => q.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
  const count = 27;
  return (
    q
      .map(
        (v, i) =>
          line(
            [
              [X(0), Y(v)],
              [X(1), Y(v)],
            ],
            dim,
            1,
            dash,
          ) + label(X(0) - 36, Y(v) + 6, ['00', '01', '10', '11'][i], amber, 18),
      )
      .join('') +
    repeat(count, (i) => {
      const x = (i + 0.5) / count,
        v = f(x),
        c = near(v);
      return (
        line(
          [
            [X(x), Y(v)],
            [X(x), Y(c)],
          ],
          rust,
          2,
        ) +
        line(
          [
            [X(x) - 9, Y(c)],
            [X(x) + 9, Y(c)],
          ],
          amber,
          3,
        )
      );
    }) +
    line(
      Array.from({ length: 241 }, (_, i) => [X(i / 240), Y(f(i / 240))]),
      ice,
      2.2,
    )
  );
}

// Tre tagli sullo stesso fascio, con la composizione delle due parti.
function thresholds() {
  return [6, 7, 8]
    .map((v, j) => {
      const y = 48 + 72 * j,
        n = v - 3,
        x = (i) => 158 + 48 * i + (i >= n ? 26 : 0);
      const cut = x(n - 1) + 37;
      const count = (s, c) => [...s].filter((k) => k === c).length;
      const part = (s) => count(s, 'H') + ' · ' + count(s, 'N');
      return (
        label(76, y + 7, '≤ ' + v, paper, 21) +
        [...names].map((c, i) => card(x(i), y, c, i + 4)).join('') +
        line(
          [
            [cut, y - 30],
            [cut, y + 30],
          ],
          paper,
          2,
          dash,
        ) +
        label(604, y - 5, part(names.slice(0, n)), paper, 18) +
        label(604, y + 20, part(names.slice(n)), paper, 18)
      );
    })
    .join('');
}

function gains() {
  const X = (v) => 118 + 74 * (v - 4),
    Y = (g) => 200 - 290 * g;
  return (
    [0, 0.2, 0.4, 0.6]
      .map(
        (g) =>
          line(
            [
              [76, Y(g)],
              [604, Y(g)],
            ],
            g ? '#4a3b22' : dim,
            1.2,
            g ? dash : '',
          ) + label(48, Y(g) + 6, decimal(g), paper, 17),
      )
      .join('') +
    repeat(7, (i) => {
      const g = gain(names, i + 1),
        top = g > 0.5;
      return (
        rect(X(i + 4) - 21, Y(g), 42, Y(0) - Y(g), top ? bronze : sea, top ? amber : ice) +
        label(X(i + 4), Y(g) - 9, decimal(g.toFixed(3)), top ? amber : ice, 17) +
        label(X(i + 4), 225, i + 4, paper, 18)
      );
    }) +
    label(656, 225, t('Tacche', 'Notches'), dim, 17) +
    label(656, 36, 'bit', dim, 17)
  );
}

// Le tre domande e le quattro foglie del primo fascio.
function tree() {
  const question = (x, y, v) =>
    rect(x - 37, y - 19, 74, 38, ink, copper) + label(x, y + 7, '≤ ' + v, paper, 20);
  const branch = (a, b, word) =>
    line([a, b], copper, 1.6) +
    label((a[0] + b[0]) / 2 + (b[0] < a[0] ? -18 : 18), (a[1] + b[1]) / 2 - 3, word, dim, 16);
  const leaf = (x, y, s, first) =>
    [...s].map((c, i) => card(x + (i - (s.length - 1) / 2) * 34, y, c, first + i, 30, 32)).join('');
  const yes = t('sì', 'yes'),
    no = 'no';
  return (
    branch([330, 48], [190, 92], yes) +
    branch([330, 48], [455, 78], no) +
    branch([455, 112], [360, 142], yes) +
    branch([455, 112], [592, 156], no) +
    branch([360, 176], [300, 204], yes) +
    branch([360, 176], [420, 204], no) +
    question(330, 33, 6) +
    question(455, 96, 8) +
    question(360, 159, 7) +
    leaf(190, 109, 'HHH', 4) +
    leaf(592, 173, 'NNN', 9) +
    leaf(290, 219, 'N', 7) +
    leaf(430, 219, 'H', 8) +
    label(96, 200, 'Helion-9', amber, 19) +
    label(96, 226, 'Nereide-7', ice, 19)
  );
}

// Tutte le settanta disposizioni dei nomi, divise per guadagno della soglia migliore.
function chance() {
  const best = new Map();
  for (let mask = 0; mask < 256; mask++) {
    const s = [...mask.toString(2).padStart(8, '0')].map((b) => (b === '1' ? 'H' : 'N')).join('');
    if ([...s].filter((c) => c === 'H').length !== 4) continue;
    const g = Math.max(...Array.from({ length: 7 }, (_, i) => gain(s, i + 1))).toFixed(3);
    best.set(g, (best.get(g) || 0) + 1);
  }
  const rows = [...best].sort((a, b) => a[0] - b[0]),
    X = (i) => 152 + 96 * i,
    Y = (k) => 196 - 4.6 * k;
  return (
    line(
      [
        [92, Y(0)],
        [596, Y(0)],
      ],
      dim,
      1.4,
    ) +
    rows
      .map(([g, k], i) => {
        const reached = g > 0.548;
        return (
          rect(X(i) - 24, Y(k), 48, Y(0) - Y(k), reached ? bronze : sea, reached ? amber : ice) +
          label(X(i), Y(k) - 9, k, reached ? amber : ice, 19) +
          label(X(i), 223, decimal(+g), paper, 18)
        );
      })
      .join('') +
    label(640, 223, 'bit', dim, 17)
  );
}

// Quattro schede disposte secondo umidità e temperatura.
function pairs() {
  const cell = (x, y, c) => {
    const [fill, edge] = tint(c);
    return (
      rect(x - 46, y - 27, 92, 54, fill, edge) +
      label(x, y + 7, c === 'H' ? 'Helion' : 'Nereide', edge, 18)
    );
  };
  return (
    cell(312, 62, 'N') +
    cell(442, 62, 'H') +
    cell(312, 140, 'H') +
    cell(442, 140, 'N') +
    line(
      [
        [377, 22],
        [377, 180],
      ],
      copper,
      1.4,
      dash,
    ) +
    line(
      [
        [250, 101],
        [504, 101],
      ],
      copper,
      1.4,
      dash,
    ) +
    label(312, 194, t('Bassa', 'Low'), paper, 18) +
    label(442, 194, t('Alta', 'High'), paper, 18) +
    label(377, 226, t('Umidità', 'Humidity'), dim, 18) +
    label(212, 69, t('Alta', 'High'), paper, 18) +
    label(212, 147, t('Bassa', 'Low'), paper, 18) +
    label(116, 108, t('Temperatura', 'Temperature'), dim, 18) +
    label(604, 69, '1 · 1', paper, 20) +
    label(604, 147, '1 · 1', paper, 20)
  );
}

// Costo di un centro unico per le prime tre schede.
function parabola() {
  const X = (c) => 150 + 140 * c,
    Y = (v) => 196 - 27 * v,
    f = (c) => 2 + 3 * (c - 2) ** 2;
  return (
    line(
      [
        [104, 24],
        [104, Y(0)],
        [624, Y(0)],
      ],
      dim,
      1.4,
    ) +
    [0, 2, 5].map((v) => label(82, Y(v) + 6, v, paper, 17)).join('') +
    [1, 2, 3].map((v) => label(X(v), 224, v, paper, 18)).join('') +
    line(
      [
        [104, Y(2)],
        [624, Y(2)],
      ],
      '#5c4a28',
      1.2,
      dash,
    ) +
    line(
      Array.from({ length: 81 }, (_, i) => {
        const c = 0.84 + (i * 2.32) / 80;
        return [X(c), Y(f(c))];
      }),
      ice,
      2.6,
    ) +
    line(
      [
        [X(1), Y(2)],
        [X(1), Y(5)],
      ],
      rust,
      2,
      dash,
    ) +
    label(X(1) + 24, Y(3.4) + 6, '+3', rust, 19) +
    node(X(1), Y(5), false, 7) +
    node(X(2), Y(2), true, 7) +
    label(X(2), Y(2) - 16, '2', ice, 19) +
    label(660, 224, 'c', dim, 19)
  );
}

const assign = ([a, b]) => dawns.map((v) => Number(Math.abs(v - a) > Math.abs(v - b)));
const means = (g) => [0, 1].map((k) => mean(dawns.filter((_, i) => g[i] === k)));
const total = (g) => [0, 1].reduce((s, k) => s + spread(dawns.filter((_, i) => g[i] === k)), 0);

function turns() {
  const X = (v) => 60 + 48 * v;
  let centres = [1, 4];
  return (
    repeat(3, (j) => {
      const g = assign(centres),
        next = means(g),
        y = 42 + 66 * j;
      const row =
        thermometer(X, y, g, centres, (centres[0] + centres[1]) / 2) +
        label(624, y + 7, decimal(+total(g).toFixed(2)), paper, 20);
      centres = next;
      return row;
    }) + dawns.map((v) => label(60 + 48 * v, 236, v, dim, 16)).join('')
  );
}

function stable() {
  const X = (v) => 60 + 48 * v;
  return (
    [
      [2, 25 / 3],
      [3, 9.5],
    ]
      .map((centres, j) => {
        const g = assign(centres),
          y = 62 + 96 * j;
        return (
          thermometer(X, y, g, centres, (centres[0] + centres[1]) / 2) +
          centres
            .map((c, i) => label(X(c), y + 47, decimal(+c.toFixed(2)), i ? ice : amber, 17))
            .join('') +
          label(624, y + 7, decimal(+total(g).toFixed(2)), j ? rust : paper, 21)
        );
      })
      .join('') + dawns.map((v) => label(X(v), 34, v, dim, 16)).join('')
  );
}

// Divisione migliore per ogni numero di centri, fra tutti i gruppi di schede consecutive.
function best(k, rest = dawns) {
  if (k === 1) return [rest];
  let top;
  for (let i = 1; i <= rest.length - k + 1; i++) {
    const g = [rest.slice(0, i), ...best(k - 1, rest.slice(i))];
    const v = g.reduce((s, a) => s + spread(a), 0);
    if (!top || v < top.v - 1e-9) top = { v, g };
  }
  return top.g;
}
function staircase() {
  const X = (b) => 108 + 196 * b,
    Y = (v) => 196 - 62 * Math.sqrt(v / 10);
  const points = Array.from({ length: 6 }, (_, i) => {
    const g = best(i + 1);
    return [
      g.reduce((h, a) => h - (a.length / 6) * Math.log2(a.length / 6), 0),
      g.reduce((s, a) => s + spread(a), 0),
    ];
  });
  return (
    line(
      [
        [X(0), 18],
        [X(0), Y(0)],
        [636, Y(0)],
      ],
      dim,
      1.4,
    ) +
    [0, 10, 30, 70].map((v) => label(78, Y(v) + 6, v, paper, 17)).join('') +
    [0, 1, 2].map((v) => label(X(v), 224, v, paper, 18)).join('') +
    line(
      points.map(([b, v]) => [X(b), Y(v)]),
      copper,
      1.6,
      dash,
    ) +
    points
      .map(
        ([b, v], i) =>
          node(X(b), Y(v), i !== 2, 7) +
          label(X(b) + (i ? 5 : 20), Y(v) + (i ? -16 : 7), i + 1, i === 2 ? amber : ice, 19),
      )
      .join('') +
    label(664, 224, t('Cifre', 'Digits'), dim, 17)
  );
}

export const centres = {
  quanti: figure(
    t(
      'Una curva continua accanto ai suoi valori riportati su quattro livelli, indicati da due cifre.',
      'A continuous curve beside its values brought to four levels, each denoted by two digits.',
    ),
    t(
      'Un segnale e la copia che ne riceve chi dispone di quattro livelli. I trattini ambra sono i valori ricomposti. I segmenti rossi sono gli errori, che Lloyd voleva rendere in media più piccoli.',
      'A signal and the copy received by someone with four levels available. The amber dashes are the reconstructed values. The red segments are the errors, which Lloyd wished to make as small as possible on average.',
    ),
    levels,
  ),
  soglie: figure(
    t(
      'Lo stesso fascio diviso a sei, a sette e a otto tacche. Le parti contengono 3 · 0 e 1 · 4, 3 · 1 e 1 · 3, 4 · 1 e 0 · 3 schede.',
      'The same bundle divided at six, seven and eight notches. The parts hold 3 · 0 and 1 · 4, 3 · 1 and 1 · 3, 4 · 1 and 0 · 3 cards.',
    ),
    t(
      'Tre soglie per lo stesso fascio. Le schede ambra vengono da Helion-9, le azzurre da Nereide-7. A destra, per la parte bassa e per la parte alta, il numero delle une e delle altre.',
      'Three thresholds for the same bundle. The amber cards come from Helion-9, the blue ones from Nereide-7. On the right, for the lower part and the upper part, the number of each.',
    ),
    thresholds,
  ),
  guadagni: figure(
    t(
      'Il guadagno per ogni soglia da quattro a dieci tacche, con due massimi uguali a sei e a otto.',
      'The gain for every threshold from four to ten notches, with two equal maxima at six and eight.',
    ),
    t(
      'Il guadagno delle sette soglie, in bit per scheda. La soglia centrale divide il fascio in parti uguali e vale meno di quattro delle altre sei.',
      'The gain of the seven thresholds, in bits per card. The middle threshold divides the bundle into equal parts and is worth less than four of the other six.',
    ),
    gains,
  ),
  albero: figure(
    t(
      'Tre domande sull’umidità, a sei, otto e sette tacche, conducono a quattro foglie con schede di una sola stazione.',
      'Three questions about humidity, at six, eight and seven notches, lead to four leaves holding cards from one station only.',
    ),
    t(
      'L’albero che non sbaglia alcuna scheda del primo fascio. Le due foglie in basso contengono una scheda ciascuna, e proprio quelle sbaglieranno nel secondo fascio.',
      'The tree that misplaces no card of the first bundle. The two leaves at the bottom hold one card each, and they are the ones that will be wrong on the second bundle.',
    ),
    tree,
  ),
  caso: figure(
    t(
      'Il guadagno della soglia migliore per le settanta disposizioni dei nomi. In sedici casi raggiunge almeno 0,549 bit.',
      'The gain of the best threshold for the seventy arrangements of the names. In sixteen cases it reaches at least 0.549 bits.',
    ),
    t(
      'Le settanta disposizioni dei nomi secondo il guadagno della soglia migliore. Sopra ogni colonna, quante sono. Le colonne ambra raggiungono il guadagno trovato dal contabile.',
      'The seventy arrangements of the names according to the gain of the best threshold. Above each column, how many there are. The amber columns reach the gain found by the clerk.',
    ),
    chance,
  ),
  coppie: figure(
    t(
      'Quattro schede in un quadrato. Helion-9 occupa una diagonale e Nereide-7 l’altra.',
      'Four cards in a square. Helion-9 occupies one diagonal and Nereide-7 the other.',
    ),
    t(
      'Le quattro schede con due misure. Ogni riga e ogni colonna contiene una scheda per stazione. Occorrono entrambe le risposte per arrivare al nome.',
      'The four cards with two measurements. Every row and every column holds one card per station. Both answers are needed to reach the name.',
    ),
    pairs,
  ),
  baricentro: figure(
    t(
      'Parabola del costo per le schede da 1, 2 e 3 gradi. Vale 5 con il centro a 1 e 2 con il centro a 2.',
      'Parabola of the cost for the cards with 1, 2 and 3 degrees. It is 5 with the centre at 1 and 2 with the centre at 2.',
    ),
    t(
      'La somma dei quadrati al variare del centro. La parte sotto la linea tratteggiata è la dispersione delle tre schede e resta qualunque sia il centro. Spostandosi di un grado dalla media se ne aggiungono tre.',
      'The sum of squares as the centre varies. The part below the dashed line is the spread of the three cards and remains whatever the centre. Moving one degree away from the mean adds three.',
    ),
    parabola,
  ),
  alternanza: figure(
    t(
      'Tre righe con gli stessi sei valori. I centri passano da 1 e 4 a 1,5 e 7, poi a 2 e 8,33.',
      'Three rows with the same six values. The centres pass from 1 and 4 to 1.5 and 7, then to 2 and 8.33.',
    ),
    t(
      'Le tre prove del contabile, dall’alto in basso. I triangoli sono i centri, il tratteggio il confine. I colori mostrano le assegnazioni. A destra la somma dei quadrati dopo lo spostamento dei centri nelle medie.',
      'The clerk’s three attempts, from top to bottom. The triangles are the centres, the dashes the boundary. The colours show the assignments. On the right, the sum of squares after the centres have moved to the means.',
    ),
    turns,
  ),
  stabili: figure(
    t(
      'Due divisioni stabili delle sei temperature. La somma dei quadrati è 10,67 nella prima e 14,5 nella seconda.',
      'Two stable divisions of the six temperatures. The sum of squares is 10.67 in the first and 14.5 in the second.',
    ),
    t(
      'Due disposizioni che il procedimento non modifica più. In entrambe ogni scheda usa il centro più vicino. La scheda da 6 gradi decide la differenza.',
      'Two arrangements that the procedure no longer changes. In both, every card uses the nearest centre. The card with 6 degrees makes the difference.',
    ),
    stable,
  ),
  scala: figure(
    t(
      'La somma dei quadrati scende da 70,83 a zero mentre le cifre per scheda salgono da zero a 2,585.',
      'The sum of squares falls from 70.83 to zero while the digits per card rise from zero to 2.585.',
    ),
    t(
      'Il costo di una copia più fedele. Accanto a ogni punto, il numero dei centri. In ascissa le cifre per scheda, in ordinata la somma dei quadrati, su una scala che dilata i valori piccoli. Il punto ambra è quello scelto dal direttore.',
      'The cost of a more faithful copy. Beside each point, the number of centres. Horizontally the digits per card, vertically the sum of squares, on a scale that stretches the small values. The amber point is the one the director chose.',
    ),
    staircase,
  ),
};
