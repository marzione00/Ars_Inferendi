// Figure del tredicesimo capitolo. Le occupazioni si calcolano qui, i costi delle versioni arrotondate sono riportati come dati.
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
  thousands,
  axes,
  curve,
  cell,
  arrow,
} from './tratti.mjs';

const ROOM = (4096 * 40) / 8;
export const size = (b) => (18560 * b) / 8 + 15 * 4;
function forty() {
  const X = (n) => 150 + n / 82;
  return (
    [16, 8, 4]
      .map((b, i) => {
        const n = size(b),
          y = 48 + 50 * i,
          fits = n <= ROOM;
        return (
          label(78, y + 23, b + ' bit', paper, 18) +
          rect(150, y, n / 82, 32, fits ? sea : bronze, fits ? ice : amber) +
          label(X(n) + (b === 8 ? 74 : 48), y + 22, thousands(n), fits ? ice : amber, 17)
        );
      })
      .join('') +
    line(
      [
        [X(ROOM), 34],
        [X(ROOM), 200],
      ],
      paper,
      2,
      dash,
    ) +
    label(X(ROOM), 224, '4.096 × 40 bit'.replace('4.096', thousands(4096)), paper, 17)
  );
}

function estimate() {
  const parts = [
    [t('Tabella delle parole', 'Word table'), 1048576],
    [t('Attenzione', 'Attention'), 2097152],
    [t('Reti interne', 'Inner networks'), 4194304],
  ];
  return (
    parts
      .map(([name, n], i) => {
        const y = 48 + 54 * i,
          W = n / 13000;
        return (
          label(112, y + 24, name, paper, 17) +
          rect(214, y, W, 34, [bronze, sea, sea][i], [amber, ice, ice][i]) +
          label(214 + W + 54, y + 24, n / 2 ** 19 + ' MiB', [amber, ice, ice][i], 18)
        );
      })
      .join('') + label(360, 226, t('Pesi a 16 bit', 'Weights at 16 bits'), dim, 16)
  );
}

function hands() {
  return [0, 1, 6]
    .map((i, k) => {
      const x = 126 + 234 * k,
        y = 112,
        tip = (n, r) => [x + r * Math.cos((n * Math.PI) / 6), y - r * Math.sin((n * Math.PI) / 6)];
      return (
        `<circle cx="${x}" cy="${y}" r="74" fill="${ink}" stroke="${dim}" stroke-width="1.4"/>` +
        repeat(12, (n) => line([tip(n, 68), tip(n, 74)], dim, 1.4)) +
        arrow(x, y, ...tip(i, 62), amber, 3.4) +
        arrow(x, y, ...tip(i + 3, 62), ice, 3.4) +
        label(x, 216, i + t(' e ', ' and ') + (i + 3), paper, 18)
      );
    })
    .join('');
}

function again() {
  const n = 8;
  return [0, 1]
    .map((k) => {
      const x = 62 + 330 * k;
      return (
        repeat(n, (i) =>
          repeat(i + 1, (j) =>
            rect(
              x + 30 * j,
              32 + 19 * i,
              26,
              15,
              !k || j === i ? bronze : sea,
              !k || j === i ? amber : ice,
            ),
          ),
        ) +
        label(
          x + 118,
          212,
          k
            ? t('Con la cache ', 'With the cache ') + n
            : t('Da capo ', 'From scratch ') + (n * (n + 1)) / 2,
          k ? ice : amber,
          17,
        )
      );
    })
    .join('');
}

function crossing() {
  const X = (n) => 108 + n / 8,
    Y = (m) => 196 - 5.2 * m;
  return (
    axes(108, 196, 520, 176) +
    curve(
      [
        [X(0), Y(14)],
        [X(4096), Y(14)],
      ],
      amber,
      3,
    ) +
    curve(
      [
        [X(0), Y(0)],
        [X(4096), Y(32)],
      ],
      ice,
      3,
    ) +
    line(
      [
        [X(1792), Y(14)],
        [X(1792), 196],
      ],
      dim,
      1.4,
      dash,
    ) +
    node(X(1792), Y(14), true, 8) +
    [0, 14, 28].map((m) => label(70, Y(m) + 6, m, paper, 16)).join('') +
    [0, 1792, 4096]
      .map((n) => label(X(n), 222, thousands(n), n === 1792 ? ice : paper, 16))
      .join('') +
    label(X(3300), Y(14) + 24, t('Pesi', 'Weights'), amber, 18) +
    label(X(2650), Y(28), 'Cache', ice, 18) +
    label(70, 30, 'MiB', dim, 15)
  );
}

