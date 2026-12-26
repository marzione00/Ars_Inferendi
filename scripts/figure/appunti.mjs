// Figure del decimo capitolo. Le due sigle si richiamano qui, le medie sono riportate come dati.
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
  figure,
  dash,
  rust,
  faint,
  decimal,
  axes,
  curve,
  cell,
  arrow,
} from './tratti.mjs';

const plate = (s) => [...s].map((c) => (c === '1' ? 1 : -1));
const H = plate('1000110001111111000110001'),
  N = plate('1000111001101011001110001');
// Regola di Hebb e richiamo una lampada alla volta.
export function recall(memories, start) {
  const x = [...start],
    w = (i, j) => (i === j ? 0 : memories.reduce((s, m) => s + m[i] * m[j], 0));
  for (let changed = true; changed; ) {
    changed = false;
    for (let i = 0; i < x.length; i++) {
      const h = x.reduce((s, v, j) => s + w(i, j) * v, 0),
        next = h ? Math.sign(h) : x[i];
      if (next !== x[i]) changed = true;
      x[i] = next;
    }
  }
  return x;
}
export const damaged = H.map((v, i) => ([3, 8, 14, 21].includes(i) ? -v : v));
function lamps(x, y, state, wrong = []) {
  return state
    .map((v, i) =>
      node(x + 26 * (i % 5), y + 26 * Math.floor(i / 5), v > 0, wrong.includes(i) ? 11 : 8),
    )
    .join('');
}
function plates() {
  const found = recall([H, N], damaged);
  return (
    lamps(52, 58, H) +
    lamps(212, 58, N) +
    line(
      [
        [348, 40],
        [348, 186],
      ],
      dim,
      1.2,
      dash,
    ) +
    lamps(396, 58, damaged, [3, 8, 14, 21]) +
    arrow(516, 110, 552, 110) +
    lamps(574, 58, found) +
    label(104, 214, 'Helion-9', paper, 17) +
    label(264, 214, 'Nereide-7', paper, 17) +
    label(448, 214, t('Alterata', 'Damaged'), amber, 17) +
    label(626, 214, t('Richiamata', 'Recalled'), ice, 17)
  );
}

// Ricordi per lampada, parte ritrovata con non più del 5% di errori. Un decimo delle lampade era alterato.
const loads = [
  [0.02, 1, 1],
  [0.04, 1, 1],
  [0.06, 1, 1],
  [0.08, 0.997, 1],
  [0.1, 0.98, 0.993],
  [0.12, 0.943, 0.967],
  [0.14, 0.884, 0.848],
  [0.16, 0.788, 0.623],
  [0.18, 0.649, 0.357],
  [0.2, 0.502, 0.105],
  [0.22, 0.366, 0.047],
  [0.24, 0.245, 0.005],
];
function capacity() {
  const X = (v) => 98 + 2050 * v,
    Y = (v) => 194 - 156 * v;
  return (
    axes(98, 194, 512, 172) +
    line(
      [
        [X(0.138), 28],
        [X(0.138), 194],
      ],
      rust,
      1.6,
      dash,
    ) +
    [1, 2]
      .map((k) =>
        curve(
          loads.map((r) => [X(r[0]), Y(r[k])]),
          k === 1 ? amber : ice,
        ),
      )
      .join('') +
    loads.map((r) => node(X(r[0]), Y(r[1]), false, 4) + node(X(r[0]), Y(r[2]), true, 4)).join('') +
    [0, 0.5, 1].map((v) => label(62, Y(v) + 6, 100 * v + '%', paper, 16)).join('') +
    [0, 0.05, 0.1, 0.15, 0.2].map((v) => label(X(v), 220, decimal(v), paper, 16)).join('') +
    label(X(0.138) + 40, 44, decimal(0.138), rust, 16) +
    label(646, 150, t('100 lampade', '100 lamps'), amber, 16) +
    label(646, 182, t('400 lampade', '400 lamps'), ice, 16)
  );
}

