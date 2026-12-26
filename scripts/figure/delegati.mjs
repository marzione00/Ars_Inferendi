// Figure del quattordicesimo capitolo. I giudizi sulle risposte sono quelli del laboratorio.
import { answers } from '../../assets/percorso/assistente.js';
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

const logistic = (x) => 1 / (1 + Math.exp(-x));
function cells() {
  const lit = new Set([
    11, 12, 13, 21, 23, 24, 25, 31, 32, 34, 35, 36, 42, 44, 45, 46, 52, 53, 54, 56, 57, 62, 64, 65,
    67, 73, 74, 75, 76, 84, 85, 86,
  ]);
  return (
    repeat(100, (i) =>
      rect(
        60 + 18 * (i % 10),
        34 + 18 * Math.floor(i / 10),
        14,
        14,
        lit.has(i) ? sea : ink,
        lit.has(i) ? ice : faint,
      ),
    ) +
    arrow(262, 124, 330, 124) +
    line(
      [
        [356, 178],
        [356, 74],
        [396, 74],
        [396, 178],
        [436, 178],
        [436, 74],
        [476, 74],
        [476, 178],
      ],
      amber,
      2.4,
    ) +
    label(416, 210, '1 kHz', amber, 17) +
    line(
      Array.from({ length: 22 }, (_, k) => [
        536 + 6 * Math.floor(k / 2),
        Math.floor((k + 1) / 2) % 2 ? 74 : 178,
      ]),
      ice,
      1.8,
    ) +
    label(568, 210, '10 kHz', ice, 17)
  );
}

function covered() {
  const words = [t('Quando', 'When'), t('apre', 'opens'), t('martedì?', 'Tuesday?'), '9'];
  return (
    words.map((s, i) => cell(56 + 158 * i, 60, 134, 46, s, i === 3 ? 2 : 0, 19)).join('') +
    words
      .map(
        (_, i) =>
          arrow(123 + 158 * i, 110, 123 + 158 * i, 138) +
          cell(98 + 158 * i, 144, 50, 42, i === 3 ? 1 : 0, i === 3 ? 2 : 3, 21),
      )
      .join('') +
    label(280, 220, t('Letti, senza costo', 'Read, at no cost'), dim, 16) +
    label(597, 220, t('Costo', 'Cost'), amber, 16)
  );
}

export function drift(steps) {
  const out = [0];
  for (let i = 0; i < steps; i++) out.push(out[i] - (0.5 * (logistic(out[i]) - 1)) / Math.LN2);
  return out.map((b) => [-Math.log2(logistic(b)), -Math.log2(1 - logistic(b))]);
}
function pull() {
  const data = drift(5),
    X = (i) => 110 + 92 * i,
    Y = (c) => 196 - 70 * c;
  return (
    axes(110, 196, 490, 176) +
    [0, 1]
      .map((k) =>
        curve(
          data.map((r, i) => [X(i), Y(r[k])]),
          k ? rust : ice,
        ),
      )
      .join('') +
    data.map((r, i) => node(X(i), Y(r[0]), true, 5) + node(X(i), Y(r[1]), false, 5)).join('') +
    [0, 1, 2].map((c) => label(76, Y(c) + 6, c, paper, 16)).join('') +
    data.map((_, i) => label(X(i), 222, i, paper, 16)).join('') +
    label(646, Y(data[5][1]) + 6, t('Mercoledì', 'Wednesday'), rust, 16) +
    label(646, Y(data[5][0]) + 6, t('Martedì', 'Tuesday'), ice, 16)
  );
}

function adapter() {
  return (
    rect(70, 34, 160, 160, ink, dim) +
    label(150, 122, 'W', paper, 30) +
    label(150, 220, thousands(1048576), paper, 17) +
    label(290, 122, '+', amber, 28) +
    rect(372, 34, 8, 160, bronze, amber) +
    label(376, 220, 'B', amber, 18) +
    label(420, 122, '×', dim, 22) +
    rect(456, 110, 160, 8, bronze, amber) +
    label(536, 146, 'A', amber, 18) +
    label(536, 220, thousands(8192), amber, 17)
  );
}

export const honest = (beta) => 1 / (1 + 3 ** (1 / beta));
function flattery() {
  const X = (b) => 116 + 122 * b,
    Y = (p) => 196 - 164 * p,
    list = Array.from({ length: 76 }, (_, i) => 0.25 + 0.05 * i);
  return (
    axes(116, 196, 510, 176) +
    curve(
      list.map((b) => [X(b), Y(1 - honest(b))]),
      ice,
    ) +
    curve(
      list.map((b) => [X(b), Y(honest(b))]),
      rust,
    ) +
    [0.25, 1, 4]
      .map((b) => node(X(b), Y(1 - honest(b)), true, 5) + node(X(b), Y(honest(b)), false, 5))
      .join('') +
    [0, 0.5, 1].map((p) => label(78, Y(p) + 6, decimal(p), paper, 16)).join('') +
    [0.25, 1, 2, 4].map((b) => label(X(b), 222, decimal(b), paper, 16)).join('') +
    label(330, 48, t('Martedì, «alle 9»', 'Tuesday, “at 9”'), ice, 17) +
    label(334, 180, t('Domenica, «non è indicato»', 'Sunday, “not stated”'), rust, 17) +
    label(664, 222, 'β', dim, 18)
  );
}

