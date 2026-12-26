import { binaryEntropy } from '../../assets/common/informazione.js';
import {
  plane,
  ice,
  amber,
  paper,
  copper,
  sea,
  bronze,
  dim,
  ink,
  t,
  line,
  repeat,
  rect,
  label,
  scale,
  node,
  link,
  oval,
  figure,
} from './incisione.mjs';
import { magnetReading, month, centralBand } from '../../informazione/calcoli.js';
import { tokenReading } from '../../informazione/esempi.js';
import { fmt } from '../../assets/percorso/grafica.js';

// Due recipienti su supporti torniti, uniti da un conduttore di rame.
function vessel(x, hot) {
  const p = plane(x, 154, 0.96),
    c = hot ? amber : ice;
  const alloy = hot ? 'brass' : 'teal';
  return (
    p.base(128, 88, 'wood', 0) +
    p.disc(0, 0, 0, 47, 7, 'brass') +
    p.disc(0, 0, 7, 43, 53, alloy) +
    repeat(14, (i) => {
      const a = (i / 13) * Math.PI - Math.PI / 4;
      const u = Math.cos(a) * 43,
        v = Math.sin(a) * 43;
      return p.wire(
        [
          [u, v, 12],
          [u, v, 54],
        ],
        hot ? copper : '#51868e',
        1,
      );
    }) +
    p.disc(0, 0, 60, 46, 5, 'wood') +
    p.disc(0, 0, 65, 41, 3, alloy) +
    p.ring(0, 0, 69, 34, hot ? bronze : sea, c) +
    p.disc(0, 0, 69, 9, 10, 'brass') +
    p.disc(0, 0, 79, 5, 55, 'dark') +
    line(
      [
        [x, 79],
        [x, hot ? 32 : 55],
      ],
      c,
      3,
    ) +
    repeat(7, (i) =>
      line(
        [
          [x + 7, 27 + i * 8],
          [x + (i % 3 ? 11 : 17), 27 + i * 8],
        ],
        paper,
        1,
      ),
    ) +
    label(x, 227, hot ? '400 K' : '300 K', c, 22)
  );
}
function heat() {
  return (
    line(
      [
        [165, 134],
        [558, 134],
      ],
      copper,
      14,
    ) +
    line(
      [
        [165, 135],
        [558, 135],
      ],
      bronze,
      10,
    ) +
    line(
      [
        [165, 131],
        [558, 131],
      ],
      amber,
      1,
    ) +
    vessel(156, true) +
    vessel(564, false) +
    link(275, 445, 93, amber) +
    label(360, 69, 'Q = 12 J', paper, 24) +
    label(360, 191, 'ΔS ≈ ' + fmt(0.01, 2) + ' J/K', paper, 22)
  );
}
function magnets() {
  return repeat(4, (i) => {
    const x = 108 + i * 168,
      up = i < 2,
      d = up ? -1 : 1,
      c = up ? ice : amber;
    const p = plane(x, 146, 0.92);
    return (
      p.base(104, 72, 'wood', 0) +
      p.disc(0, 0, 0, 32, 8, 'brass') +
      p.disc(0, 0, 8, 19, 10, 'teal') +
      p.disc(0, 0, 18, 6, 40, 'brass') +
      oval(x, 89, 51, 51, bronze, copper, 2) +
      oval(x, 89, 46, 46, ink, c, 1) +
      repeat(24, (j) => {
        const a = (j * Math.PI) / 12;
        return line(
          [j % 3 ? 40 : 36, 44].map((r) => [x + Math.cos(a) * r, 89 + Math.sin(a) * r]),
          j % 3 ? dim : paper,
          1.3,
        );
      }) +
      line(
        [
          [x, 89 - 26 * d],
          [x, 89 + 28 * d],
        ],
        c,
        4,
      ) +
      line(
        [
          [x - 10, 89 + 14 * d],
          [x, 89 + 28 * d],
          [x + 10, 89 + 14 * d],
        ],
        c,
        4,
      ) +
      node(x, 89, up, 5) +
      label(x, 221, Number(up), c, 25)
    );
  });
}
function columns() {
  return repeat(5, (k) => {
    const x = 102 + 129 * k,
      { states } = magnetReading(k);
    return (
      label(x, 37, 'K = ' + k, k === 2 ? ice : paper, 21) +
      states
        .map((state, j) => {
          const y = 61 + 24 * j;
          return (
            rect(x - 48, y - 15, 96, 21, k === 2 ? sea : bronze, k === 2 ? ice : dim) +
            label(x, y + 2, state.split('').join('  '), paper, 18)
          );
        })
        .join('') +
      label(x, 226, 'Ω = ' + states.length, k === 2 ? ice : amber, 20)
    );
  });
}
function account() {
  return (
    label(237, 40, t('Lettura', 'Reading'), ice) +
    label(500, 40, t('Incertezza residua', 'Residual uncertainty'), amber) +
    [2, 1, 4]
      .map((k, i) => {
        const y = 60 + 50 * i,
          { information, remaining } = magnetReading(k);
        const w = information * 123;
        return (
          label(84, y + 24, 'K = ' + k, paper, 20) +
          rect(148, y, w, 34, sea, ice) +
          label(148 + w / 2, y + 24, fmt(information, 3), ice, 21) +
          (remaining
            ? rect(148 + w, y, remaining * 123, 34, bronze, amber) +
              label(148 + w + remaining * 61.5, y + 24, fmt(remaining, 3), amber, 21)
            : '')
        );
      })
      .join('') +
    scale(148, 208, 492, 4) +
    repeat(5, (i) => label(148 + i * 123, 229, i + (i === 4 ? t(' bit', ' bits') : ''), paper, 16))
  );
}
function fluctuations() {
  return (
    label(360, 34, '0,4 ≤ K/N ≤ 0,6'.replaceAll(',', t(',', '.')), paper) +
    [4, 20, 100]
      .map((n, i) => {
        const y = 52 + 48 * i;
        const probability = centralBand(n);
        return (
          label(96, y + 22, 'N = ' + n, amber, 21) +
          rect(172, y, 398, 28, ink, dim) +
          rect(172, y, 398 * probability, 28, sea, ice) +
          label(627, y + 22, fmt(100 * probability, 1) + '%', ice)
        );
      })
      .join('') +
    scale(172, 203, 398, 20) +
    repeat(5, (i) => label(172 + i * 99.5, 226, i * 25 + '%', paper, 17))
  );
}
function levels() {
  return (
    label(196, 39, t('Energia', 'Energy'), paper) +
    label(505, 39, t('Peso relativo', 'Relative weight'), paper) +
    line(
      [
        [82, 79],
        [82, 180],
      ],
      dim,
      2,
    ) +
    repeat(2, (i) => {
      const y = 79 + 101 * i;
      return (
        label(49, y + 7, i ? '0' : 'ε', paper, 23) +
        line(
          [
            [82, y],
            [312, y],
          ],
          i ? amber : ice,
          3,
        ) +
        label(197, y - 10, i ? '↓' : '↑', i ? amber : ice, 24) +
        repeat(i ? 3 : 1, (j) => {
          const p = plane(412 + j * 65, y + 7);
          return p.disc(0, 0, 0, 21, 6, 'wood') + p.disc(0, 0, 6, 19, 9, i ? 'brass' : 'cyan');
        }) +
        label(631, y + 4, i ? '3/4' : '1/4', i ? amber : ice, 24)
      );
    }) +
    label(196, 222, 'βε = ln 3', paper, 19) +
    label(497, 222, t('Probabilità normalizzate', 'Normalised probabilities'), paper, 18)
  );
}
function archive() {
  const dry = 0.99 ** 30,
    average = dry * month(false).code.length + (1 - dry) * month(true).code.length;
  const lengths = [30, average, 30 * binaryEntropy(0.01)];
  return (
    [
      t('Cifre fisse', 'Fixed length'),
      t('Codice mensile', 'Monthly code'),
      t('Entropia', 'Entropy'),
    ]
      .map((title, i) => {
        const y = 43 + i * 55;
        return (
          label(117, y + 22, title, paper, 20) +
          rect(220, y, 12 * lengths[i], 29, i ? sea : bronze, i ? ice : amber) +
          label(635, y + 22, fmt(lengths[i], 3), i ? ice : amber, 20)
        );
      })
      .join('') +
    scale(220, 204, 360, 30) +
    repeat(4, (i) =>
      label(220 + i * 120, 227, i * 10 + (i === 3 ? t(' bit', ' bits') : ''), paper, 17),
    )
  );
}
function channel() {
  const xs = [159, 561],
    ys = [69, 183];
  return (
    line(
      [
        [180, ys[0]],
        [540, ys[1]],
      ],
      dim,
      2,
      'stroke-dasharray="6 4"',
    ) +
    line(
      [
        [180, ys[1]],
        [540, ys[0]],
      ],
      dim,
      2,
      'stroke-dasharray="6 4"',
    ) +
    repeat(2, (i) => {
      const y = ys[i];
      return (
        node(xs[0], y, !i, 21) +
        node(xs[1], y, !i, 21) +
        link(181, 537, y, i ? amber : ice) +
        label(xs[0], y + 7, i, paper) +
        label(xs[1], y + 7, i, paper) +
        label(360, y + (i ? 30 : -13), '45', i ? amber : ice, 22) +
        label(258, y + (i ? -36 : 48), '5', paper, 21)
      );
    }) +
    label(78, 133, 'X', paper, 27) +
    label(644, 133, 'Y', paper, 27)
  );
}
function grammar() {
  return (
    ['il cane', 'i cani']
      .map((subject, i) => {
        const y = 61 + i * 75;
        const { cost } = tokenReading(subject + ' del vicino', 'abbaia');
        return (
          label(106, y + 20, subject, i ? amber : ice, 21) +
          rect(194, y, 40 * cost, 31, i ? bronze : sea, i ? amber : ice) +
          label(623, y + 21, fmt(cost, 3), paper, 21)
        );
      })
      .join('') +
    label(377, 36, '−log₂ Q(«abbaia» | …)', paper, 21) +
    scale(194, 199, 400, 10) +
    repeat(6, (i) =>
      label(194 + 80 * i, 223, 2 * i + (i === 5 ? t(' bit', ' bits') : ''), paper, 17),
    )
  );
}

