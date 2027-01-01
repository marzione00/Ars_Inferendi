// Figure di «gpt». Le probabilità provengono dal modello incluso nel progetto.
import {
  run,
  tokens,
  train,
  valid,
  test,
  vocab,
  V,
  sample,
  bits,
} from '../../assets/percorso/decoder.js';
import { w } from '../../assets/percorso/modello.js';
import { history } from '../../assets/percorso/pesi.js';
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
  rect,
  label,
  node,
  figure,
  dash,
  faint,
  decimal,
  thousands,
  axes,
  curve,
  cell,
  arrow,
} from './tratti.mjs';

const costs = (s) => {
  const ids = tokens(s),
    r = run(w, ids.slice(0, -1));
  return ids.slice(1).map((id, i) => ({
    word: vocab[id],
    p: r.probs[i][id],
    bits: bits(r.probs[i][id]),
    rank: 1 + r.probs[i].filter((q) => q > r.probs[i][id]).length,
  }));
};
const first = costs(test[0]);

function doubles() {
  const machine = (x, name) =>
    rect(x, 60, 150, 104, ink, copperless) +
    cell(x + 20, 82, 110, 26, thousands(18560), 1, 17) +
    label(x + 75, 136, t('stessi pesi', 'same weights'), dim, 15) +
    label(x + 75, 194, name, paper, 17);
  return (
    machine(96, t('Faro', 'Lighthouse')) +
    machine(474, 'Mneme') +
    label(171, 40, 'il cane del vicino…', green, 16) +
    label(549, 40, 'il cane del vicino…', green, 16) +
    arrow(256, 112, 466, 112, ice, 3) +
    label(360, 98, '01101001110', ice, 18) +
    label(360, 142, t('11 bit', '11 bits'), paper, 18)
  );
}
const copperless = dim;

function corpus() {
  const subjects = ['il cane', 'i cani', 'il gatto', 'i gatti'],
    links = [
      '',
      'del custode',
      'dei custodi',
      'del vicino',
      'dei vicini',
      'di casa',
      'nel cortile',
      'sotto casa',
      'vicino al cancello',
    ],
    verbs = ['abbaia', 'abbaiano', 'miagola', 'miagolano'];
  return (
    subjects
      .map(
        (s, i) =>
          label(74, 63 + 38 * i, s, paper, 17) +
          links
            .map((l, j) => {
              const phrase = [s, l, verbs[i], '.'].filter(Boolean).join(' '),
                k = test.includes(phrase) ? 2 : valid.includes(phrase) ? 1 : 0;
              if (!k && !train.includes(phrase)) throw Error(phrase);
              return rect(
                136 + 62 * j,
                42 + 38 * i,
                54,
                30,
                [ink, sea, moss][k],
                [dim, ice, green][k],
              );
            })
            .join(''),
      )
      .join('') +
    [
      [t('28 per imparare', '28 to learn from'), dim, 232],
      [t('4 di controllo', '4 for checking'), ice, 420],
      [t('4 di prova', '4 for the test'), green, 594],
    ]
      .map(([s, c, x]) => label(x, 218, s, c, 17))
      .join('')
  );
}

function drawers() {
  const parts = [
    [t('Parole', 'Words'), V * 32],
    [t('Posti', 'Places'), 16 * 32],
    [t('Attenzione', 'Attention'), 8 * 1024],
    [t('Reti interne', 'Inner networks'), 4 * 2048],
    [t('Uscita', 'Output'), 32 * V],
  ];
  return parts
    .map(([name, n], i) => {
      const y = 34 + 38 * i;
      return (
        label(104, y + 19, name, paper, 17) +
        rect(
          196,
          y,
          Math.max(3, n / 21),
          27,
          i === 2 || i === 3 ? sea : moss,
          i === 2 || i === 3 ? ice : green,
        ) +
        label(236 + n / 21, y + 19, thousands(n), i === 2 || i === 3 ? ice : green, 17)
      );
    })
    .join('');
}

