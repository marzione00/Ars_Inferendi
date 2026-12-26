import { localize as t } from '../i18n/locale.js';
import { plane } from '../solidi.js';
import { series, sum } from '../percorso/decoder.js';
import { text, rect, bars, fmt, G, C, T, M } from '../percorso/grafica.js';
import { step, param, bit, h } from './strumenti.js';

const images = series(12, (i) => {
  const axis = Math.floor(i / 6),
    cut = (i % 3) + 1,
    negative = i % 6 >= 3;
  const pixels = series(16, (j) => Number((axis ? j >> 2 : j % 4) >= cut !== negative));
  return {
    axis,
    pixels,
    label:
      (axis ? t('Orizzontale', 'Horizontal') : t('Verticale', 'Vertical')) +
      ' · ' +
      cut +
      ' · ' +
      (negative ? '−' : '+'),
  };
});

// Due filtri condivisi. Al bordo esterno replichiamo l’ultimo pixel.
function encode(pixels, abs, size) {
  const diff = [1, 4].map((stride) =>
    pixels.map((x, j) => (Math.floor(j / stride) % 4 === 3 ? 0 : pixels[j + stride] - x)),
  );
  const maps = diff.map((a) => a.map((v) => (abs ? Math.abs(v) : Math.max(0, v))));
  const n = 4 / size;
  const pooled = maps.map((a) =>
    series(n * n, (i) => {
      const start = (Math.floor(i / n) * 4 + (i % n)) * size;
      return Math.max(
        ...series(size * size, (k) => a[start + Math.floor(k / size) * 4 + (k % size)]),
      );
    }),
  );
  return [[pixels], diff, maps, pooled];
}

// Partizione esatta, senza stime di densità né arrotondamenti delle firme.
function partition(states, index) {
  const groups = new Map();
  const keys = states.map((z, i) => {
    const key = JSON.stringify(z);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(i);
    return key;
  });
  const mean = (fn) => sum([...groups.values()].map((g) => (g.length * fn(g)) / images.length));
  const lost = mean((g) => Math.log2(g.length));
  const residual = mean((g) => h(sum(g.map((i) => images[i].axis)) / g.length));
  return {
    count: groups.size,
    match: groups.get(keys[index]),
    lost,
    retained: Math.log2(images.length) - lost,
    orientation: 1 - residual,
  };
}

function maps(channels, names) {
  return channels
    .map((map, i) => {
      const n = Math.sqrt(map.length),
        x = 260 + (i - (channels.length - 1) / 2) * 246;
      const board = plane(x, 82, 120 / n);
      return (
        text(x, 27, names[i], T, 18) +
        map
          .map((v, j) =>
            board.box(
              j % n,
              Math.floor(j / n),
              0,
              0.95,
              0.95,
              ((v ? 36 : 4) * n) / 120,
              v === 0 ? 'dark' : v > 0 ? 'cyan' : 'sun',
            ),
          )
          .join('')
      );
    })
    .join('');
}
function gallery(selected, match) {
  return images
    .map(({ pixels }, i) => {
      const x = 27 + (i % 6) * 80,
        y = 17 + Math.floor(i / 6) * 105;
      const c = i === selected ? G : match.includes(i) ? C : M;
      return (
        rect(x - 4, y - 4, 69, 69, c) +
        pixels
          .map((v, j) =>
            rect(x + (j % 4) * 15, y + (j >> 2) * 15, 14, 14, 'var(--line)', v ? c : 'var(--deep)'),
          )
          .join('') +
        text(x + 30, y + 86, i + 1, c, 16)
      );
    })
    .join('');
}
function scan(pixels, diff, cell) {
  const x = cell % 4,
    y = Math.floor(cell / 4);
  const right = x === 3 ? cell : cell + 1,
    down = y === 3 ? cell : cell + 4;
  const grid = pixels
    .map((v, j) => {
      const a = 26 + 43 * (j % 4),
        b = 31 + 43 * Math.floor(j / 4);
      const c = j === cell ? G : j === right || j === down ? C : M;
      return rect(a, b, 39, 39, c, c, v ? 0.38 : 0.05) + text(a + 19, b + 26, v, c, 20);
    })
    .join('');
  const formulas = [right, down]
    .map((j, i) => {
      const ty = 76 + 95 * i;
      return (
        text(368, ty - 22, i ? 'Δy · [−1, +1]ᵀ' : 'Δx · [−1, +1]', C, 20) +
        text(368, ty + 13, pixels[j] + ' − ' + pixels[cell] + ' = ' + fmt(diff[i][cell]), G, 23)
      );
    })
    .join('');
  return grid + rect(22 + 43 * x, 27 + 43 * y, 47, 47, G, G, 0.07) + formulas;
}