function rack() {
  return [8, 2, 1]
    .map((g, k) => {
      const x = 44 + 226 * k,
        q = (i) => x + 12 + 24 * i,
        kv = (j) => x + 12 + 24 * ((8 / g) * (j + 0.5) - 0.5);
      return (
        repeat(8, (i) => {
          const j = Math.floor((i * g) / 8);
          return (
            line(
              [
                [q(i), 62],
                [kv(j), 134],
              ],
              dim,
              1.3,
            ) + node(q(i), 54, false, 8)
          );
        }) +
        repeat(g, (j) => rect(kv(j) - 9, 134, 18, 26, sea, ice)) +
        label(x + 96, 194, ['MHA', 'GQA', 'MQA'][k], paper, 18) +
        label(x + 96, 220, 3 * g + ' MiB', ice, 17)
      );
    })
    .join('');
}

// Assegnazioni del laboratorio con un esperto per token.
const shifts = [0, 0, 1, 0, 0, 2];
function turns() {
  const words = ['il', 'cane', 'del', 'vicino', 'abbaia', '.'];
  return (
    words.map((s, i) => cell(108 + 84 * i, 34, 76, 32, s, 0, 16)).join('') +
    shifts
      .map((e, i) => arrow(146 + 84 * i, 70, 190 + 170 * e, 128, [amber, ice, rust][e], 1.8))
      .join('') +
    [0, 1, 2]
      .map((e) => {
        const n = shifts.filter((x) => x === e).length;
        return (
          cell(140 + 170 * e, 132, 100, 40, 'E' + (e + 1), e ? 1 : 2, 19) +
          label(190 + 170 * e, 206, n + (n > 1 ? ' token' + t('', 's') : ' token'), paper, 17)
        );
      })
      .join('')
  );
}

function grid() {
  const X = (v) => 360 + 420 * v,
    marks = Array.from({ length: 15 }, (_, i) => (i - 7) / 10),
    weights = [-0.7, -0.44, -0.08, 0.23, 0.51];
  return (
    line(
      [
        [X(-0.72), 150],
        [X(0.72), 150],
      ],
      dim,
      2,
    ) +
    marks
      .map(
        (m) =>
          line(
            [
              [X(m), 140],
              [X(m), 160],
            ],
            ice,
            2,
          ) + (Math.round(10 * m) % 2 ? '' : label(X(m), 186, decimal(m), paper, 15)),
      )
      .join('') +
    weights
      .map(
        (v) =>
          node(X(v), 84, false, 7) +
          arrow(X(v), 94, X(Math.round(10 * v) / 10), 136, amber) +
          label(X(v), 68, decimal(v), amber, 16),
      )
      .join('') +
    label(360, 224, t('Quindici livelli, quattro bit', 'Fifteen levels, four bits'), dim, 16)
  );
}

// Tutte le quindici tabelle arrotondate, una scala ciascuna, costo sulle quattro frasi di prova.
const rounded = [
  [2, 2.511],
  [3, 1.593],
  [4, 1.619],
  [5, 1.589],
  [6, 1.596],
  [8, 1.578],
];
function precisions() {
  const X = (b) => 60 + 72 * b,
    Y = (c) => 196 - 116 * (c - 1.3);
  return (
    axes(150, 196, 520, 176) +
    line(
      [
        [150, Y(1.5776)],
        [650, Y(1.5776)],
      ],
      amber,
      1.6,
      dash,
    ) +
    curve(
      rounded.map(([b, c]) => [X(b), Y(c)]),
      ice,
    ) +
    rounded.map(([b, c]) => node(X(b), Y(c), true, 6)).join('') +
    [1.5, 2, 2.5].map((c) => label(112, Y(c) + 6, decimal(c), paper, 16)).join('') +
    rounded.map(([b]) => label(X(b), 222, b, paper, 16)).join('') +
    label(520, Y(1.5776) + 26, t('Pesi originali', 'Original weights'), amber, 16) +
    label(X(2) + 44, Y(2.511) + 6, decimal(2.511), ice, 17) +
    label(76, 30, t('Bit/token', 'Bits/token'), dim, 14)
  );
}