function descent() {
  const X = (s) => 100 + 3.7 * s,
    Y = (b) => 196 - 34 * b;
  return (
    axes(100, 196, 470, 176) +
    [
      [1, green],
      [2, ice],
    ]
      .map(([k, c]) =>
        curve(
          history.map((r) => [X(r[0]), Y(r[k])]),
          c,
        ),
      )
      .join('') +
    history
      .map((r) => node(X(r[0]), Y(r[1]), false, 4) + node(X(r[0]), Y(r[2]), true, 4))
      .join('') +
    [0, 2, 4].map((b) => label(68, Y(b) + 6, b, paper, 16)).join('') +
    [0, 40, 80, 120].map((s) => label(X(s), 222, s, paper, 16)).join('') +
    label(
      634,
      Y(history.at(-1)[2]) - 2,
      t('Controllo ', 'Check ') + decimal(history.at(-1)[2].toFixed(3)),
      ice,
      16,
    ) +
    label(
      634,
      Y(history.at(-1)[1]) + 12,
      t('Lettura ', 'Learning ') + decimal(history.at(-1)[1].toFixed(3)),
      green,
      16,
    )
  );
}

// Trigramma con una tacca per voce, sugli stessi documenti.
const table = {};
for (const s of train) {
  const u = [0, ...tokens(s)];
  for (let i = 2; i < u.length; i++) {
    const c = (table[u[i - 2] + ',' + u[i - 1]] ??= {});
    c[u[i]] = (c[u[i]] || 0) + 1;
  }
}
function trigram(s) {
  const u = [0, ...tokens(s)];
  return u.slice(2).map((id, i) => {
    const c = table[u[i] + ',' + u[i + 1]] || {},
      n = Object.values(c).reduce((a, b) => a + b, 0);
    return -Math.log2(((c[id] || 0) + 1) / (n + V));
  });
}
function bill() {
  const tri = trigram(test[0]),
    total = (a) => a.reduce((x, y) => x + y, 0),
    row = (y, values, tone, name) => {
      let x = 128;
      return (
        label(66, y + 27, name, tone === 1 ? ice : green, 17) +
        values
          .map((b, i) => {
            const size = 19.5 * b,
              at = x;
            x += size;
            return (
              rect(
                at,
                y,
                Math.max(1.5, size - 2),
                42,
                tone === 1 ? sea : moss,
                tone === 1 ? ice : green,
              ) + (size > 44 ? label(at + size / 2, y + 27, first[i].word, paper, 15) : '')
            );
          })
          .join('') +
        label(x + 44, y + 27, decimal(total(values).toFixed(2)), paper, 19)
      );
    };
  return (
    row(
      48,
      first.map((c) => c.bits),
      1,
      'GPT',
    ) +
    row(126, tri, 2, t('Trigrammi', 'Trigrams')) +
    label(360, 214, t('Bit per la frase intera', 'Bits for the whole sentence'), dim, 16)
  );
}

function interval() {
  // Ogni riga ingrandisce la parte scelta nella precedente.
  let x = 60;
  const W = 520,
    shown = first.slice(0, 5);
  return shown
    .map((c, i) => {
      const y = 26 + 40 * i,
        ids = tokens(test[0]),
        p = run(w, ids.slice(0, i + 1)).next;
      let low = 0;
      for (let j = 0; j < ids[i + 1]; j++) low += p[j];
      const a = x + W * low,
        b = a + Math.max(3, W * c.p);
      return (
        rect(x, y, W, 24, ink, dim) +
        rect(a, y, b - a, 24, moss, green) +
        label(638, y + 18, c.word + '  ' + decimal(c.p.toFixed(3)), green, 16) +
        (i < 4
          ? line(
              [
                [a, y + 25],
                [x, y + 39],
              ],
              faint,
              1.2,
            ) +
            line(
              [
                [b, y + 25],
                [x + W, y + 39],
              ],
              faint,
              1.2,
            )
          : '')
      );
    })
    .join('');
}