function run(index, { window = 2, activation = 1, pixel = 6 } = {}) {
  const size = 2 ** window;
  const traces = images.map(({ pixels }) => encode(pixels, activation, size));
  const [source, diff, positive, pool] = traces[index];
  const states = traces[index].map((_, j) =>
    partition(
      traces.map((row) => row[j]),
      index,
    ),
  );
  const [x, d, a, z] = states;
  const stats = (s) => `I(X; Z) = ${bit(s.retained)} · I(Y; Z) = ${bit(s.orientation)}`;
  const rule = activation ? '|u|' : 'ReLU(u)';
  return [
    step(
      t('Segnale', 'Signal'),
      'senses',
      t('Dodici cartoline possibili', 'Twelve possible postcards'),
      t(
        'Un bordo separa due regioni. Il segno indica se il valore sale o scende lungo la riga o la colonna. Ogni cartolina ha la stessa probabilità.',
        'An edge separates two regions. The sign tells us whether the value rises or falls along the row or column. All postcards are equally likely.',
      ),
      maps(source, ['X · ' + (index + 1) + ' / 12']),
      'H(X) = log₂ 12 = ' + bit(x.retained) + ' · H(Y) = 1 bit',
      x,
    ),
    step(
      t('Scorri', 'Scan'),
      'table',
      t('Fai scorrere i due filtri', 'Slide both filters'),
      t(
        'Muovi il cursore Pixel. In ocra il punto di partenza, in azzurro i due vicini. A destra e in basso, se il vicino manca, riusa il punto di partenza.',
        'Move the Pixel slider. Ochre marks the starting point and blue marks its two neighbours. At the right and bottom boundaries reuse the starting point when a neighbour is missing.',
      ),
      scan(source[0], diff, pixel - 1),
      'Δx = ' + fmt(diff[0][pixel - 1]) + ' · Δy = ' + fmt(diff[1][pixel - 1]),
      { ...x, pixel, dx: diff[0][pixel - 1], dy: diff[1][pixel - 1] },
    ),
    step(
      t('Filtri', 'Filters'),
      'lens',
      t('Riunisci le sedici risposte', 'Collect the sixteen responses'),
      t(
        'Ogni filtro usa gli stessi due pesi su tutta la griglia. Un rilievo azzurro vale +1, uno ocra −1. Il piano basso vale zero.',
        'Each filter uses the same two weights across the grid. A raised blue tile means +1, ochre means −1. Low tiles mean zero.',
      ),
      maps(diff, ['Δx · [−1, +1]', 'Δy · [−1, +1]ᵀ']),
      stats(d),
      d,
    ),
    step(
      t('Risposta', 'Response'),
      'gate',
      rule,
      activation
        ? t(
            'Il valore assoluto conserva entrambi i versi come rilievi positivi. Ora due cartoline di contrasto opposto diventano identiche.',
            'Absolute value keeps both directions as positive ridges. Two opposite contrasts now look identical.',
          )
        : t(
            'ReLU azzera le risposte negative. Per sei immagini entrambe le mappe diventano piatte, anche se i bordi hanno orientamenti diversi.',
            'ReLU zeros negative responses. Both maps go flat for six inputs, even when their edges have different orientations.',
          ),
      maps(positive, ['x · ' + rule, 'y · ' + rule]),
      stats(a),
      a,
    ),
    step(
      'Pooling',
      'stack',
      t('Tieni solo il massimo locale', 'Keep only the local maximum'),
      t(
        'Ogni quadrato disgiunto consegna un solo numero al piano successivo. Aumenta il lato. Quali confini tra le finestre scompaiono?',
        'Each non-overlapping square sends just one number to the next layer. Increase the side length. Which boundaries between windows disappear?',
      ),
      maps(pool, ['x · max ' + size + '×' + size, 'y · max ' + size + '×' + size]),
      stats(z),
      z,
    ),
    step(
      t('Gruppo', 'Group'),
      'drawers',
      t('Quali originali spiegano la stessa uscita?', 'Which inputs explain the same output?'),
      t(
        'Ocra per la scelta, azzurro per le alternative indistinguibili. Conta quante hanno un bordo verticale. Cambia la cartolina senza cambiare la rete.',
        'Ochre marks your choice, blue its indistinguishable alternatives. Count the vertical edges. Change the postcard while holding the network fixed.',
      ),
      gallery(index, z.match),
      'X ∣ Z = z ∈ {' +
        z.match.map((i) => i + 1).join(', ') +
        '} · H(X ∣ Z = z) = ' +
        bit(Math.log2(z.match.length)),
      z,
    ),
    step(
      'Bit',
      'bars',
      t('Dalla cartolina alla media', 'From one postcard to the average'),
      t(
        'Pesiamo ogni gruppo per la sua frequenza. Le prime due barre sommano all’incertezza iniziale. La terza riguarda solo la domanda sul verso del bordo, verticale oppure orizzontale.',
        'Weight each group by its frequency. The first two bars sum to the initial uncertainty. The third only concerns the question of vertical versus horizontal.',
      ),
      bars(
        ['H(X ∣ Z)', 'I(X; Z)', 'I(Y; Z)'],
        [z.lost, z.retained, z.orientation],
        2,
        z.count + t(' uscite distinte', ' distinct outputs'),
        bit,
      ),
      stats(z),
      z,
    ),
  ];
}
export const pooling = {
  control: [t('Cartolina', 'Postcard'), images.map((x, i) => i + 1 + ' · ' + x.label), 4],
  params: [
    param('pixel', 'Pixel · ' + t('passo 2', 'step 2'), 16, 6, 1),
    {
      ...param('activation', t('Risposta', 'Response'), 1, 1),
      labels: ['ReLU', t('Valore assoluto', 'Absolute value')],
    },
    { ...param('window', t('Finestra', 'Window'), 2, 2), labels: ['1×1', '2×2', '4×4'] },
  ],
  run,
};