export const physics = {
  calore: figure(
    t(
      'Dodici joule passano dal corpo a 400 kelvin a quello a 300 kelvin.',
      'Twelve joules pass from a body at 400 kelvin to one at 300 kelvin.',
    ),
    t(
      'Per uno stesso passaggio di calore l’aumento di entropia nel corpo freddo supera la diminuzione nel corpo caldo. I valori si riferiscono a un breve intervallo dello scambio.',
      'For a given transfer of heat the cold body gains more entropy than the hot body loses. The values refer to a short interval during the transfer.',
    ),
    heat,
  ),
  magneti: figure(
    t(
      'Le prime due frecce puntano in alto e le altre due in basso. La fotografia è 1100.',
      'The first two arrows point up and the other two down. The photograph is 1100.',
    ),
    t(
      'I quattro siti sono distinguibili. Scambiando il secondo magnete col terzo si passa da 1100 a 1010 e il contatore segna ancora due.',
      'The four sites are distinguishable. Exchanging the second magnet with the third changes 1100 to 1010 while the counter still reads two.',
    ),
    magnets,
  ),
  molteplicita: figure(
    t(
      'Le sedici configurazioni si ripartiscono in cinque gruppi di 1, 4, 6, 4 e 1 elementi.',
      'The sixteen configurations fall into five groups of 1, 4, 6, 4 and 1.',
    ),
    t(
      'Ogni riga di quattro cifre rappresenta una fotografia. Le colonne raggruppano le fotografie con la stessa lettura K. Il numero di righe di ciascuna colonna è la molteplicità Ω.',
      'Each four-digit string is one photograph. Columns group photographs with the same reading K. The number of entries in a column is its multiplicity Ω.',
    ),
    columns,
  ),
  registro: figure(
    t(
      'Quattro bit divisi fra informazione ricevuta e incertezza residua per le letture 2, 1 e 4.',
      'Four bits divided between information received and remaining uncertainty for readings 2, 1 and 4.',
    ),
    t(
      'La prima parte del dispaccio, in azzurro, identifica la colonna della tavola precedente. La seconda, in ocra, individua la riga. I numeri sono costi ideali in bit.',
      'The first part of the dispatch, in blue, selects a column of the preceding plate. The second, in ochre, identifies the row. The numbers are ideal costs in bits.',
    ),
    account,
  ),
  fluttuazioni: figure(
    t(
      'Fra il 40 e il 60 per cento di frecce in alto si trova il 37,5% delle fotografie di quattro magneti e oltre il 96% di quelle di cento.',
      'Between 40 and 60 per cent of arrows point up in 37.5% of four-magnet photographs and over 96% of hundred-magnet photographs.',
    ),
    t(
      'Per ciascun banco la lunghezza azzurra indica la probabilità di una lettura nella fascia centrale, estremi inclusi. Si assume che le frecce siano indipendenti ed equiprobabili nei due versi.',
      'For each bench the blue length gives the probability of a reading in the central band, endpoints included. Arrows are independent with both directions equally probable.',
    ),
    fluctuations,
  ),
  livelli: figure(
    t(
      'Il livello superiore ha un peso contro i tre del livello inferiore. Le probabilità sono un quarto e tre quarti.',
      'The upper level has weight one against three for the lower level. Their probabilities are one quarter and three quarters.',
    ),
    t(
      'L’altezza a sinistra indica l’energia. I dischi a destra rappresentano i pesi relativi dei due stati. Dividendo ciascun peso per la loro somma si ottengono le probabilità.',
      'Height on the left represents energy. The discs on the right show the relative weights of the two states. Dividing each weight by their sum gives the probabilities.',
    ),
    levels,
  ),
  archivio: figure(
    t(
      'Trenta bit a lunghezza fissa, circa 8,81 con il codice del mese e 2,42 di entropia.',
      'Thirty bits at fixed length, about 8.81 for the monthly code and 2.42 bits of entropy.',
    ),
    t(
      'Cifre per trenta giorni indipendenti di Helion-9. La barra centrale è una lunghezza media effettiva. L’ultima misura l’entropia del blocco di trenta giorni.',
      'Bits for thirty independent days at Helion-9. The middle bar is an actual mean length. The bottom bar measures the entropy of the thirty-day block.',
    ),
    archive,
  ),
  linea: figure(
    t(
      'Su cento trasmissioni ci si attendono 45 zeri e 45 uni intatti, con cinque errori per verso.',
      'In one hundred transmissions we expect 45 zeros and 45 ones intact, with five errors in each direction.',
    ),
    t(
      'A sinistra si leggono le cifre inviate da Nereide-7, a destra quelle ricevute. Le diagonali tratteggiate contano le inversioni attese su cento trasmissioni con probabilità di errore del 10%.',
      'Nereide-7 sends the digits on the left and the receiver records those on the right. Dashed diagonals count expected flips in a hundred transmissions at a 10% error rate.',
    ),
    channel,
  ),
  accordo: figure(
    t(
      'Il costo di abbaia cresce da circa 0,043 a 8,981 bit cambiando il soggetto dal singolare al plurale.',
      'The cost of abbaia rises from about 0.043 to 8.981 bits when the subject changes from singular to plural.',
    ),
    t(
      'Entrambi i prefissi terminano con «del vicino». Le lunghezze indicano la sorpresa dello stesso verbo singolare calcolata sui pesi del piccolo GPT del libro.',
      'Both prefixes end in “del vicino”. The lengths show the surprise of the same singular verb computed using the weights of the book’s tiny GPT.',
    ),
    grammar,
  ),
};