function ratio() {
  const X = (p) => 110 + 500 * p,
    Y = (c) => 196 - 38 * c;
  return (
    axes(110, 196, 520, 176) +
    curve(
      Array.from({ length: 95 }, (_, i) => [X((i + 5) / 100), Y(-Math.log2((i + 5) / 100))]),
      ice,
    ) +
    [0.25, 0.5, 0.75]
      .map(
        (p) =>
          node(X(p), Y(-Math.log2(p)), p !== 0.5, 7) +
          label(
            X(p) + 42,
            Y(-Math.log2(p)) - 10,
            decimal((-Math.log2(p)).toFixed(3).replace(/\.?0+$/, '')),
            p === 0.5 ? amber : ice,
            17,
          ) +
          label(X(p), 222, decimal(p), paper, 16),
      )
      .join('') +
    [0, 2, 4].map((c) => label(76, Y(c) + 6, c, paper, 16)).join('') +
    label(X(0.5) + 6, Y(1) + 28, t('Riferimento', 'Reference'), amber, 16)
  );
}

function refusal() {
  const X = (p) => 110 + 500 * p,
    Y = (c) => 190 - 38 * c;
  return (
    axes(110, 190, 520, 170) +
    curve(
      [
        [X(0), Y(4)],
        [X(1), Y(0)],
      ],
      rust,
    ) +
    curve(
      [
        [X(0), Y(1)],
        [X(1), Y(1)],
      ],
      ice,
    ) +
    line(
      [
        [X(0.75), Y(1)],
        [X(0.75), 190],
      ],
      dim,
      1.4,
      dash,
    ) +
    node(X(0.75), Y(1), true, 7) +
    node(X(0.5), Y(2), false, 6) +
    node(X(0.875), Y(0.5), false, 6) +
    [0, 1, 4].map((c) => label(78, Y(c) + 6, c, paper, 16)).join('') +
    [0, 0.5, 0.75, 1].map((p) => label(X(p), 216, decimal(p), paper, 16)).join('') +
    label(318, 62, t('Rispondere', 'Answering'), rust, 17) +
    label(206, Y(1) + 24, t('Astenersi', 'Abstaining'), ice, 17) +
    label(84, 24, t('Ore', 'Hours'), dim, 15) +
    label(660, 216, 'p', dim, 17)
  );
}

function verdicts() {
  const names = [
    t('Forma', 'Form'),
    t('Fatti', 'Facts'),
    t('Fonte', 'Source'),
    t('Decisione', 'Decision'),
  ];
  return (
    names.map((s, j) => label(116, 62 + 42 * j, s, paper, 17)).join('') +
    answers
      .map(
        ([, , , ...flags], i) =>
          flags
            .map((ok, j) => {
              const x = 218 + 66 * i,
                y = 56 + 42 * j;
              return ok === null
                ? line(
                    [
                      [x - 7, y],
                      [x + 7, y],
                    ],
                    dim,
                    2,
                  )
                : node(x, y, ok, 11) +
                    (ok
                      ? ''
                      : line(
                          [
                            [x - 5, y - 5],
                            [x + 5, y + 5],
                          ],
                          amber,
                          2,
                        ) +
                        line(
                          [
                            [x + 5, y - 5],
                            [x - 5, y + 5],
                          ],
                          amber,
                          2,
                        ));
            })
            .join('') + label(218 + 66 * i, 226, i + 1, dim, 17),
      )
      .join('')
  );
}

function answer() {
  const strip = (y, on) =>
    repeat(30, (i) =>
      rect(
        150 + 17 * i,
        y,
        13,
        34,
        on(i + 1) ? (i < 12 ? bronze : sea) : ink,
        on(i + 1) ? (i < 12 ? amber : ice) : faint,
      ),
    );
  return (
    label(80, 70, t('Sommario', 'Summary'), paper, 17) +
    strip(48, () => true) +
    label(80, 152, t('Nastro', 'Tape'), paper, 17) +
    strip(130, (d) => d === 12) +
    line(
      [
        [150 + 17 * 12 - 2, 36],
        [150 + 17 * 12 - 2, 176],
      ],
      paper,
      2,
      dash,
    ) +
    label(158, 202, 1, paper, 15) +
    label(150 + 17 * 11.4, 202, 12, amber, 16) +
    label(150 + 17 * 29.4, 202, 30, paper, 15) +
    label(400, 110, '4,907 bit'.replace(',', t(',', '.')), ice, 17) +
    label(400, 228, '0 bit', amber, 17)
  );
}

