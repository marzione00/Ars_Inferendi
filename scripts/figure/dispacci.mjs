// Figure dell'ottavo capitolo. I quattro dispacci sono quelli del laboratorio.
import { corpus, count, merge } from '../../assets/percorso/testo.js';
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
  link,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';
const rust = '#d19573';
const decimal = (value) => t(String(value).replace('.', ','), String(value)).replace('-', '−');
const thousands = (n) => t(n.toLocaleString('de-DE'), n.toLocaleString('en-US'));
const words = corpus.flat();
const once = new Set(words.filter((w) => words.filter((v) => v === w).length === 1));
const word = (x, y, w, s, on, size = 18) =>
  rect(x - w / 2, y - 17, w, 34, on ? bronze : ink, on ? amber : dim) +
  label(x, y + 6, s, on ? amber : paper, size);

// Spoglio dei primi sette capitoli, edizione italiana, commit 45b62e8.
const ranks = [
  [1, 1209],
  [2, 1206],
  [3, 1058],
  [4, 851],
  [6, 589],
  [8, 531],
  [11, 379],
  [15, 344],
  [20, 202],
  [27, 149],
  [37, 108],
  [49, 86],
  [67, 61],
  [90, 46],
  [122, 35],
  [164, 28],
  [222, 22],
  [299, 17],
  [404, 13],
  [546, 9],
  [737, 7],
  [995, 5],
  [1343, 3],
  [1813, 2],
  [2447, 1],
  [3304, 1],
  [4435, 1],
];
// Parole estratte, riserva annunciata e parte nuova nel resto, medie di duecento mescolamenti.
const growth = [
  [678, 43.83, 43.62],
  [1695, 31.75, 31.84],
  [3390, 23.44, 23.5],
  [5085, 19.16, 19.11],
  [6780, 16.38, 16.44],
  [10170, 13.09, 13.13],
  [13560, 11.11, 11.14],
  [16950, 9.73, 9.73],
  [20340, 8.69, 8.74],
  [23730, 7.9, 7.9],
  [27120, 7.27, 7.29],
  [30510, 6.74, 6.72],
];

function rank() {
  const X = (r) => 104 + 132 * Math.log10(r),
    Y = (n) => 198 - 54 * Math.log10(n);
  return (
    line(
      [
        [104, 18],
        [104, 198],
        [612, 198],
      ],
      dim,
      1.4,
    ) +
    line(
      [
        [X(2303), Y(1)],
        [X(4435), Y(1)],
      ],
      amber,
      7,
    ) +
    ranks.map(([r, n]) => node(X(r), Y(n), n > 1, 4.5)).join('') +
    line(
      [
        [586, 142],
        [574, 186],
      ],
      dim,
      1.2,
    ) +
    [1, 10, 100, 1000].map((n) => label(68, Y(n) + 6, thousands(n), paper, 17)).join('') +
    [1, 10, 100, 1000].map((n) => label(X(n), 224, thousands(n), paper, 17)).join('') +
    label(586, 132, t('Una volta sola', 'Only once'), amber, 18) +
    label(660, 224, t('Posto', 'Rank'), dim, 17)
  );
}

function continuations() {
  const verbs = corpus.map((s) => s.at(-1)),
    before = corpus[0].slice(1, 4);
  return [0, 1, 2, 3]
    .map((n) => {
      const y = 38 + 56 * n,
        ctx = n ? before.slice(-n) : [];
      return (
        repeat(3, (i) =>
          i < 3 - n
            ? rect(52 + 78 * i, y - 15, 72, 30, ink, '#4a3b22')
            : word(88 + 78 * i, y, 72, before[i], false, 16),
        ) +
        link(294, 330, y) +
        verbs
          .map((v, i) => {
            const alive = count(corpus, ctx, v)[0] > 0;
            return label(376 + 76 * i, y + 6, v, alive ? (i ? ice : amber) : '#4a3b22', 16);
          })
          .join('') +
        label(680, y + 6, count(corpus, ctx, 'abbaia').join('/'), amber, 18)
      );
    })
    .join('');
}

