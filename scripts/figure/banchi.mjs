// Figure di «transformer». I pesi del laboratorio sono ricalcolati, le prove ripetute sono riportate come dati.
import { attention } from '../../assets/percorso/attenzione.js';
import { run, tokens } from '../../assets/percorso/decoder.js';
import { w } from '../../assets/percorso/modello.js';
import {
  ice,
  green,
  paper,
  ink,
  sea,
  moss,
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

const words = ['il', 'cane', 'del', 'vicino'];
function relay() {
  const X = (i) => 74 + 152 * i;
  return (
    words
      .map(
        (s, i) =>
          cell(X(i), 40, 100, 38, s, i === 1 ? 2 : 0) +
          (i < 3 ? arrow(X(i) + 104, 59, X(i) + 148, 59) : ''),
      )
      .join('') +
    words.map((s, i) => cell(X(i), 160, 100, 38, s, i === 1 ? 2 : i === 3 ? 1 : 0)).join('') +
    [0, 1, 2]
      .map((i) => {
        const a = X(i) + 50,
          b = X(3) + 50;
        return line(
          Array.from({ length: 21 }, (_, k) => {
            const u = k / 20;
            return [a + (b - a) * u, 158 - (30 + 12 * (2 - i)) * 4 * u * (1 - u) * 0.8];
          }),
          i === 1 ? green : dim,
          i === 1 ? 3 : 1.4,
        );
      })
      .join('') +
    label(360, 30, '', dim) +
    label(360, 226, t('Ogni parola interroga le altre', 'Every word questions the others'), ice, 16)
  );
}

function desks() {
  const x = [
      [1, 0],
      [1, 1],
      [0, 1],
      [1, -1],
    ],
    v = (a) => '(' + a.map((n) => String(n).replace('-', '−')).join(', ') + ')';
  const names = ['Query', 'Key', 'Value'],
    maps = [(a) => a, ([a, b]) => [b, a], ([a, b]) => [a, 2 * b]];
  return (
    words
      .map(
        (s, i) =>
          label(76, 78 + 42 * i, s, i === 3 ? ice : paper, 18) +
          maps
            .map((f, j) =>
              cell(
                150 + 180 * j,
                54 + 42 * i,
                150,
                34,
                v(f(x[i])),
                j === 0 ? (i === 3 ? 1 : 3) : j === 1 ? 2 : 0,
                17,
              ),
            )
            .join(''),
      )
      .join('') +
    names.map((n, j) => label(225 + 180 * j, 38, n, [ice, green, paper][j], 17)).join('')
  );
}

function average() {
  const values = [
      [1, 0],
      [1, 2],
      [0, 2],
      [1, -2],
    ],
    { weights, result } = attention(),
    X = (a) => 230 + 190 * a,
    Y = (b) => 124 - 46 * b;
  const [px, py] = result[3];
  return (
    line(
      [
        [180, Y(0)],
        [560, Y(0)],
      ],
      faint,
      1.2,
    ) +
    line(
      [
        [X(0), 24],
        [X(0), 226],
      ],
      faint,
      1.2,
    ) +
    values
      .map(([a, b]) =>
        line(
          [
            [X(a), Y(b)],
            [X(px), Y(py)],
          ],
          dim,
          1.2,
          dash,
        ),
      )
      .join('') +
    values
      .map(
        ([a, b], i) =>
          node(X(a), Y(b), false, 4 + 18 * weights[3][i]) +
          label(
            X(a) + (a ? 70 : -72),
            Y(b) + 6,
            words[i] + '  ' + decimal(weights[3][i].toFixed(3)),
            green,
            17,
          ),
      )
      .join('') +
    node(X(px), Y(py), true, 10) +
    label(
      X(px) - 14,
      Y(py) + 104,
      '(' + decimal(px.toFixed(3)) + t('; ', ', ') + decimal(py.toFixed(3)) + ')',
      ice,
      17,
    )
  );
}

// Dieci chiavi casuali, quattromila estrazioni per dimensione.
const spread = [
  [1, 0.268, 0.268],
  [4, 0.496, 0.308],
  [16, 0.723, 0.312],
  [64, 0.865, 0.319],
  [256, 0.933, 0.321],
];
function root() {
  const X = (d) => 110 + 60 * Math.log2(d),
    Y = (p) => 194 - 160 * p;
  return (
    axes(110, 194, 510, 172) +
    [1, 2]
      .map((k) =>
        curve(
          spread.map((r) => [X(r[0]), Y(r[k])]),
          k === 1 ? rust : ice,
        ),
      )
      .join('') +
    spread.map((r) => node(X(r[0]), Y(r[1]), false, 5) + node(X(r[0]), Y(r[2]), true, 5)).join('') +
    [0, 0.5, 1].map((p) => label(74, Y(p) + 6, decimal(p), paper, 16)).join('') +
    spread.map(([d]) => label(X(d), 220, d, paper, 16)).join('') +
    label(300, 62, t('Senza divisore', 'Without divisor'), rust, 17) +
    label(480, 170, t('Con il divisore', 'With the divisor'), ice, 17) +
    label(662, 220, 'd', dim, 17)
  );
}

// Addestramenti di 120 passi dagli stessi pesi, bit per token sulle quattro frasi di prova.
const peeks = [
  [0, 4.773, 4.685, 4.685],
  [20, 1.712, 3.416, 1.954],
  [40, 0.903, 3.402, 1.73],
  [60, 0.154, 3.394, 1.2],
  [80, 0.073, 3.584, 1.468],
  [100, 0.044, 3.619, 1.308],
  [120, 0.032, 3.689, 1.578],
];
function peek() {
  const X = (s) => 96 + 3.6 * s,
    Y = (b) => 196 - 34 * b;
  return (
    axes(96, 196, 450, 176) +
    [
      [1, rust, dash],
      [2, rust],
      [3, ice],
    ]
      .map(([k, c, d]) =>
        curve(
          peeks.map((r) => [X(r[0]), Y(r[k])]),
          c,
          2.6,
          d,
        ),
      )
      .join('') +
    [0, 2, 4].map((b) => label(66, Y(b) + 6, b, paper, 16)).join('') +
    [0, 40, 80, 120].map((s) => label(X(s), 222, s, paper, 16)).join('') +
    label(626, Y(3.689) + 6, t('La sera', 'In the evening'), rust, 16) +
    label(626, Y(1.578) + 6, t('Con la maschera', 'With the mask'), ice, 16) +
    label(626, Y(0.032) + 2, t('In archivio', 'In the archive'), rust, 16)
  );
}

function swap() {
  const row = (y, order, tone) =>
    order.map((s, i) => cell(70 + 118 * i, y, 106, 38, s, i === 1 ? 1 : i > 1 ? tone : 0)).join('');
  const out = attention(undefined, false)
    .result[1].map((x) => decimal(x.toFixed(3)))
    .join(t('; ', ', '));
  return (
    row(52, words, 2) +
    row(152, ['il', 'cane', 'vicino', 'del'], 2) +
    arrow(359, 94, 477, 148, green, 2) +
    arrow(477, 94, 359, 148, green, 2) +
    label(622, 78, '(' + out + ')', ice, 17) +
    label(622, 178, '(' + out + ')', ice, 17)
  );
}

function heads() {
  const grid = ['il cane del vicino', 'i cani del vicino'].map((s) =>
    run(w, tokens(s)).blocks[0].att[0].at(-1),
  );
  return (
    grid
      .map((p, k) => {
        const x = 40 + 350 * k,
          names = [t('inizio', 'start'), k ? 'i' : 'il', k ? 'cani' : 'cane', 'del', 'vicino'];
        return p
          .map(
            (v, i) =>
              label(x + 36, 58 + 36 * i, names[i], i === 2 ? green : paper, 17) +
              rect(
                x + 80,
                42 + 36 * i,
                Math.max(1.5, 170 * v),
                22,
                i === 2 ? moss : sea,
                i === 2 ? green : ice,
              ) +
              label(
                x + 108 + 170 * v,
                58 + 36 * i,
                decimal(v.toFixed(2)),
                i === 2 ? green : ice,
                15,
              ),
          )
          .join('');
      })
      .join('') +
    line(
      [
        [362, 34],
        [362, 214],
      ],
      dim,
      1.2,
      dash,
    )
  );
}

function residual() {
  const branch = (x, name) =>
    line(
      [
        [x, 172],
        [x, 92],
        [x + 44, 92],
      ],
      dim,
      2,
    ) +
    cell(x + 46, 72, 128, 40, name, 1, 17) +
    line(
      [
        [x + 174, 92],
        [x + 214, 92],
        [x + 214, 158],
      ],
      dim,
      2,
    ) +
    node(x + 214, 172, false, 13) +
    label(x + 214, 179, '+', green, 20);
  return (
    line(
      [
        [46, 172],
        [660, 172],
      ],
      green,
      4,
    ) +
    arrow(600, 172, 676, 172, green, 4) +
    branch(108, t('Attenzione', 'Attention')) +
    branch(382, 'FFN') +
    label(44, 154, 'x', green, 21) +
    label(352, 154, 'u', green, 21) +
    label(664, 154, 'y', green, 21) +
    label(360, 220, t('La copia conservata', 'The copy kept'), green, 16)
  );
}

function permits() {
  const kinds = [
    ['BERT', () => true],
    ['GPT', (i, j) => j <= i],
    ['T5', (i, j) => (i < 2 ? j < 2 : j <= i)],
  ];
  return kinds
    .map(([name, ok], k) => {
      const x = 74 + 220 * k;
      return (
        repeat(4, (i) =>
          repeat(4, (j) =>
            rect(x + 34 * j, 34 + 34 * i, 30, 30, ok(i, j) ? sea : ink, ok(i, j) ? ice : faint),
          ),
        ) + label(x + 66, 208, name, k === 1 ? green : paper, 19)
      );
    })
    .join('');
}

export const readers = {
  staffetta: figure(
    t(
      'In alto l’indizio su «cane» passa di mano in mano fino a «vicino». In basso «vicino» lo consulta direttamente.',
      'Above, the clue about “cane” passes from hand to hand as far as “vicino”. Below, “vicino” consults it directly.',
    ),
    t(
      'Due modi di portare il soggetto fino al verbo. L’appunto passa per tutte le parole intermedie. La consultazione ne raggiunge una qualunque in un solo passaggio.',
      'Two ways of bringing the subject as far as the verb. The note passes through all the words in between. Consultation reaches any of them in a single step.',
    ),
    relay,
  ),
  banchi: figure(
    t(
      'Per ciascuna delle quattro parole una query, una chiave e un valore di due numeri.',
      'For each of the four words a query, a key and a value of two numbers.',
    ),
    t(
      'Le tre liste ricavate da ogni parola nel laboratorio. In azzurro la domanda di «vicino», in verde le intestazioni con cui la si confronta.',
      'The three lists obtained from every word in the lab. In blue the question of “vicino”, in green the headings with which it is compared.',
    ),
    desks,
  ),
  leggio: figure(
    t(
      'I quattro valori come punti del piano. La media pesata cade in 0,461 e 1,480, più vicina a «del».',
      'The four values as points of the plane. The weighted mean falls at 0.461 and 1.480, closer to “del”.',
    ),
    t(
      'L’uscita di «vicino» come baricentro dei quattro valori. L’ampiezza dei dischi è proporzionale al peso.',
      'The output of “vicino” as the centre of gravity of the four values. The size of the discs follows the weight.',
    ),
    average,
  ),
  radice: figure(
    t(
      'Senza divisore il peso maggiore sale da 0,27 a 0,93 al crescere della dimensione. Con il divisore resta intorno a 0,32.',
      'Without the divisor the largest weight rises from 0.27 to 0.93 as the dimension grows. With the divisor it stays around 0.32.',
    ),
    t(
      'Il peso maggiore fra dieci chiavi casuali, in media su quattromila estrazioni, al crescere del numero d delle coordinate.',
      'The largest weight among ten random keys, averaged over four thousand draws, as the number d of coordinates grows.',
    ),
    root,
  ),
  sbirciata: figure(
    t(
      'Senza maschera il costo in archivio scende a 0,032 bit per token e quello della sera resta a 3,689. Con la maschera è 1,578.',
      'Without the mask the cost in the archive falls to 0.032 bits per token and that of the evening stays at 3.689. With the mask it is 1.578.',
    ),
    t(
      'Bit per token su frasi mai viste, durante 120 correzioni. La macchina che poteva leggere in avanti, in rosso, è quasi perfetta finché la risposta è sul foglio. Quando manca, il tratto continuo, fa molto peggio di quella mascherata.',
      'Bits per token on sentences never seen, during 120 corrections. The machine that could read ahead, in red, is almost perfect as long as the answer is on the sheet. When it is missing, the solid line, it does much worse than the masked one.',
    ),
    peek,
  ),
  scambio: figure(
    t(
      'Scambiando «del» e «vicino» l’uscita alla posizione di «cane» non cambia.',
      'When “del” and “vicino” are exchanged the output at the position of “cane” does not change.',
    ),
    t(
      'L’uscita alla seconda posizione prima e dopo lo scambio di due foglietti successivi, con accesso libero e senza informazione sul posto. La somma non dipende dall’ordine degli addendi.',
      'The output at the second position before and after two later slips are exchanged, with free access and no information about place. The sum does not depend on the order of its terms.',
    ),
    swap,
  ),
  testine: figure(
    t(
      'Dalla posizione di «vicino» una testa addestrata dà 0,96 a «cane» e 0,84 a «cani».',
      'From the position of “vicino” a trained head gives 0.96 to “cane” and 0.84 to “cani”.',
    ),
    t(
      'I pesi con cui la prima testa del modello addestrato legge dalla posizione di «vicino». Nessuno le aveva indicato il soggetto.',
      'The weights with which the first head of the trained model reads from the position of “vicino”. Nobody had pointed out the subject to it.',
    ),
    heads,
  ),
  residuo: figure(
    t(
      'Il vettore prosegue lungo una linea. Due rami ne leggono una copia e vi sommano una correzione.',
      'The vector continues along a line. Two branches read a copy of it and add a correction.',
    ),
    t(
      'Un blocco. La linea in verde porta il vettore iniziale fino in fondo. Attenzione e rete interna vi aggiungono ciascuna il proprio contributo.',
      'One block. The green line carries the initial vector to the end. Attention and the inner network each add their own contribution to it.',
    ),
    residual,
  ),
  permessi: figure(
    t(
      'BERT permette ogni lettura. GPT permette di leggere la posizione corrente e le precedenti. In T5 la risposta può consultare tutta la richiesta e la parte di risposta già disponibile.',
      'BERT allows all positions to interact. GPT allows each position to read itself and earlier positions. In T5 the answer can draw on the whole request and the answer so far.',
    ),
    t(
      'Chi può leggere chi in tre famiglie di modelli. Righe e colonne sono posizioni, in azzurro gli accessi permessi. In T5 le prime due posizioni contengono la richiesta.',
      'Who can read whom in three families of models. Rows and columns are positions, with permitted access in blue. In T5 the first two positions hold the request.',
    ),
    permits,
  ),
};