function note() {
  const words = ['i', 'cani', 'del', 'vicino'];
  return (
    words
      .map((w, i) => {
        const x = 60 + 160 * i;
        return (
          cell(x, 178, 104, 36, w, i === 1 ? 2 : 0) +
          arrow(x + 52, 174, x + 52, 142, dim) +
          cell(x, 98, 104, 42, 'h' + '₁₂₃₄'[i], 1, 20) +
          (i < 3 ? arrow(x + 108, 119, x + 156, 119, ice, 2.4) : '')
        );
      })
      .join('') +
    line(
      [
        [104, 74],
        [104, 54],
        [600, 54],
        [600, 74],
      ],
      dim,
      1.2,
      dash,
    ) +
    label(352, 44, t('Gli stessi pesi', 'The same weights'), amber, 18)
  );
}

// Parole lette dopo il soggetto e bit sul soggetto ancora leggibili, disturbo 0,2.
const echo = [
  [0, 1, 1],
  [1, 1, 1],
  [2, 0.959, 1],
  [3, 0.758, 1],
  [4, 0.502, 1],
  [6, 0.173, 1],
  [8, 0.054, 1],
  [10, 0.017, 1],
  [12, 0.005, 0.999],
  [16, 0, 0.998],
  [20, 0, 0.997],
];
function trace() {
  const X = (n) => 100 + 24 * n,
    Y = (b) => 192 - 142 * b;
  return (
    axes(100, 192, 500, 168) +
    curve(
      echo.map((r) => [X(r[0]), Y(r[1])]),
      amber,
    ) +
    curve(
      echo.map((r) => [X(r[0]), Y(r[2])]),
      ice,
    ) +
    echo.map((r) => node(X(r[0]), Y(r[1]), false, 4) + node(X(r[0]), Y(r[2]), true, 4)).join('') +
    [0, 0.5, 1].map((b) => label(66, Y(b) + 6, decimal(b), paper, 16)).join('') +
    [0, 5, 10, 15, 20].map((n) => label(X(n), 220, n, paper, 16)).join('') +
    label(430, 82, 'w = ' + decimal(1.5), ice, 18) +
    label(262, 112, 'w = ' + decimal(0.8), amber, 18) +
    label(652, 220, t('Parole', 'Words'), dim, 16)
  );
}

function factors() {
  const X = (n) => 110 + 78 * n,
    Y = (v) => 118 - 60 * Math.log10(v);
  return (
    axes(110, 206, 500, 184) +
    line(
      [
        [110, 118],
        [600, 118],
      ],
      faint,
      1.4,
      dash,
    ) +
    [
      [0.6, amber],
      [1.6, ice],
    ]
      .map(
        ([a, c]) =>
          curve(
            repeatList(7, (n) => [X(n), Y(a ** n)]),
            c,
          ) + repeat(7, (n) => node(X(n), Y(a ** n), c === ice, 5)),
      )
      .join('') +
    [0.1, 1, 10].map((v) => label(70, Y(v) + 6, decimal(v), paper, 16)).join('') +
    repeat(7, (n) => label(X(n), 230, n, paper, 16)) +
    label(646, Y(1.6 ** 6) + 6, decimal(16.78), ice, 18) +
    label(646, Y(0.6 ** 6) + 6, decimal(0.047), amber, 18)
  );
}
const repeatList = (n, f) => Array.from({ length: n }, (_, i) => f(i));

