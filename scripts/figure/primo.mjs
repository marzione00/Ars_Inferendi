import {
  plane,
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
  scale,
  link,
  wheel,
  figure,
} from './incisione.mjs';
import { binaryEntropy, bits } from '../../assets/common/informazione.js';
import { fmt } from '../../assets/percorso/grafica.js';
import { month, model } from '../../informazione/calcoli.js';

// Tasto, rocchetti e ricevitore condividono la proiezione delle copertine.
function station(x, writer) {
  const p = plane(x, 135, 1.05);
  let s = p.base(145, 102, 'wood', 0) + p.box(-65, -42, 0, 124, 80, 7, 'plate');
  if (writer) {
    s += repeat(2, (i) => {
      const a = -36 + 46 * i;
      return (
        p.disc(a, -11, 7, 19, 6, 'brass') +
        p.disc(a, -11, 13, 16, 40, 'teal') +
        repeat(9, (j) => p.ring(a, -11, 15 + j * 4, 16, 'none', '#54809f', 0.95)) +
        p.disc(a, -11, 53, 19, 6, 'brass') +
        p.disc(a, -11, 59, 9, 10, 'dark')
      );
    });
    s +=
      p.box(-50, -18, 69, 85, 11, 6, 'brass') +
      p.box(23, -17, 13, 7, 30, 57, 'wood') +
      p.flat(
        [
          [-40, 9, 9],
          [48, 9, 9],
          [48, 33, 9],
          [-40, 33, 9],
        ],
        '#aa9873',
        paper,
      ) +
      repeat(7, (i) =>
        p.wire(
          [
            [-32 + i * 10, 19, 10],
            [-28 + i * 10, 19, 10],
          ],
          ink,
          2,
        ),
      );
  } else {
    s +=
      p.box(-29, -18, 7, 18, 34, 32, 'brass') +
      p.box(-53, -8, 40, 103, 16, 6, 'brass') +
      p.disc(-36, 0, 46, 5, 7, 'wood') +
      p.disc(40, 0, 7, 10, 11, 'sun') +
      p.disc(40, 0, 46, 8, 11, 'brass') +
      p.disc(40, 0, 57, 20, 10, 'teal') +
      repeat(4, (i) => p.disc(-46 + (i % 2) * 18, 21 + Math.floor(i / 2) * 10, 7, 4, 8, 'brass'));
  }
  return s;
}
function telegraph() {
  const word = '10110';
  return (
    station(132, false) +
    station(587, true) +
    line(
      [
        [222, 117],
        [264, 117],
        ...Array.from(word).flatMap((b, i) => [
          [265 + i * 38, 117 - b * 43],
          [303 + i * 38, 117 - b * 43],
        ]),
        [455, 117],
        [497, 117],
      ],
      ice,
      2.4,
    ) +
    scale(265, 134, 190, 20) +
    repeat(5, (i) => label(284 + 38 * i, 164, word[i], green, 20)) +
    label(132, 222, t('Trasmissione', 'Sender')) +
    label(360, 222, t('Segnale', 'Signal')) +
    label(587, 222, t('Ricezione', 'Receiver'))
  );
}
function groups() {
  return [8, 4, 2, 1]
    .map((n, i) => {
      const x = 99 + i * 174,
        p = plane(x, 134, 0.84);
      return (
        p.base(128, 80) +
        repeat(8, (j) =>
          p.box(
            -59 + 30 * (j % 4),
            -30 + 32 * Math.floor(j / 4),
            0,
            26,
            26,
            j < n ? 36 : 4,
            j < n ? 'cyan' : 'dark',
          ),
        ) +
        label(x, 33, i + t(' bit', i === 1 ? ' bit' : ' bits'), green) +
        label(x, 219, n + ' / 8', ice) +
        (i !== 3 ? link(x + 69, x + 102, 91) : '')
      );
    })
    .join('');
}
function surprise() {
  const p = plane(330, 119, 0.73);
  return (
    p.base(380, 92, 'board', 16) +
    repeat(6, (i) => {
      const x = i * 58 - 165;
      const h = 12 + i * 14;
      return (
        p.disc(x, 0, 0, 21, 6, 'brass') +
        p.disc(x, 0, 6, 16, h, 'teal') +
        repeat(i + 1, (k) => p.ring(x, 0, 7 + 14 * k, 16, 'none', ice, 0.85)) +
        p.disc(x, 0, h + 6, 17, 3, 'cyan') +
        label(...p.at(x, 0, h + 26), i + 1, ice, 20)
      );
    }) +
    label(103, 46, '−log₂ p', green, 23) +
    label(566, 75, 'p → p / 2', paper) +
    label(566, 108, '+1 bit', ice, 24) +
    label(122, 231, t('Probabilità', 'Probability'), paper, 18) +
    repeat(6, (i) => label(274 + i * 65, 231, '1/' + 2 ** (i + 1), green, 19))
  );
}
function balance() {
  const lines = [0.5, 0.1, 0.01];
  return (
    lines
      .map((p, i) => {
        const x = i * 232 + 128,
          ratio = p * bits(p);
        return (
          label(x, 44, 'p = ' + fmt(p), paper) +
          rect(x - 83, 69, 166, 45, ink, dim) +
          rect(x - 83, 69, 166 * ratio, 45, sea, ice) +
          rect(x - 83 + 166 * ratio, 69, 166 * (1 - p) * bits(1 - p), 45, moss, green) +
          scale(x - 83, 131, 166) +
          label(x, 168, fmt(binaryEntropy(p), 3) + t(' bit', p === 0.5 ? ' bit' : ' bits'), ice, 23)
        );
      })
      .join('') +
    label(
      360,
      217,
      t(
        'Pioggia  +  sole     ·     scala comune da 0 a 1 bit',
        'Rain  +  sun     ·     common scale from 0 to 1 bit',
      ),
      paper,
      19,
    )
  );
}
function calendar() {
  return (
    [false, true]
      .map((wet, i) => {
        const x = 52 + i * 355,
          p = plane(x + 119, 104, 0.82);
        const { raw, code } = month(wet);
        return (
          p.base(186, 106, 'board', 0) +
          repeat(30, (k) => {
            const j = k % 6,
              row = Math.floor(k / 6),
              rain = raw[k] === '1';
            return p.box(
              -85 + j * 29,
              -46 + row * 19,
              0,
              26,
              16,
              rain ? 35 : 7,
              rain ? 'cyan' : 'wood',
            );
          }) +
          label(
            x + 119,
            205,
            (wet ? '1 + 30' : '0') +
              '   →   ' +
              code.length +
              t(' bit', code.length === 1 ? ' bit' : ' bits'),
            wet ? ice : green,
            22,
          )
        );
      })
      .join('') +
    line(
      [
        [360, 35],
        [360, 208],
      ],
      dim,
      1,
    )
  );
}
function cost() {
  const p = 0.01;
  return [0.5, p]
    .map((q, i) => {
      const x = 66 + i * 337;
      const loss = (n) => bits(q) + (n - 1) * bits(1 - q);
      return (
        label(x + 143, 39, (i ? 'Kade' : 'Nyx') + ' · Q = ' + fmt(q), paper) +
        line(
          [
            [x, 63],
            [x, 180],
            [x + 280, 180],
          ],
          dim,
        ) +
        repeat(3, (j) => label(x - 22, 186 - 58.5 * j, 50 * j, paper, 16)) +
        line(
          [
            [x, 180 - 1.17 * loss(1)],
            [x + 280, 180 - 1.17 * loss(100)],
          ],
          i ? ice : green,
          3,
        ) +
        label(x + 143, 214, fmt(loss(100), 2) + t(' bit', ' bits'), i ? ice : green, 22) +
        label(x, 200, '1', paper, 15) +
        label(x + 280, 200, '100', paper, 15)
      );
    })
    .join('');
}
function adjustment() {
  const state = model(0, 0.25);
  return (
    [0, state.next]
      .map((w, i) => {
        const x = 144 + 435 * i,
          p = plane(x, 132);
        return (
          p.base(130, 100) +
          p.disc(0, 0, 0, 46, 17, 'wood') +
          wheel(p, 0, 0, 17, 42, w / 3 - 0.375) +
          label(x, 219, 'w = ' + fmt(w), ice) +
          label(x, 43, 'q = ' + fmt(model(w, 0.25).q), paper)
        );
      })
      .join('') +
    label(360, 88, '∂L/∂w', green, 23) +
    link(281, 439, 119) +
    label(360, 158, fmt(state.grad), ice, 23)
  );
}
function typecase() {
  const cases = ['il', 'cane', 'del', 'vicino', '?'];
  return (
    repeat(5, (i) => {
      const p = plane(88 + 135 * i, 127, 0.83);
      return (
        p.box(-52, -29, 0, 104, 58, 22, i === 4 ? 'brass' : 'teal') +
        p.mark(0, 0, 23, cases[i], i === 4 ? green : paper, 24, 'top') +
        label(88 + 135 * i, 193, i === 4 ? 'x₅' : 'x' + '₁₂₃₄'[i], i === 4 ? green : ice, 20)
      );
    }) +
    line(
      [
        [45, 85],
        [45, 55],
        [529, 55],
        [529, 85],
      ],
      ice,
      1.7,
    ) +
    link(529, 625, 55)
  );
}
export const first = {
  telegramma: figure(
    t(
      'Un tasto telegrafico, cinque impulsi binari e un ricevitore.',
      'A telegraph key, five binary symbols and a receiver.',
    ),
    t(
      'Il segnale assume due livelli. Nelle cinque unità di tempo rappresentate, il ricevitore distingue la successione 10110.',
      'The signal takes two levels. In the five time slots shown, the receiver distinguishes the sequence 10110.',
    ),
    telegraph,
  ),
  scelta: figure(
    t(
      'Otto elementi si riducono a quattro, poi a due e infine a uno.',
      'Eight candidates narrow to four, two and finally one.',
    ),
    t(
      'I rilievi azzurri individuano i casi ancora possibili. A ciascuna risposta il loro numero si dimezza.',
      'Blue blocks mark the remaining possibilities. Each answer halves their number.',
    ),
    groups,
  ),
  gradini: figure(
    t(
      'Sei colonne da uno a sei bit per probabilità da un mezzo a un sessantaquattresimo.',
      'Six columns from one to six bits for probabilities from one half to one sixty-fourth.',
    ),
    t(
      'Per ogni dimezzamento della probabilità, la sorpresa cresce della stessa quantità. Le divisioni sui cilindri corrispondono a un bit.',
      'Every halving of probability adds the same amount of surprise. Each division on a cylinder represents one bit.',
    ),
    surprise,
  ),
  contributi: figure(
    t(
      'Entropia binaria per probabilità di pioggia pari al 50, 10 e 1 per cento.',
      'Binary entropy for rain probabilities of 50, 10 and 1 per cent.',
    ),
    t(
      'Contributi alla sorpresa media della pioggia, in azzurro, e del sole, in verde. A Helion-9 piove un giorno su cento, eppure alla pioggia si deve circa l’82% della sorpresa media.',
      'Rain contributes the blue portion of mean surprise and sunshine the green portion. At Helion-9 it rains one day in a hundred, yet rain accounts for about 82% of the mean surprise.',
    ),
    balance,
  ),
  calendario: figure(
    t(
      'Due calendari di trenta giorni, uno asciutto e uno con pioggia il dodicesimo giorno.',
      'Two thirty-day calendars, one dry and one with rain on day twelve.',
    ),
    t(
      'Il mese asciutto riceve il codice 0. Per ciascuno degli altri mesi il prefisso 1 precede i trenta simboli del diario.',
      'A dry month receives code 0. For every other month the prefix 1 precedes the thirty symbols of the diary.',
    ),
    calendar,
  ),
  conti: figure(
    t(
      'Costo cumulato in cento giorni. Nyx spende cento bit e Kade circa otto.',
      'Cumulative cost over a hundred days. Nyx spends a hundred bits and Kade about eight.',
    ),
    t(
      'La prima giornata è piovosa, le altre novantanove sono serene. Le due scale verticali vanno da zero a cento bit e consentono di confrontare i costi cumulati.',
      'Rain on day one is followed by 99 dry days. Both vertical axes run from zero to one hundred bits so the cumulative costs can be compared.',
    ),
    cost,
  ),
  correzione: figure(
    t(
      'Regolazione del peso dopo avere osservato un giorno di pioggia su quattro.',
      'Weight adjustment after observing one rainy day out of four.',
    ),
    t(
      'Con passo unitario si sottrae al peso la derivata della perdita. La probabilità prevista si avvicina così alla frequenza osservata.',
      'With a unit step, subtract the loss derivative from the weight. The predicted probability moves closer to the observed frequency.',
    ),
    adjustment,
  ),
  caratteri: figure(
    t(
      'Quattro caratteri tipografici con il prefisso il cane del vicino e un quinto spazio da riempire.',
      'Four printing blocks spell out il cane del vicino, leaving a fifth place to fill.',
    ),
    t(
      'Le quattro parole già composte costituiscono il contesto dal quale dipende la distribuzione della quinta.',
      'The four words already set in type provide the context for the distribution of the fifth.',
    ),
    typecase,
  ),
};
