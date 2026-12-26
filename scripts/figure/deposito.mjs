// Figure del terzo capitolo. Le strisce, i conteggi e gli estremi degli intervalli
// sono quelli del testo. Le scale sono dichiarate accanto a ogni disegno.
import {
  plane,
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
  scale,
  link,
  node,
  tape,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';

// Spoglio di Markov. Percentuale di vocali secondo la lettera precedente.
function vowels() {
  const rows = [
    [43.2, t('Tutte le lettere', 'All letters'), paper, bronze],
    [12.8, t('Dopo una vocale', 'After a vowel'), ice, sea],
    [66.3, t('Dopo una consonante', 'After a consonant'), amber, bronze],
  ];
  return (
    rows
      .map(([value, name, edge, fill], i) => {
        const y = 34 + 52 * i,
          w = 4 * value;
        return (
          label(134, y + 22, name, edge, 18) +
          rect(252, y, w, 30, fill, edge) +
          label(252 + w + 39, y + 22, t(String(value).replace('.', ','), value) + '%', edge, 19)
        );
      })
      .join('') +
    scale(252, 205, 400, 10) +
    repeat(3, (i) => label(252 + 200 * i, 229, i * 50 + '%', dim, 17))
  );
}

// Il lettore e il suo gemello hanno la stessa forma e la stessa tacca di regolazione.
function twins() {
  const text = Array.from(t('PIOVE', 'STORM')),
    tries = ['4', '2', '1', '1', '1'];
  const reader = (x) => {
    const p = plane(x, 122, 0.78);
    return (
      p.base(98, 88, 'plate', 0) +
      p.box(-37, -30, 0, 74, 60, 34, 'teal') +
      p.disc(0, 0, 34, 23, 6, 'brass') +
      p.ring(0, 0, 40, 18, ink, amber) +
      p.wire(
        [
          [0, 0, 41],
          [13, -9, 41],
        ],
        ice,
        3,
      )
    );
  };
  return (
    tape(20, 86, text, 34) +
    link(195, 212, 109) +
    reader(262) +
    link(313, 330, 109) +
    tape(338, 86, tries, 24, () => true) +
    link(463, 480, 109) +
    reader(530) +
    link(581, 598, 109) +
    tape(606, 86, text.slice(0, 3), 34) +
    label(103, 190, t('Testo', 'Text'), ice, 19) +
    label(262, 190, t('Lettore', 'Reader'), paper, 19) +
    label(397, 190, t('Tentativi', 'Attempts'), amber, 19) +
    label(530, 190, t('Gemello', 'Twin'), paper, 19) +
    label(655, 190, t('Testo', 'Text'), ice, 19)
  );
}

// Due passaggi al giorno, uno con il mare basso e uno con il mare alto.
function tide() {
  const x = (i) => 72 + 52.4 * i,
    y = (i) => 88 + 40 * Math.cos(Math.PI * i);
  const wave = Array.from({ length: 151 }, (_, j) => {
    const i = (j * 11.6) / 150 - 0.3;
    return [x(i), y(i)];
  });
  return (
    line(
      [
        [44, 88],
        [676, 88],
      ],
      copper,
      1.2,
      dash,
    ) +
    line(wave, ice, 2.4) +
    repeat(12, (i) => node(x(i), y(i), i % 2 === 1, 8)) +
    repeat(12, (i) => label(x(i), 171, i % 2, i % 2 ? ice : amber, 22)) +
    repeat(6, (i) =>
      line(
        [
          [x(2 * i) - 17, 187],
          [x(2 * i + 1) + 17, 187],
        ],
        dim,
        1.4,
      ),
    ) +
    repeat(6, (i) => label((x(2 * i) + x(2 * i + 1)) / 2, 213, i + 1, paper, 18)) +
    label(360, 237, t('Giorni', 'Days'), dim, 17)
  );
}

// Albero dei tre inizi. Il tratteggio separa l'inizio dalle cifre che lo seguono.
function months() {
  const branch = (a, b, c = copper) => line([a, b], c, 2.2);
  const leaves = [
    [52, '0', t('Mese sereno · 1 cifra', 'Dry month · 1 digit'), paper, 215],
    [119, '10', t('Una pioggia · 2 + 5 cifre', 'One rainy day · 2 + 5 digits'), ice, 325],
    [196, '11', t('Mese intero · 2 + 30 cifre', 'Whole month · 2 + 30 digits'), amber, 325],
  ];
  return (
    branch([62, 104], [190, 52]) +
    branch([62, 104], [190, 157]) +
    branch([190, 157], [300, 119]) +
    branch([190, 157], [300, 196]) +
    node(62, 104, false, 8) +
    node(190, 157, false, 8) +
    label(118, 66, '0', paper, 19) +
    label(118, 151, '1', paper, 19) +
    label(240, 126, '0', paper, 19) +
    label(240, 199, '1', paper, 19) +
    leaves
      .map(
        ([y, code, name, c, x]) =>
          rect(x - 25, y - 17, 50, 34, c === ice ? sea : bronze, c) +
          label(x, y + 7, code, c, 21) +
          line(
            [
              [x + 25, y],
              [398, y],
            ],
            c,
            1.4,
            dash,
          ) +
          label(545, y + 7, name, c, 19),
      )
      .join('')
  );
}

// Tacche iniziali vuote, osservazioni piene. La striscia è quella alternata.
function notebooks() {
  const pages = [
    [30, 0, [0, 6]],
    [380, 1, [5, 0]],
  ];
  return pages
    .map(([left, context, seen]) => {
      const total = seen[0] + seen[1] + 2;
      return (
        rect(left, 24, 310, 200, ink, copper) +
        label(left + 155, 55, t('Dopo ', 'After ') + context, paper, 22) +
        line(
          [
            [left + 18, 68],
            [left + 292, 68],
          ],
          dim,
          1,
        ) +
        seen
          .map((n, value) => {
            const y = 91 + value * 63,
              c = value ? ice : amber;
            return (
              label(left + 32, y + 25, value, c, 23) +
              repeat(n + 1, (i) =>
                rect(left + 56 + 25 * i, y, 19, 34, i ? (value ? sea : bronze) : 'none', c),
              ) +
              label(left + 272, y + 25, n + 1 + '/' + total, c, 21)
            );
          })
          .join('')
      );
    })
    .join('');
}

// Tratti successivi sulla scala comune da zero a uno.
function intervals() {
  const steps = [
    ['0', 0, 1 / 2, '1/2'],
    ['1', 1 / 4, 1 / 2, '1/4'],
    ['0', 1 / 4, 3 / 8, '1/8'],
    ['1', 7 / 24, 3 / 8, '1/12'],
  ];
  const x = (v) => 82 + 540 * v;
  return (
    steps
      .map(([digit, low, high, width], i) => {
        const y = 24 + 43 * i,
          c = digit === '1' ? ice : amber;
        const next = steps[i + 1];
        return (
          label(43, y + 21, digit, c, 23) +
          rect(82, y, 540, 27, 'none', dim) +
          rect(x(low), y, x(high) - x(low), 27, digit === '1' ? sea : bronze, c) +
          label(668, y + 21, width, c, 20) +
          (next
            ? repeat(2, (j) =>
                line(
                  [
                    [x(next[1 + j]), y + 27],
                    [x(next[1 + j]), y + 43],
                  ],
                  paper,
                  1,
                  'stroke-dasharray="3 3"',
                ),
              )
            : '')
        );
      })
      .join('') +
    scale(82, 207, 540, 8) +
    label(82, 232, '0', paper, 18) +
    label(352, 232, '1/2', paper, 18) +
    label(622, 232, '1', paper, 18)
  );
}

// Ingrandimento lineare fra 0,314 e 0,332.
function nesting() {
  const x = (v) => 60 + ((v - 0.314) / 0.018) * 600,
    low = 0.3171230158730159,
    high = 0.3290277777777778;
  const a = 41 / 128,
    b = 42 / 128;
  const drop = (v, c) =>
    line(
      [
        [x(v), 103],
        [x(v), 140],
      ],
      c,
      1.2,
      dash,
    );
  return (
    label(
      (x(low) + x(high)) / 2,
      45,
      t('Tratto della striscia', 'Segment of the strip'),
      amber,
      20,
    ) +
    rect(x(low), 61, x(high) - x(low), 42, bronze, amber) +
    label(x(low) + 62, 89, t('0,317123', '0.317123'), paper, 18) +
    label(x(high) - 62, 89, t('0,329028', '0.329028'), paper, 18) +
    drop(a, ice) +
    drop(b, ice) +
    rect(x(a), 140, x(b) - x(a), 42, sea, ice) +
    label((x(a) + x(b)) / 2, 168, '0101001', ice, 23) +
    line(
      [
        [44, 195],
        [676, 195],
      ],
      dim,
      1.2,
    ) +
    label(x(a), 222, '41/128', paper, 18) +
    label(x(b), 222, '42/128', paper, 18)
  );
}

// Costi ideali scomposti. Le lunghezze sono in scala, 33 unità per bit.
function account() {
  const rows = [
    ['Nereide-7', 0],
    ['Helion-9', Math.log2(6)],
    ['Vesper-3', Math.log2(20 * 10)],
  ];
  const k = 33,
    rule = Math.log2(7 * 6);
  const parts = [
    [1, bronze, paper],
    [rule, sea, ice],
  ];
  const legend = [
    [152, paper, bronze, t('Prima cifra', 'First digit')],
    [334, ice, sea, t('Conteggi', 'Counts')],
    [503, amber, '#7d5a2b', t('Posizioni', 'Positions')],
  ];
  return (
    rows
      .map(([name, places], i) => {
        const y = 24 + 53 * i,
          total = 1 + rule + places;
        let x = 132;
        const bars = [...parts, [places, '#7d5a2b', amber]]
          .map(([bits, fill, edge]) => {
            const s = bits ? rect(x, y, bits * k, 33, fill, edge) : '';
            x += bits * k;
            return s;
          })
          .join('');
        const value = total.toFixed(3);
        return (
          label(69, y + 24, name, paper, 20) +
          bars +
          label(x + 43, y + 24, t(value.replace('.', ','), value), paper, 19)
        );
      })
      .join('') +
    legend
      .map(
        ([x, edge, fill, name]) =>
          rect(x, 199, 20, 20, fill, edge) + label(x + 82, 216, name, edge, 19),
      )
      .join('')
  );
}

// Dodici strumenti e la trasmissione dell'unica eccezione.
function board() {
  const x = (i) => 74 + 52 * i;
  return (
    rect(38, 22, 644, 88, '#17150f', copper) +
    repeat(12, (i) => node(x(i), 55, i > 0, 14)) +
    repeat(12, (i) => label(x(i), 97, i + 1, i ? dim : amber, 17)) +
    tape(157, 142, Array.from('100010000'), 46, (i) => i > 0 && i < 5) +
    label(120, 219, t('Metodo', 'Method'), ice, 18) +
    line(
      [
        [120, 200],
        [177, 191],
      ],
      ice,
    ) +
    label(294, 219, t('Posizione 1', 'Position 1'), amber, 18) +
    label(478, 219, t('Chiusura', 'End'), ice, 18) +
    label(630, 172, t('9 cifre', '9 digits'), paper, 20)
  );
}

// Costo in funzione delle eccezioni. Le due spezzate hanno la stessa scala.
function threshold() {
  const x = (k) => 145 + 82 * k,
    y = (bits) => 205 - 7 * bits;
  return (
    line(
      [
        [x(0), 22],
        [x(0), y(0)],
        [x(5) + 18, y(0)],
      ],
      dim,
      1.4,
    ) +
    [5, 13, 25]
      .map(
        (bits) =>
          label(112, y(bits) + 6, bits, paper, 18) +
          line(
            [
              [x(0) - 6, y(bits)],
              [x(0), y(bits)],
            ],
            dim,
          ),
      )
      .join('') +
    line(
      [
        [x(2), y(13)],
        [x(2), y(0)],
      ],
      copper,
      1.2,
      dash,
    ) +
    line(
      [
        [x(0), y(13)],
        [x(5), y(13)],
      ],
      ice,
      2.6,
    ) +
    line(
      [
        [x(0), y(5)],
        [x(5), y(25)],
      ],
      amber,
      2.6,
    ) +
    repeat(6, (k) => node(x(k), y(13), true, 5) + node(x(k), y(5 + 4 * k), false, 5)) +
    repeat(6, (k) => label(x(k), 230, k, paper, 18)) +
    label(632, y(25) + 7, t('Regola', 'Rule'), amber, 20) +
    label(632, y(13) + 7, t('Memoria', 'Memory'), ice, 20) +
    label(56, 34, 'bit', dim, 18) +
    label(632, 230, t('Spente', 'Lamps out'), dim, 17)
  );
}

export const vaults = {
  onegin: figure(
    t(
      'Le vocali sono il 43,2% delle lettere, il 12,8% dopo una vocale e il 66,3% dopo una consonante.',
      'Vowels make up 43.2% of the letters, 12.8% after a vowel and 66.3% after a consonant.',
    ),
    t(
      'Frequenza delle vocali nello spoglio di Markov. La prima barra riguarda le ventimila lettere, le altre due soltanto quelle precedute da una vocale o da una consonante.',
      'Frequency of vowels in Markov’s count. The first bar covers all twenty thousand letters, the others only those preceded by a vowel or by a consonant.',
    ),
    vowels,
  ),
  gemelli: figure(
    t(
      'Un lettore trasforma il testo nel numero dei tentativi. Il gemello ricostruisce il testo.',
      'A reader turns the text into numbers of attempts. The twin reconstructs the text.',
    ),
    t(
      'Il testo ridotto di Shannon. I due lettori formulano le stesse congetture nello stesso ordine. Il numero indica quale di esse era esatta. A destra il gemello ha ritrovato le prime tre lettere.',
      'Shannon’s reduced text. The two readers make the same guesses in the same order. The number says which guess was right. On the right the twin has recovered the first three letters.',
    ),
    twins,
  ),
  marea: figure(
    t(
      'La marea compie un ciclo al giorno. Due letture quotidiane danno zero e uno.',
      'The tide completes one cycle a day. Two daily readings give zero and one.',
    ),
    t(
      'La striscia di Nereide-7. La curva rappresenta il livello del mare, i dischi le dodici letture della vedetta. Sopra il tratteggio la lampada è accesa.',
      'The strip from Nereide-7. The curve shows the level of the sea and the discs the lookout’s twelve readings. Above the dashed line the lamp is lit.',
    ),
    tide,
  ),
  mesi: figure(
    t(
      'Albero con tre inizi, 0 per il mese sereno, 10 per una pioggia, 11 per il mese intero.',
      'Tree with three openings, 0 for a dry month, 10 for one rainy day, 11 for the whole month.',
    ),
    t(
      'Il codice dei mesi. Seguendo i rami dalla radice si legge l’inizio di ogni parola. Da una casella non parte alcun ramo verso un’altra parola. Il tratteggio indica le cifre che completano la registrazione.',
      'The code for the months. Follow the branches from the root to read the opening of each word. No branch leads from one box to another word. The dashes stand for the digits that complete the entry.',
    ),
    months,
  ),
  taccuini: figure(
    t(
      'Dopo lo zero sei passaggi verso uno. Dopo l’uno cinque passaggi verso zero.',
      'Six transitions from zero to one. Five transitions from one to zero.',
    ),
    t(
      'I due taccuini alla fine della striscia alternata. Le tacche vuote sono quelle iniziali, le piene provengono dalle letture. A destra le previsioni per un’eventuale tredicesima cifra.',
      'The two notebooks at the end of the alternating strip. The empty tallies are the initial ones, the filled tallies come from the readings. On the right are the forecasts for a possible thirteenth digit.',
    ),
    notebooks,
  ),
  intervalli: figure(
    t(
      'Quattro intervalli successivi di ampiezza un mezzo, un quarto, un ottavo e un dodicesimo.',
      'Four successive intervals of width one half, one quarter, one eighth and one twelfth.',
    ),
    t(
      'La codifica delle cifre 0101. Ogni riga mostra il tratto conservato dopo la cifra indicata a sinistra. A destra se ne legge l’ampiezza, uguale alla probabilità delle cifre ricevute.',
      'Encoding the digits 0101. Each row shows the segment kept after the digit on the left. On the right is its width, equal to the probability of the digits received.',
    ),
    intervals,
  ),
  incastro: figure(
    t(
      'L’intervallo del codice 0101001 cade interamente nel tratto della striscia alternata.',
      'The interval of the code 0101001 lies entirely within the segment of the alternating strip.',
    ),
    t(
      'Ingrandimento del tratto finale di Nereide-7. Qualunque punto dell’intervallo azzurro permette di ricostruire le dodici letture. Il destinatario usa quello centrale.',
      'Enlargement of the final segment for Nereide-7. Any point in the blue interval allows the twelve readings to be reconstructed. The recipient uses the one in the middle.',
    ),
    nesting,
  ),
  conto: figure(
    t(
      'Tre barre di 6,392, 8,977 e 14,036 bit. La parte dovuta ai conteggi è la stessa.',
      'Three bars of 6.392, 8.977 and 14.036 bits. The part due to the counts is the same.',
    ),
    t(
      'Il costo ideale delle tre strisce in bit. In ciascuna si aprono due taccuini con sei e cinque osservazioni, perciò la spesa per i conteggi è comune. Le strisce differiscono per il costo delle posizioni.',
      'The ideal cost of the three strips in bits. Each opens two notebooks, with six and five observations, so the expense for the counts is common to all. The strips differ in the cost of the positions.',
    ),
    account,
  ),
  quadro: figure(
    t(
      'Quadro con la prima di dodici lampade spenta e il codice 1 0001 0000.',
      'Board with the first of twelve lamps out and the code 1 0001 0000.',
    ),
    t(
      'Con la regola «sempre accese» si trasmette soltanto l’eccezione. La prima cifra annuncia il metodo, le quattro successive il numero dello strumento, le ultime chiudono l’elenco.',
      'With the rule “always lit” only the exception is sent. The first digit announces the method, the next four give the number of the instrument and the last four close the list.',
    ),
    board,
  ),
  soglia: figure(
    t(
      'Il costo della regola cresce da 5 a 25 bit e incontra i 13 della memoria per due lampade spente.',
      'The cost of the rule rises from 5 to 25 bits and meets the 13 of memory at two lamps out.',
    ),
    t(
      'I due metodi a confronto. Ogni lampada spenta aggiunge quattro bit alla regola. La trascrizione del quadro costa sempre tredici bit.',
      'The two methods compared. Each lamp that is out adds four bits to the rule. The transcription of the board always costs thirteen bits.',
    ),
    threshold,
  ),
};