function gates() {
  const gate = (x, y, s, name) =>
    rect(x - 20, y - 20, 40, 40, bronze, amber) +
    label(x, y + 7, s, amber, 20) +
    label(x, y - 32, name, dim, 15);
  return (
    line(
      [
        [50, 84],
        [660, 84],
      ],
      ice,
      4,
    ) +
    arrow(600, 84, 668, 84, ice, 4) +
    gate(170, 84, 'f', t('Conserva', 'Keep')) +
    node(330, 84, true, 13) +
    label(330, 91, '+', ice, 20) +
    gate(330, 166, 'i', '') +
    label(330, 214, t('Scrivi', 'Write'), dim, 15) +
    line(
      [
        [330, 146],
        [330, 98],
      ],
      amber,
      2,
    ) +
    line(
      [
        [230, 166],
        [310, 166],
      ],
      dim,
      2,
    ) +
    label(210, 172, 'g', paper, 20) +
    line(
      [
        [500, 84],
        [500, 146],
      ],
      dim,
      2,
    ) +
    gate(500, 166, 'o', '') +
    label(500, 214, t('Mostra', 'Show'), dim, 15) +
    arrow(520, 166, 610, 166, dim, 2) +
    label(632, 172, 'h', paper, 22) +
    label(46, 62, 'c', ice, 22) +
    label(664, 62, 'c′', ice, 22)
  );
}

// Reti di quattro unità che hanno imparato la concordanza, su cento partenze.
const learnt = [
  [8, 100, 100, 100],
  [16, 85, 63, 100],
  [32, 38, 1, 56],
];
function distance() {
  const names = [t('Semplice', 'Simple'), 'LSTM', t('LSTM, porta aperta', 'LSTM, open gate')];
  return (
    line(
      [
        [70, 194],
        [500, 194],
      ],
      dim,
      1.4,
    ) +
    learnt
      .map(
        ([d, ...v], i) =>
          v
            .map((k, j) => {
              const x = 92 + 142 * i + 38 * j,
                c = [rust, amber, ice][j];
              return (
                rect(x, 194 - 1.4 * k, 32, Math.max(1, 1.4 * k), j === 2 ? sea : ink, c) +
                label(x + 16, 186 - 1.4 * k, k, c, 15)
              );
            })
            .join('') + label(146 + 142 * i, 220, d, paper, 18),
      )
      .join('') +
    names.map((n, j) => label(606, 74 + 34 * j, n, [rust, amber, ice][j], 16)).join('') +
    label(596, 220, t('Nomi intermedi', 'Nouns between'), dim, 16)
  );
}

function blend() {
  const row = (y, z, r, h) => {
    const u = Math.tanh(r * h),
      W = 420,
      a = W * z * h,
      b = W * (1 - z) * u;
    return (
      rect(180, y, W, 34, ink, dim) +
      rect(180, y, a, 34, sea, ice) +
      (b > 1 ? rect(180 + a, y, b, 34, bronze, amber) : '') +
      label(104, y + 23, `z ${decimal(z)}  r ${decimal(r)}`, paper, 16) +
      label(646, y + 23, decimal((z * h + (1 - z) * u).toFixed(3)), paper, 18)
    );
  };
  return (
    row(38, 0.8, 0.5, 1) +
    row(94, 0.8, 0, 1) +
    row(150, 0, 0.5, 1) +
    label(280, 220, t('Vecchio stato', 'Old state'), ice, 16) +
    label(480, 220, t('Proposta', 'Proposal'), amber, 16)
  );
}

function luggage() {
  const rows = [
    ['cane nero', 'black'],
    ['cane bianco', 'white'],
  ];
  return (
    rows
      .map(
        ([it], i) =>
          cell(44, 44 + 90 * i, 132, 40, it) +
          arrow(180, 64 + 90 * i, 292, 109, i ? ice : amber, 2),
      )
      .join('') +
    cell(298, 86, 92, 46, '[1]', 2, 22) +
    arrow(394, 109, 500, 64) +
    arrow(394, 109, 500, 154) +
    rows
      .map(
        ([, en], i) =>
          cell(506, 44 + 90 * i, 92, 40, en) + label(640, 70 + 90 * i, '1/2', amber, 20),
      )
      .join('') +
    label(344, 164, t('Riassunto', 'Summary'), dim, 16)
  );
}