export const delegates = {
  cellette: figure(
    t(
      'Un quadrato di cento celle, alcune accese, e due onde quadre di frequenza diversa.',
      'A square of a hundred cells, some of them lit, and two square waves of different frequency.',
    ),
    t(
      'L’esperimento di Thompson in forma schematica. Un circuito di non più di cento celle doveva distinguere due segnali. La disposizione delle celle accese è inventata.',
      'Thompson’s experiment in schematic form. A circuit of no more than a hundred cells had to tell two signals apart. The arrangement of the lit cells is invented.',
    ),
    cells,
  ),
  coperta: figure(
    t(
      'Le tre parole della domanda hanno peso zero, la risposta peso uno.',
      'The three words of the question have weight zero, the answer weight one.',
    ),
    t(
      'La maschera del costo. La domanda viene letta, e l’errore si misura soltanto sulla risposta.',
      'The mask of the cost. The question is read, and the error is measured only on the answer.',
    ),
    covered,
  ),
  tiro: figure(
    t(
      'In cinque correzioni il costo del martedì scende da 1 a 0,351 bit e quello del mercoledì sale a 2,212.',
      'In five corrections the cost of Tuesday falls from 1 to 0.351 bits and that of Wednesday rises to 2.212.',
    ),
    t(
      'Il costo in bit delle due risposte esatte mentre la macchina impara soltanto quella del martedì. Una preferenza unica per tutti i giorni toglie all’uno ciò che dà all’altro.',
      'The cost in bits of the two right answers while the machine learns only that of Tuesday. A single preference for every day takes from one what it gives to the other.',
    ),
    pull,
  ),
  adattatore: figure(
    t(
      'Una matrice di 1.048.576 pesi e due strisce sottili che insieme ne contengono 8.192.',
      'A matrix of 1,048,576 weights and two thin strips that together contain 8,192.',
    ),
    t(
      'La matrice congelata e la correzione di rango 4, per un lato di 1.024. Si addestrano soltanto le due strisce in ambra, 8.192 numeri. Il loro spessore è esagerato.',
      'The frozen matrix and the correction of rank 4, for a side of 1,024. Only the two strips in amber are trained, 8,192 numbers. Their thickness is exaggerated.',
    ),
    adapter,
  ),
  lusinga: figure(
    t(
      'Diminuendo β la risposta giusta del martedì sale dal 57% al 99%, quella onesta della domenica scende dal 43% all’1%.',
      'As β decreases the right answer on Tuesday rises from 57% to 99%, the honest one on Sunday falls from 43% to 1%.',
    ),
    t(
      'L’effetto dello stesso giudice su due domande. Più il premio pesa, a sinistra, più la macchina risponde con sicurezza, anche quando il registro tace.',
      'The effect of the same judge on two questions. The more the reward weighs, on the left, the more confidently the machine answers, even when the register is silent.',
    ),
    flattery,
  ),
  rapporto: figure(
    t(
      'La perdita è 1 bit quando il modello coincide con il riferimento, 0,415 se dà 0,75 alla risposta scelta e 2 se le dà 0,25.',
      'The loss is 1 bit when the model coincides with the reference, 0.415 if it gives 0.75 to the answer chosen and 2 if it gives it 0.25.',
    ),
    t(
      'La perdita di DPO in bit, con β uguale a uno e un riferimento che dà un mezzo a ciascuna risposta. In orizzontale la probabilità data alla risposta scelta.',
      'The DPO loss in bits, with β equal to one and a reference that gives one half to each answer. Across, the probability given to the answer chosen.',
    ),
    ratio,
  ),
  rifiuto: figure(
    t(
      'Rispondere costa quattro ore per la probabilità di sbagliare, astenersi ne costa una. Le due rette si incontrano a p uguale a 0,75.',
      'Answering costs four hours times the probability of being wrong, abstaining costs one. The two lines meet at p equal to 0.75.',
    ),
    t(
      'Il costo medio delle due decisioni al variare della probabilità p che la risposta sia giusta. Con l’avviso del martedì conviene rispondere, senza avviso conviene astenersi.',
      'The mean cost of the two decisions as the probability p that the answer is right varies. With the notice for Tuesday it is better to answer, without a notice it is better to abstain.',
    ),
    refusal,
  ),
  verdetti: figure(
    t(
      'Sette risposte giudicate per forma, fatti, fonte e decisione. Soltanto la prima e la sesta non hanno errori.',
      'Seven answers judged for form, facts, source and decision. Only the first and the sixth have no errors.',
    ),
    t(
      'Le sette risposte del laboratorio. Il disco azzurro è un criterio soddisfatto, la croce un errore, il tratto un giudizio che non si applica o non si può dare.',
      'The seven answers of the lab. A blue disc is a criterion met, a cross an error, a dash a judgement that does not apply or cannot be given.',
    ),
    verdicts,
  ),
  delegati: figure(
    t(
      'Con il solo sommario restano trenta date possibili. Con il nastro ne resta una, la dodicesima.',
      'With the summary alone thirty possible dates remain. With the tape one remains, the twelfth.',
    ),
    t(
      'Le date ancora possibili per la prima pioggia di Helion-9. Il tratteggio separa quelle che davano ragione al bacino. Il documento giusto toglie 4,907 bit di incertezza.',
      'The dates still possible for the first rain of Helion-9. The dashes separate those that proved the reservoir delegates right. The right document removes 4.907 bits of uncertainty.',
    ),
    answer,
  ),
};