function reserve() {
  return (
    corpus
      .map((s, j) =>
        s.map((w, i) => word(100 + 108 * i, 38 + 42 * j, 98, w, once.has(w), 17)).join(''),
      )
      .join('') +
    label(316, 222, t('Venti parole', 'Twenty words'), paper, 19) +
    label(532, 222, t('Quattro uniche', 'Four found once'), amber, 19) +
    label(652, 108, '4 / 20', amber, 25)
  );
}

function estimate() {
  const X = (n) => 104 + (n * 500) / 34000,
    Y = (p) => 200 - 3.8 * p;
  return (
    line(
      [
        [104, 18],
        [104, 200],
        [620, 200],
      ],
      dim,
      1.4,
    ) +
    [0, 20, 40].map((p) => label(68, Y(p) + 6, p + '%', paper, 17)).join('') +
    [0, 10000, 20000, 30000].map((n) => label(X(n), 225, thousands(n), paper, 17)).join('') +
    line(
      growth.map(([n, a]) => [X(n), Y(a)]),
      amber,
      2.4,
    ) +
    growth.map(([n, , b]) => node(X(n), Y(b), true, 5)).join('') +
    label(410, 60, t('Riserva annunciata', 'Reserve announced'), amber, 19) +
    label(410, 88, t('Parole nuove nel resto', 'New words in the rest'), ice, 19) +
    label(668, 225, t('Parole', 'Words'), dim, 17)
  );
}

function shares() {
  const verbs = [...corpus.map((s) => s.at(-1)), 'corre'],
    Y = (p) => 190 - 560 * p;
  return (
    line(
      [
        [70, 190],
        [650, 190],
      ],
      dim,
      1.4,
    ) +
    verbs
      .map((v, i) => {
        const x = 128 + 116 * i,
          seen = i < 4;
        return (
          (seen
            ? rect(x - 40, Y(1 / 4), 36, 190 - Y(1 / 4), ink, dim) +
              label(x - 22, Y(1 / 4) - 8, '1/4', dim, 17)
            : label(x - 22, 184, '0', dim, 17)) +
          rect(
            x + 4,
            Y(seen ? 2 / 9 : 1 / 9),
            36,
            190 - Y(seen ? 2 / 9 : 1 / 9),
            seen ? sea : bronze,
            seen ? ice : amber,
          ) +
          label(x + 22, Y(seen ? 2 / 9 : 1 / 9) - 8, seen ? '2/9' : '1/9', seen ? ice : amber, 17) +
          label(x, 217, v, seen ? paper : amber, 18)
        );
      })
      .join('')
  );
}

// Annuncio della novità e lettere di «corre», in proporzione ai bit.
function announcement() {
  const k = 16.6,
    first = Math.log2(5),
    each = Math.log2(27),
    X = (b) => 104 + k * b;
  const known = (y, w, p) => {
    const bits = -Math.log2(p),
      full = -Math.log2((p * 4) / 5);
    return (
      label(56, y + 22, w, paper, 18) +
      rect(X(0), y, k * bits, 32, sea, ice) +
      rect(X(bits), y, k * (full - bits), 32, bronze, amber) +
      label(X(full) + 40, y + 22, decimal(full.toFixed(3)), paper, 18)
    );
  };
  return (
    known(26, 'del', 4 / 20) +
    known(76, 'cane', 2 / 20) +
    label(56, 156, 'corre', amber, 18) +
    rect(X(0), 134, k * first, 32, bronze, amber) +
    repeat(6, (i) => {
      const x = X(first + each * i);
      return (
        rect(x, 134, k * each, 32, sea, ice) + label(x + (k * each) / 2, 156, 'corre␣'[i], ice, 20)
      );
    }) +
    label(X(first / 2) + 2, 156, '!', amber, 20) +
    label(X(first + 6 * each) + 42, 156, decimal((first + 6 * each).toFixed(1)), paper, 18) +
    line(
      [
        [X(0), 198],
        [X(30), 198],
      ],
      dim,
      1.2,
    ) +
    [0, 10, 20, 30].map((b) => label(X(b), 224, b, paper, 17)).join('') +
    label(674, 224, 'bit', dim, 17)
  );
}