const soft = (a) => {
  const e = a.map((x) => Math.exp(Math.tanh(x))),
    s = e.reduce((p, q) => p + q);
  return e.map((x) => x / s);
};
function reread() {
  const names = ['cani', 'del', 'vicino'],
    block = (x, keys, title, cost) => {
      const p = soft(keys);
      let k = 0;
      return (
        names
          .map((n, i) => {
            const on = keys.length === 3 || i > 0,
              v = on ? p[k++] : 0;
            return (
              rect(x + 78, 54 + 42 * i, 190 * v, 26, i ? sea : bronze, i ? ice : amber) +
              label(x + 34, 73 + 42 * i, n, on ? paper : faint, 17) +
              (on
                ? label(x + 104 + 190 * v, 73 + 42 * i, decimal(v.toFixed(2)), i ? ice : amber, 16)
                : '')
            );
          })
          .join('') +
        label(x + 150, 34, title, dim, 16) +
        label(x + 150, 212, decimal(cost) + ' bit', paper, 19)
      );
    };
  return (
    block(24, [1, 0, -1], t('Tre appunti', 'Three notes'), 0.32) +
    line(
      [
        [356, 34],
        [356, 214],
      ],
      dim,
      1.2,
      dash,
    ) +
    block(370, [0, -1], t('Senza il soggetto', 'Without the subject'), 1.847)
  );
}