function ruler() {
  const p = run(w, tokens('il cane')).next,
    rows = [
      [t('Modello', 'Model'), {}],
      ['T = ' + decimal(0.65), { temperature: 0.65 }],
      [t('Tre voci', 'Three entries'), { k: 3 }],
    ];
  return (
    rows
      .map(([name, rule], j) => {
        const { dist } = sample(p, rule, 0.42),
          y = 44 + 52 * j;
        let x = 150;
        return (
          label(76, y + 23, name, paper, 16) +
          [...dist]
            .map((v, i) => [v, i])
            .sort((a, b) => b[0] - a[0])
            .map(([v, i], k) => {
              const size = 500 * v,
                at = x;
              x += size;
              return size < 1
                ? ''
                : rect(at, y, size, 34, k % 2 ? sea : moss, k % 2 ? ice : green) +
                    (size > 52
                      ? label(at + size / 2, y + 23, vocab[i], k % 2 ? ice : green, 15)
                      : '');
            })
            .join('')
        );
      })
      .join('') +
    line(
      [
        [150 + 500 * 0.42, 34],
        [150 + 500 * 0.42, 206],
      ],
      paper,
      2,
      dash,
    ) +
    label(360, 228, decimal(0.42), paper, 17)
  );
}

function displaced(moves) {
  const moved = { ...w, P: w.P.slice() };
  for (const [to, from] of moves)
    for (let j = 0; j < 32; j++) moved.P[to * 32 + j] = w.P[from * 32 + j];
  const p = run(moved, tokens('il cane dei vicini del vicino')).next;
  return ['abbaia', '.'].map((s) => p[vocab.indexOf(s)]);
}
function place() {
  const rows = [
    [t('Posto 6, il suo', 'Place 6, its own'), []],
    [t('Posto 5', 'Place 5'), [[6, 5]]],
    [t('Posto 4', 'Place 4'), [[6, 4]]],
  ];
  return (
    rows
      .map(([name, moves], i) => {
        const [verb, stop] = displaced(moves),
          y = 50 + 52 * i;
        return (
          label(104, y + 23, name, paper, 17) +
          rect(204, y, Math.max(2, 380 * verb), 15, moss, green) +
          rect(204, y + 19, Math.max(2, 380 * stop), 15, sea, ice) +
          label(622, y + 13, decimal(verb.toFixed(3)), green, 16) +
          label(622, y + 34, decimal(stop.toFixed(3)), ice, 16)
        );
      })
      .join('') +
    label(
      300,
      224,
      '«abbaia»'.replace(/[«»]/g, (c) => (c === '«' ? t('«', '“') : t('»', '”'))),
      green,
      17,
    ) +
    label(470, 224, t('Il punto', 'The full stop'), ice, 17)
  );
}

function ranks() {
  return (
    first
      .map((c, i) => {
        const x = 40 + 110 * i;
        return (
          cell(x, 50, 98, 38, c.word, 0, 17) +
          arrow(x + 49, 92, x + 49, 120) +
          cell(x + 24, 126, 50, 46, c.rank, c.rank === 1 ? 1 : 2, 23)
        );
      })
      .join('') + label(360, 210, t('Tentativi del gemello', 'Attempts of the twin'), dim, 16)
  );
}