// Le fusioni del laboratorio, dalla sequenza dei caratteri in poi.
function merges() {
  let tokens = [...'cane cani cane'];
  const rows = [tokens];
  const pairs = [];
  for (let i = 0; i < 3; i++) {
    const { pair, out } = merge(tokens);
    pairs.push(pair.map((s) => s.replaceAll(' ', '␣')).join(' + '));
    tokens = out;
    rows.push(out);
  }
  return rows
    .map((row, j) => {
      const y = 38 + 56 * j;
      let x = 62;
      const size = 34;
      return (
        row
          .map((s) => {
            const w = size * s.length,
              big = s.length > 1;
            const part =
              rect(x + 2, y - 17, w - 4, 34, big ? sea : ink, big ? ice : dim) +
              label(x + w / 2, y + 7, s.replaceAll(' ', '␣'), big ? ice : paper, 19);
            x += w;
            return part;
          })
          .join('') +
        label(
          626,
          y + 7,
          j ? pairs[j - 1] : row.length + t(' token', ' tokens'),
          j ? amber : dim,
          18,
        )
      );
    })
    .join('');
}

function table() {
  const names = ['cane', 'cani', 'vicino'],
    m = [
      [1, 0],
      [1, 1],
      [0, 1],
    ];
  return (
    names
      .map((w, i) => {
        const y = 52 + 62 * i,
          on = i === 1;
        return (
          label(92, y + 7, w, on ? amber : dim, 20) +
          rect(152, y - 22, 48, 44, on ? bronze : ink, on ? amber : dim) +
          label(176, y + 8, Number(on), on ? amber : dim, 22) +
          label(236, y + 7, '×', dim, 20) +
          m[i]
            .map(
              (v, j) =>
                rect(272 + 62 * j, y - 22, 56, 44, on ? sea : ink, on ? ice : dim) +
                label(300 + 62 * j, y + 8, v, on ? ice : dim, 22),
            )
            .join('')
        );
      })
      .join('') +
    link(412, 494, 114) +
    [1, 1]
      .map(
        (v, j) => rect(516 + 62 * j, 92, 56, 44, sea, ice) + label(544 + 62 * j, 122, v, ice, 22),
      )
      .join('') +
    label(332, 226, 'E', dim, 20) +
    label(575, 166, t('Riga di «cani»', 'Row of “cani”'), dim, 18)
  );
}

function copies() {
  const block = (x, n, own) => {
    const docs = own ? 4 : 3,
      bits = Math.log2(n);
    return (
      repeat(4, (i) => {
        const on = i > 0 || own;
        return (
          rect(
            x + 52 * i,
            34,
            44,
            58,
            on ? (i ? ink : bronze) : 'none',
            on ? (i ? dim : amber) : '#4a3b22',
          ) +
          repeat(3, (j) =>
            on
              ? line(
                  [
                    [x + 52 * i + 9, 48 + 14 * j],
                    [x + 52 * i + 35, 48 + 14 * j],
                  ],
                  i ? dim : amber,
                  2,
                )
              : '',
          )
        );
      }) +
      label(x + 102, 122, docs + t(' dispacci nel registro', ' dispatches kept'), paper, 17) +
      rect(x, 146, 52 * bits, 28, own ? bronze : sea, own ? amber : ice) +
      label(
        x + 102,
        204,
        '1/' + n + ' · ' + decimal(bits.toFixed(3)) + ' bit',
        own ? amber : ice,
        20,
      )
    );
  };
  return block(108, 13, false) + block(410, 7, true);
}