export const stores = {
  quaranta: figure(
    t(
      'A 16 bit per peso il piccolo GPT occupa 37.180 byte e supera la memoria del 1946. A 8 bit ne occupa 18.620 e vi entra.',
      'At 16 bits per weight the small GPT takes 37,180 bytes and exceeds the memory of 1946. At 8 bits it takes 18,620 and fits.',
    ),
    t(
      'I byte dei 18.560 pesi del piccolo GPT a tre precisioni. Il tratteggio è la memoria progettata a Princeton nel 1946, 4.096 parole di 40 cifre binarie.',
      'The bytes of the 18,560 weights of the small GPT at three precisions. The dashes mark the memory designed at Princeton in 1946, 4,096 words of 40 binary digits.',
    ),
    forty,
  ),
  preventivo: figure(
    t(
      'Due MiB per la tabella delle parole, quattro per l’attenzione, otto per le reti interne.',
      'Two MiB for the word table, four for attention, eight for the inner networks.',
    ),
    t(
      'Il preventivo per otto blocchi di larghezza 256 e 4.096 voci. Le reti interne occupano più della metà dello spazio.',
      'The estimate for eight blocks of width 256 and 4,096 entries. The inner networks take up more than half of the space.',
    ),
    estimate,
  ),
  lancette: figure(
    t(
      'Tre quadranti. Le due lancette restano sempre ad angolo retto mentre avanzano insieme.',
      'Three dials. The two hands always stay at right angles while they advance together.',
    ),
    t(
      'Domanda, in ambra, e chiave, in azzurro, a tre posti di distanza. Ogni posto vale 30 gradi. Spostandole entrambe l’angolo fra loro non cambia.',
      'Query, in amber, and key, in blue, three places apart. Every place is worth 30 degrees. When both are moved the angle between them does not change.',
    ),
    hands,
  ),
  ricalcolo: figure(
    t(
      'Senza cache otto parole richiedono trentasei letture. Con la cache ne richiedono otto.',
      'Without a cache eight words require thirty-six readings. With the cache they require eight.',
    ),
    t(
      'Una riga per ogni parola generata. In ambra le posizioni calcolate, in azzurro quelle ritrovate nella cache. Sono otto letture in luogo di trentasei.',
      'One line for every word generated. Amber marks the positions calculated, blue those found in the cache. There are eight readings in place of thirty-six.',
    ),
    again,
  ),
  sorpasso: figure(
    t(
      'I pesi occupano 14 MiB a qualunque lunghezza. La cache cresce e li raggiunge a 1.792 posizioni.',
      'The weights take 14 MiB at any length. The cache grows and reaches them at 1,792 positions.',
    ),
    t(
      'Lo spazio richiesto dal modello del preventivo al crescere della conversazione. La cache cresce di 8 KiB per posizione e raggiunge i pesi a 1.792.',
      'The space required by the model of the estimate as the conversation grows. The cache grows by 8 KiB per position and reaches the weights at 1,792.',
    ),
    crossing,
  ),
  rastrelliera: figure(
    t(
      'Otto domande leggono otto raccolte, due oppure una. La cache passa da 24 a 6 e a 3 MiB.',
      'Eight queries read eight collections, two or one. The cache passes from 24 to 6 and to 3 MiB.',
    ),
    t(
      'Otto teste di domanda e le raccolte di chiavi e valori che consultano. In basso lo spazio per 1.024 posizioni e dodici blocchi.',
      'Eight query heads and the collections of keys and values they consult. Below, the space for 1,024 positions and twelve blocks.',
    ),
    rack,
  ),
  turni: figure(
    t(
      'Sei token assegnati a tre esperti. Il primo ne riceve quattro, gli altri uno ciascuno.',
      'Six tokens assigned to three experts. The first receives four, the others one each.',
    ),
    t(
      'Le assegnazioni del laboratorio con un esperto per token. Il primo lavora quattro volte, gli altri una. Se si trovano su macchine diverse, due restano in attesa.',
      'The assignments of the lab with one expert per token. The first works four times, the others once. If they are on different machines, two are left waiting.',
    ),
    turns,
  ),
  griglia: figure(
    t(
      'Cinque pesi vengono portati alla tacca più vicina di una griglia fra −0,7 e 0,7.',
      'Five weights are moved to the nearest mark of a grid between −0.7 and 0.7.',
    ),
    t(
      'L’arrotondamento a quattro bit con una sola scala. Il peso 0,23 diventa 0,2. Il massimo, 0,7, decide la distanza fra le tacche per tutti.',
      'Rounding to four bits with a single scale. The weight 0.23 becomes 0.2. The largest, 0.7, decides the distance between the marks for all.',
    ),
    grid,
  ),
  precisioni: figure(
    t(
      'Da otto a tre bit per peso il costo resta fra 1,578 e 1,619 bit per token. A due bit sale a 2,511.',
      'From eight to three bits per weight the cost stays between 1.578 and 1.619 bits per token. At two bits it rises to 2.511.',
    ),
    t(
      'Il costo delle quattro frasi di prova quando tutti i pesi del piccolo GPT sono arrotondati. In orizzontale i bit per peso. Fino a tre l’effetto è piccolo, a due la previsione si guasta.',
      'The cost of the four test sentences when all the weights of the small GPT are rounded. Across, the bits per weight. Down to three the effect is small, at two the prediction breaks down.',
    ),
    precisions,
  ),
};