export const notes = {
  sigle: figure(
    t(
      'Le sigle H e N accese su due quadri di venticinque lampade. Una H con quattro lampade alterate torna alla forma conservata.',
      'The letters H and N lit on two panels of twenty-five lamps. An H with four altered lamps returns to the form stored.',
    ),
    t(
      'A sinistra i due ricordi conservati nei medesimi collegamenti. A destra una sigla giunta con quattro lampade sbagliate, qui ingrandite, e quella richiamata dal quadro.',
      'On the left the two memories kept in the same connections. On the right a letter received with four wrong lamps, enlarged here, and the one recalled by the panel.',
    ),
    plates,
  ),
  capienza: figure(
    t(
      'La parte dei ricordi ritrovati resta vicina al 100% fino a circa un ricordo ogni dieci lampade e poi cade. Con 400 lampade la caduta è più rapida.',
      'The share of memories recovered stays near 100% up to about one memory for every ten lamps and then falls. With 400 lamps the fall is steeper.',
    ),
    t(
      'Ricordi casuali ritrovati con non più del 5% di lampade sbagliate, partendo da copie alterate per un decimo. In orizzontale il numero dei ricordi diviso per quello delle lampade. Il tratteggio è la soglia calcolata per quadri molto grandi.',
      'Random memories recovered with no more than 5% of wrong lamps, starting from copies with a tenth altered. Across, the number of memories divided by the number of lamps. The dashes mark the threshold calculated for very large panels.',
    ),
    capacity,
  ),
  appunto: figure(
    t(
      'Quattro parole alimentano quattro copie dello stesso stadio. Ogni copia riceve anche lo stato della precedente.',
      'Four words feed four copies of the same stage. Each copy also receives the state of the one before.',
    ),
    t(
      'La rete ricorrente disegnata parola per parola. L’appunto h passa da una lettura alla successiva, e i pesi sono sempre i medesimi.',
      'The recurrent network drawn word by word. The note h passes from one reading to the next, and the weights are always the same.',
    ),
    note,
  ),
  eco: figure(
    t(
      'Con w uguale a 0,8 l’informazione sul soggetto scende a mezzo bit dopo quattro parole e quasi a zero dopo dieci. Con w uguale a 1,5 resta vicina a un bit.',
      'With w equal to 0.8 the information about the subject falls to half a bit after four words and almost to zero after ten. With w equal to 1.5 it stays close to one bit.',
    ),
    t(
      'Bit sul numero del soggetto ancora ricavabili dall’appunto, quando ogni copiatura aggiunge un piccolo disturbo. Un peso maggiore di uno rende stabili i due valori.',
      'Bits about the number of the subject still recoverable from the note, when every copying adds a small disturbance. A weight greater than one makes the two values stable.',
    ),
    trace,
  ),
  fattori: figure(
    t(
      'Dopo sei passaggi il fattore 0,6 riduce il segnale a 0,047 e il fattore 1,6 lo porta a 16,78.',
      'After six steps the factor 0.6 reduces the signal to 0.047 and the factor 1.6 takes it to 16.78.',
    ),
    t(
      'Il segnale d’errore che risale da sei passaggi, su scala logaritmica. Due rette in versi opposti, a seconda che il fattore sia minore o maggiore di uno.',
      'The error signal travelling back through six steps, on a logarithmic scale. Two straight lines in opposite directions, according to whether the factor is below or above one.',
    ),
    factors,
  ),
  celle: figure(
    t(
      'La memoria c scorre in linea retta. Una porta decide quanto conservarne, una quanto scrivervi, una quanto mostrarne.',
      'The memory c runs in a straight line. One gate decides how much of it to keep, one how much to write, one how much to show.',
    ),
    t(
      'La cella con tre porte. La memoria percorre la linea azzurra senza attraversare altri stadi. L’appunto mostrato h ne è una lettura.',
      'The cell with three gates. The memory follows the blue line without crossing other stages. The note shown, h, is a reading of it.',
    ),
    gates,
  ),
  lontananza: figure(
    t(
      'Con sedici nomi intermedi riescono 85 reti semplici, 63 LSTM e 100 LSTM con la porta aperta. Con trentadue 38, 1 e 56.',
      'With sixteen nouns between, 85 simple networks, 63 LSTMs and 100 LSTMs with the gate open succeed. With thirty-two 38, 1 and 56.',
    ),
    t(
      'Reti che hanno imparato la concordanza, su cento partenze casuali, al crescere dei nomi interposti fra soggetto e verbo. La porta che conserva la memoria funziona meglio se all’inizio è aperta.',
      'Networks that learnt the agreement, out of a hundred random starts, as the nouns between subject and verb increase. The gate that keeps the memory works better if it is open at the start.',
    ),
    distance,
  ),
  miscela: figure(
    t(
      'Tre nuovi stati, 0,892 con entrambe le vie, 0,8 con la sola via diretta, 0,462 con la sola proposta.',
      'Three new states, 0.892 with both routes, 0.8 with the direct route alone, 0.462 with the proposal alone.',
    ),
    t(
      'Il nuovo stato di una GRU dopo una parola neutra, partendo da uno. L’azzurro è la parte conservata, l’ambra quella ricalcolata.',
      'The new state of a GRU after a neutral word, starting from one. Blue is the part kept, amber the part recalculated.',
    ),
    blend,
  ),
  valigia: figure(
    t(
      '«Cane nero» e «cane bianco» producono lo stesso riassunto e il traduttore assegna un mezzo a ciascun colore.',
      '“Cane nero” and “cane bianco” produce the same summary and the translator assigns one half to each colour.',
    ),
    t(
      'Due frasi diverse ridotte allo stesso riassunto. Chi legge soltanto quello non può più distinguerle.',
      'Two different phrases reduced to the same summary. Whoever reads only that can no longer tell them apart.',
    ),
    luggage,
  ),
  rilettura: figure(
    t(
      'Con tre appunti «cani» riceve 0,59 del peso e il plurale costa 0,32 bit. Senza, «del» e «vicino» si dividono tutto e il costo sale a 1,847.',
      'With three notes “cani” receives 0.59 of the weight and the plural costs 0.32 bits. Without it, “del” and “vicino” share everything and the cost rises to 1.847.',
    ),
    t(
      'Il peso dato a ciascun appunto prima di scegliere il verbo. Tolto il soggetto, i pesi rimasti crescono fino a sommare di nuovo a uno.',
      'The weight given to each note before the verb is chosen. With the subject removed, the remaining weights grow until they add up to one again.',
    ),
    reread,
  ),
};