function expense() {
  const doc = corpus[0],
    cost = (m) =>
      doc.map((w, i) => {
        const [a, b] = count(corpus, doc.slice(Math.max(0, i - 2 * m), i), w);
        return Math.log2((b + 10) / (a + 1));
      });
  const k = 33;
  return (
    [0, 1]
      .map((m) => {
        const y = 50 + 92 * m;
        let x = 104;
        const bits = cost(m);
        return (
          label(
            104,
            y - 12,
            m ? t('Trigramma', 'Trigram') : t('Unigramma', 'Unigram'),
            dim,
            17,
          ).replace('text-anchor="middle"', 'text-anchor="start"') +
          bits
            .map((b, i) => {
              const part =
                rect(x, y, k * b, 44, i % 2 ? ink : sea, i % 2 ? dim : ice) +
                label(x + (k * b) / 2, y + 19, doc[i], paper, 16) +
                label(x + (k * b) / 2, y + 38, decimal(b.toFixed(3)), i % 2 ? amber : ice, 15);
              x += k * b;
              return part;
            })
            .join('') +
          label(
            x + 38,
            y + 30,
            decimal(bits.reduce((s, b) => s + b, 0).toFixed(2)),
            m ? ice : rust,
            20,
          )
        );
      })
      .join('') + label(360, 224, t('Bit per parola', 'Bits per word'), dim, 17)
  );
}