export const twins = {
  sosia: figure(
    t(
      'Due macchine con gli stessi 18.560 pesi, una al faro e una a Mneme. Sulla linea viaggiano undici cifre binarie.',
      'Two machines with the same 18,560 weights, one at the lighthouse and one at Mneme. Eleven binary digits travel along the line.',
    ),
    t(
      'Il lettore gemello di Shannon con due macchine identiche. La prima converte la frase in cifre servendosi delle proprie previsioni, la seconda rifà le stesse previsioni e le riconverte. Le cifre disegnate sono illustrative.',
      'Shannon’s twin reader with two identical machines. The first turns the sentence into digits by means of its own predictions, the second makes the same predictions and turns them back. The digits drawn are illustrative.',
    ),
    doubles,
  ),
  corpo: figure(
    t(
      'Una griglia di quattro soggetti per nove complementi. Quattro caselle sono riservate alla prova e quattro al controllo.',
      'A grid of four subjects by nine complements. Four boxes are set aside for testing and four for validation.',
    ),
    t(
      'Le trentasei frasi del registro didattico. Ogni riga è un soggetto, ogni colonna un complemento, la prima senza complemento. Le combinazioni in verde e in azzurro non entrano nelle correzioni.',
      'The thirty-six sentences of the teaching register. Every row is a subject, every column a complement, the first with none. The combinations in green and blue take no part in the corrections.',
    ),
    corpus,
  ),
  tabelle: figure(
    t(
      '832 pesi per le parole, 512 per i posti, 8.192 per l’attenzione, 8.192 per le reti interne, 832 per l’uscita.',
      '832 weights for the words, 512 for the places, 8,192 for attention, 8,192 for the inner networks, 832 for the output.',
    ),
    t(
      'Dove stanno i 18.560 pesi. Le due tabelle delle parole, in ingresso e in uscita, e quella dei posti contengono insieme 2.176 pesi, poco più di un decimo del totale.',
      'Where the 18,560 weights are. The two word tables, at input and output, and the position table together hold 2,176 weights, just over a tenth of the total.',
    ),
    drawers,
  ),
  discesa: figure(
    t(
      'Il costo scende da 4,8 bit per token a 0,936 sulle frasi lette e a 1,285 su quelle di controllo.',
      'The cost falls from 4.8 bits per token to 0.936 on the sentences read and to 1.285 on those for checking.',
    ),
    t(
      'Bit per token durante 120 correzioni. Le due curve scendono insieme all’inizio, poi si separano.',
      'Bits per token during 120 corrections. The two curves fall together at first, then part.',
    ),
    descent,
  ),
  bolletta: figure(
    t(
      'La frase «il cane del vicino abbaia» costa 9,93 bit al piccolo GPT e 22,48 ai trigrammi.',
      'The sentence “il cane del vicino abbaia” costs the tiny GPT 9.93 bits and the trigrams 22.48.',
    ),
    t(
      'Il costo di una frase di prova, parola per parola. Il GPT spende quasi tutto prima del verbo, dove più continuazioni sono possibili. Il verbo e il punto gli costano pochi centesimi di bit.',
      'The cost of a test sentence, word by word. The GPT spends almost everything before the verb, where several continuations are possible. The verb and the full stop cost it a few hundredths of a bit.',
    ),
    bill,
  ),
  intervallo: figure(
    t(
      'Cinque segmenti. In ciascuno la parola scelta occupa una parte pari alla propria probabilità, che diventa il segmento seguente.',
      'Five segments. In each the word chosen takes up a part equal to its own probability, which becomes the next segment.',
    ),
    t(
      'Dalla frase a un intervallo. Ogni parola restringe il segmento in proporzione alla sua probabilità, e per indicare quello finale basta arrotondare il costo in bit per eccesso e aggiungere una cifra.',
      'From the sentence to an interval. Every word narrows the segment in proportion to its probability, and to specify the final interval it suffices to round the cost in bits up to the nearest integer and add one digit.',
    ),
    interval,
  ),
  righello: figure(
    t(
      'Tre righelli di probabilità dopo «il cane». Lo stesso numero 0,42 cade su voci diverse secondo la regola adottata.',
      'Three rulers of probability after “il cane”. The same number 0.42 falls on different entries according to the rule adopted.',
    ),
    t(
      'La scelta della parola dopo «il cane». Il tratteggio segna il numero estratto, 0,42. Le regole cambiano la lunghezza dei tratti e quindi la voce su cui cade.',
      'Choosing the word after “il cane”. The dashes mark the number drawn, 0.42. The rules change the lengths of the stretches and therefore the entry on which it falls.',
    ),
    ruler,
  ),
  posto: figure(
    t(
      'Con il proprio posto la macchina dà 0,966 al punto. Con il posto quattro dà 0,966 ad «abbaia».',
      'With its own place the machine gives 0.966 to the full stop. With place four it gives 0.966 to “abbaia”.',
    ),
    t(
      'La frase «il cane dei vicini del vicino» quando all’ultima parola si assegna un posto diverso. Parole e pesi restano gli stessi. Con il posto quattro il verbo ricompare.',
      'The sentence “il cane dei vicini del vicino” when the last word is assigned a different place. Words and weights stay the same. With place four the verb reappears.',
    ),
    place,
  ),
  classifica: figure(
    t(
      'I tentativi per le sei voci della frase sono 1, 2, 5, 2, 1 e 1.',
      'The attempts for the six entries of the sentence are 1, 2, 5, 2, 1 and 1.',
    ),
    t(
      'La stessa frase ridotta al modo di Shannon. Sotto ogni parola il numero dei tentativi che il modello avrebbe impiegato, proponendo le voci dalla più alla meno probabile.',
      'The same sentence reduced in Shannon’s manner. Under every word is the number of attempts the model would have needed, proposing the entries from the most to the least probable.',
    ),
    ranks,
  ),
};