export const dispatches = {
  rango: figure(
    t(
      'Frequenza delle voci in ordine decrescente, su scale logaritmiche. Dal posto 2.304 in poi ogni voce compare una volta.',
      'Frequency of the entries in decreasing order, on logarithmic scales. From rank 2,304 onwards every entry appears once.',
    ),
    t(
      'Le parole dei primi sette capitoli di questo libro, nell’edizione italiana, dalla più alla meno frequente. In ordinata il numero delle volte. La discesa quasi rettilinea è la regolarità descritta da Zipf.',
      'The words of the first seven chapters of this book, in the Italian edition, from the most to the least frequent. Vertically, the number of times. The almost straight descent is the regularity described by Zipf.',
    ),
    rank,
  ),
  seguiti: figure(
    t(
      'Con nessuna, una e due parole di contesto restano quattro verbi. Con «cane del vicino» ne restano due.',
      'With no words of context, one and two, four verbs remain. With “cane del vicino” two remain.',
    ),
    t(
      'I seguiti ancora possibili al crescere del contesto. A destra le volte in cui si è letto «abbaia», sul totale delle parole osservate in quel punto.',
      'The continuations still possible as the context grows. On the right, how many times “abbaia” was read, out of all the words observed at that point.',
    ),
    continuations,
  ),
  riserva: figure(
    t(
      'Venti caselle con le parole dei quattro dispacci. I quattro verbi compaiono una volta sola.',
      'Twenty boxes with the words of the four dispatches. The four verbs appear only once.',
    ),
    t(
      'Le parole che diventerebbero una novità se fossero tolte dal registro. Sono quattro su venti, e la riserva è un quinto.',
      'The words that would become a novelty if they were taken out of the register. They are four in twenty, and the reserve is one fifth.',
    ),
    reserve,
  ),
  crescita: figure(
    t(
      'La riserva annunciata scende dal 44 al 7 per cento al crescere del registro e coincide con la parte di parole nuove nel resto.',
      'The reserve announced falls from 44 to 7 per cent as the register grows, and coincides with the share of new words in the rest.',
    ),
    t(
      'La regola di Turing alla prova sulle parole mescolate dei sette capitoli. La linea è la riserva annunciata dal registro, i dischi la parte di parole nuove trovata nel resto. Ogni punto è la media di duecento mescolamenti.',
      'Turing’s rule put to the test on the shuffled words of the seven chapters. The line is the reserve announced by the register, the discs the share of new words found in the rest. Each point is the mean of two hundred shuffles.',
    ),
    estimate,
  ),
  quote: figure(
    t(
      'Con una tacca per voce i quattro verbi noti scendono da 1/4 a 2/9 e «corre» sale da zero a 1/9.',
      'With one tally for each entry the four known verbs fall from 1/4 to 2/9 and “corre” rises from zero to 1/9.',
    ),
    t(
      'Le probabilità dopo «del vicino», prima e dopo l’aggiunta di una tacca per voce. Ciascuno dei quattro verbi cede 1/36. Le quattro cessioni fanno la quota di «corre».',
      'The probabilities after “del vicino”, before and after one tally is added for each entry. Each of the four verbs gives up 1/36. The four contributions make up the share of “corre”.',
    ),
    shares,
  ),
  annuncio: figure(
    t(
      'Con la riserva «del» costa 2,644 bit, «cane» 3,644 e «corre» circa 30,9.',
      'With the reserve “del” costs 2.644 bits, “cane” 3.644 and “corre” about 30.9.',
    ),
    t(
      'Il costo di due parole note e di una nuova, senza contesto. L’ambra è il prezzo della riserva, un piccolo supplemento per le parole note e l’annuncio per quella nuova. Seguono le cinque lettere e il segno di chiusura.',
      'The cost of two known words and a new one, without context. The amber is the price of the reserve, a small supplement for the known words and the announcement for the new one. The five letters and the closing sign follow.',
    ),
    announcement,
  ),
  fusioni: figure(
    t(
      'Quattordici caratteri si riducono a undici, otto e sei token con le prime tre fusioni.',
      'Fourteen characters are reduced to eleven, eight and six tokens by the first three merges.',
    ),
    t(
      'Le prime tre fusioni su «cane cani cane». Ogni riga mostra la sequenza ottenuta, e a destra la coppia appena fusa. Il segno ␣ è uno spazio.',
      'The first three merges on “cane cani cane”. Each row shows the sequence obtained, with the pair just merged on the right. The sign ␣ is a space.',
    ),
    merges,
  ),
  prospetto: figure(
    t(
      'Il vettore (0, 1, 0) sceglie la seconda riga di una tabella di tre righe e due colonne.',
      'The vector (0, 1, 0) chooses the second row of a table with three rows and two columns.',
    ),
    t(
      'La scelta di una riga. I numeri delle voci non selezionate vengono moltiplicati per zero, e in uscita restano le coordinate di «cani».',
      'The choice of a row. The numbers of the entries not selected are multiplied by zero, and the coordinates of “cani” remain at the output.',
    ),
    table,
  ),
  copia: figure(
    t(
      'Senza il dispaccio di prova il verbo costa 3,700 bit, con la copia nel registro 2,807.',
      'Without the test dispatch the verb costs 3.700 bits, with the copy in the register 2.807.',
    ),
    t(
      'Il costo di «abbaia» quando il primo dispaccio è escluso dal registro e quando vi è rimasto. La barra più corta non indica una macchina migliore.',
      'The cost of “abbaia” when the first dispatch is left out of the register and when it has stayed in. The shorter bar does not indicate a better machine.',
    ),
    copies,
  ),
  spesa: figure(
    t(
      'La stessa riga costa 15,72 bit all’unigramma e 12,13 al trigramma. Il primo token costa 3,32 a entrambi.',
      'The same line costs the unigram 15.72 bits and the trigram 12.13. The first token costs both of them 3.32.',
    ),
    t(
      'Il costo di ciascuna parola di «il cane del vicino abbaia», in proporzione ai bit. Il contesto non aiuta sulla prima parola e fa risparmiare di più su «cane».',
      'The cost of each word of “il cane del vicino abbaia”, in proportion to the bits. The context does not help on the first word, and saves most on “cane”.',
    ),
    expense,
  ),
};
