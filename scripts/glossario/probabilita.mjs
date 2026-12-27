// Disegni dei primi due capitoli. Ogni valore stampato è calcolato qui o dalle funzioni del sito.
import { entropy, binaryEntropy, kl } from '../../assets/common/informazione.js';
import {
  plane,
  line,
  oval,
  copper,
  ice,
  amber,
  paper,
  ink,
  dim,
  t,
  repeat,
  range,
  num,
  say,
  arrow,
  ball,
  slab,
  columns,
  board,
  strip,
  rod,
  relief,
  drum,
  tower,
  tag,
  legend,
} from './forme.mjs';

const lg = Math.log2;
const choose = (n, k) => range(k, (i) => (n - i) / (i + 1)).reduce((a, b) => a * b, 1);
const six = range(16, (i) => [8, 4, 2, 1].map((b) => (i & b ? 1 : 0))).filter(
  (r) => r.reduce((a, b) => a + b) === 2,
);
const joint = [0.8 * 0.1, 0.2 * 0.3];
const post = joint.map((v) => v / (joint[0] + joint[1]));
const beam = (left, right) => {
  const tilt = 14,
    p = plane(240, 214);
  const [L, R] = [
    [92, 108 + tilt],
    [388, 108 - tilt],
  ];
  return (
    slab(p, 96, 60, 'board', 0) +
    p.box(-7, -7, 0, 14, 14, 92, 'wood') +
    line([L, R], amber, 5) +
    ball([240, 108], 8) +
    repeat(2, (i) => {
      const [x, y] = i ? R : L;
      return (
        line(
          [
            [x - 34, y + 62],
            [x, y],
            [x + 34, y + 62],
          ],
          copper,
          1.5,
        ) + oval(x, y + 62, 44, 14, '#392b17', amber, 1.4)
      );
    }) +
    left(L[0], L[1] + 60) +
    right(R[0], R[1] + 60)
  );
};
const weight = (x, y, h, tone) => plane(x, y - 8).box(-13, -13, 0, 26, 26, h, tone);

export const probability = {
  sorgente: {
    art: () => {
      const p = plane(116, 176);
      return (
        slab(p, 96, 96) +
        p.box(-26, -26, 0, 52, 52, 40, 'teal') +
        p.disc(0, 0, 40, 9, 46, 'brass') +
        p.disc(0, 0, 86, 13, 8, 'cyan') +
        repeat(3, (i) =>
          oval(...p.at(0, 0, 94), 22 + 13 * i, 11 + 7 * i, 'none', ice).replace(
            'stroke-width="1"',
            'stroke-width="1.4" opacity="' + (0.8 - i * 0.22) + '"',
          ),
        ) +
        strip([0, 0, 1, 0, 0, 0], {
          p: plane(318, 150),
          cell: 32,
          tone: (i, j, v) => (v ? 'cyan' : 'wood'),
        }) +
        arrow([176, 150], [214, 128])
      );
    },
  },
  bit: {
    steps: [
      [
        'Otto cassetti possibili. La chiave è in uno solo.',
        'Eight possible drawers. The key is in one of them.',
      ],
      [
        'Una risposta sì o no dimezza i casi. È stato acquistato un bit.',
        'A yes-or-no answer halves the cases. One bit has been gained.',
      ],
      [
        'La seconda risposta ne lascia due. I bit sono due.',
        'The second answer leaves two. The bits are two.',
      ],
      [
        'La terza risposta indica il cassetto. log₂ 8 = 3 bit.',
        'The third answer points to the drawer. log₂ 8 = 3 bits.',
      ],
    ],
    art: (k) => {
      const lo = [0, 4, 4, 5][k],
        n = 8 / 2 ** k;
      const on = (i, j) => i * 4 + j >= lo && i * 4 + j < lo + n;
      return (
        board(
          [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
          ],
          {
            cell: 58,
            y: 146,
            tone: (i, j) => (on(i, j) ? (k === 3 ? 'cyan' : 'sun') : 'dark'),
            height: (i, j) => (on(i, j) ? 34 : 8),
            text: (i, j, v) => v,
            color: (i, j) => (on(i, j) ? (k === 3 ? paper : ink) : dim),
            size: 22,
          },
        ) + say(240, 276, `${n} → ${num(lg(n))} bit`, ice, 18)
      ).replace(/→ (0|2|3) bit</, (m, d) => '→ ' + d + t(' bit', ' bits') + '<');
    },
  },
  sorpresa: {
    art: () =>
      columns([1, 2, 3, 4, 5], {
        labels: ['½', '¼', '⅛', '1/16', '1/32'],
        gap: 58,
        w: 30,
        h: 118,
        y: 186,
      }) + say(66, 52, '−log₂ p', amber, 19),
  },
  entropia: {
    art: () => {
      const P = [1 / 2, 1 / 4, 1 / 8, 1 / 8];
      return (
        columns(
          P.map((p) => -p * lg(p)),
          {
            labels: ['½', '¼', '⅛', '⅛'],
            gap: 62,
            w: 32,
            h: 88,
            y: 178,
            tones: ['sun', 'cyan', 'cyan', 'cyan'],
          },
        ) + tag(356, 52, 'H = ' + num(entropy(P)) + t(' bit', ' bits'), ice)
      );
    },
  },
  microstato: {
    art: () => {
      const p = plane(236, 138);
      return (
        board(six, {
          p,
          cell: 33,
          tone: (i, j, v) => (v ? 'cyan' : 'wood'),
          height: (i, j, v) => (v ? 20 : 6),
        }) +
        tag(98, 52, t('2 su 4 in alto', '2 of 4 up'), amber) +
        say(388, 262, '6 → ' + num(lg(6)) + t(' bit', ' bits'), ice, 18)
      );
    },
  },
  'entropia-fisica': {
    art: () => {
      const W = range(5, (k) => choose(4, k));
      return (
        columns(W, {
          labels: ['0', '1', '2', '3', '4'],
          gap: 58,
          w: 32,
          h: 104,
          y: 182,
          tones: ['wood', 'wood', 'cyan', 'wood', 'wood'],
        }) +
        tag(92, 48, 'S = k ln Ω', amber) +
        say(394, 60, 'Ω', amber, 20)
      );
    },
  },
  tipica: {
    art: () =>
      board(
        range(5, (i) => range(20, (j) => Number(i * 20 + j === 57))),
        {
          cell: 15,
          y: 128,
          tone: (i, j, v) => (v ? 'cyan' : 'wood'),
          height: (i, j, v) => (v ? 26 : 5),
        },
      ) +
      tag(136, 252, t('99 sereni, 1 di pioggia', '99 dry, 1 of rain'), amber) +
      say(392, 60, num(-99 * lg(0.99) - lg(0.01), 2) + t(' bit', ' bits'), ice, 18),
  },
  prob: {
    art: () =>
      tower(
        [
          [75, 'cyan', '0,5'.replace(',', t(',', '.'))],
          [45, 'sun', '0,3'.replace(',', t(',', '.'))],
          [30, 'plum', '0,2'.replace(',', t(',', '.'))],
        ],
        { x: 240, y: 226, w: 78 },
      ) +
      line(
        [
          [338, 226],
          [338, 62],
        ],
        dim,
        1.5,
      ) +
      repeat(
        2,
        (i) =>
          line(
            [
              [330, i ? 62 : 226],
              [346, i ? 62 : 226],
            ],
            dim,
            1.5,
          ) + say(362, (i ? 62 : 226) + 6, i ? '1' : '0', amber, 18),
      ),
  },
  mutua: {
    art: () => {
      const h = binaryEntropy(0.1),
        p = plane(224, 128);
      return (
        slab(p, 290, 116, 'board', 0) +
        rod(
          [
            [h, 'wood', 'H(X ∣ Y)'],
            [1 - h, 'cyan', 'I'],
          ],
          { p, at: -26, total: 2 - (1 - h), length: 270 },
        ) +
        rod(
          [
            [1 - h, 'cyan', 'I'],
            [h, 'brass', 'H(Y ∣ X)'],
          ],
          { p, at: 26, total: 2 - (1 - h), from: h, length: 270 },
        ) +
        tag(356, 48, 'I(X; Y) = ' + num(1 - h) + ' bit', ice)
      ).replace(/ bit</, t(' bit<', ' bits<'));
    },
  },
  incrociata: {
    art: () => {
      const P = [3 / 4, 1 / 4],
        H = entropy(P),
        D = kl(P, [0.5, 0.5]);
      const p = plane(240, 204);
      return (
        slab(p, 230, 96, 'board', 0) +
        tower([[H * 120, 'cyan', num(H)]], { p, at: -60, bare: true }) +
        tower(
          [
            [H * 120, 'cyan', num(H)],
            [D * 120, 'sun', num(D)],
          ],
          { p, at: 56, bare: true },
        ) +
        p.mark(-60, 40, 1, 'H(P)', amber, 15, 'top') +
        p.mark(56, 40, 1, 'H(P, Q)', amber, 15, 'top') +
        tag(392, 74, 'KL(P ∥ Q)', amber, [334, 126])
      );
    },
  },
  kl: {
    art: () => {
      const P = [1 / 2, 1 / 4, 1 / 8, 1 / 8];
      const p = plane(240, 176);
      return (
        slab(p, 280, 104, 'board', 0) +
        repeat(4, (i) => {
          const x = (i - 1.5) * 66;
          return (
            p.box(x - 14, -36, 0, 26, 26, 130 * 0.25, 'wood') +
            p.box(x - 14, 4, 0, 26, 26, 130 * P[i], 'cyan')
          );
        }) +
        legend([
          ['#39666b', 'P'],
          ['#453820', 'Q'],
        ]) +
        tag(112, 262, 'KL(P ∥ Q) = ' + num(kl(P, [0.25, 0.25, 0.25, 0.25])) + ' bit', ice)
      ).replace(/ bit</, t(' bit<', ' bits<'));
    },
  },
};

const branch = (p, a, b, c = copper, w = 2) =>
  p.wire(
    [
      [...a, 6],
      [...b, 6],
    ],
    c,
    w,
  );
export const inference = {
  condizionata: {
    art: () =>
      board(
        range(5, (i) => range(20, (j) => i * 20 + j)),
        {
          cell: 15,
          y: 122,
          tone: (i, j, v) =>
            v < 80 ? (v % 10 === 9 ? 'sun' : 'dark') : v % 20 < 6 ? 'cyan' : 'teal',
          height: (i, j, v) => ((v < 80 ? v % 10 === 9 : v % 20 < 6) ? 26 : 5),
        },
      ) +
      tag(122, 246, 'P(R ∣ B) = 6/20', ice) +
      legend([
        ['#c69c53', t('8 scatti all’asciutto', '8 signals when dry')],
        ['#39666b', t('6 sotto la pioggia', '6 in the rain')],
      ]),
  },
  prior: {
    art: () =>
      columns([1, 20, 25, 50], {
        values: ['1%', '20%', '25%', '50%'],
        labels: ['Helion-9', t('Banco', 'Bench'), 'Vesper-3', 'Nereide-7'],
        gap: 68,
        w: 32,
        h: 104,
        y: 178,
        lsize: 13,
        tones: ['cyan', 'wood', 'cyan', 'cyan'],
      }),
  },
  verosimiglianza: {
    art: () =>
      columns([0.1, 0.3], {
        labels: [t('Asciutto', 'Dry'), t('Pioggia', 'Rain')],
        gap: 104,
        w: 46,
        h: 118,
        y: 196,
        tones: ['sun', 'cyan'],
        size: 19,
      }) + tag(110, 56, 'P(R ∣ ·)', amber),
  },
  posteriore: {
    steps: [
      [
        'Prima dello scatto l’asciutto ha probabilità 0,8, la pioggia 0,2.',
        'Before the signal dry weather has probability 0.8, rain 0.2.',
      ],
      [
        'Ogni ipotesi si moltiplica per la probabilità che dava allo scatto, 0,1 e 0,3.',
        'Each hypothesis is multiplied by the probability it gave to the signal, 0.1 and 0.3.',
      ],
      [
        'Si divide per la somma 0,14. Restano 0,571 e 0,429.',
        'Dividing by the sum 0.14 leaves 0.571 and 0.429.',
      ],
    ],
    art: (k) =>
      columns([[0.8, 0.2], joint, post][k], {
        max: k === 1 ? 0.16 : 0.8,
        labels: [t('Asciutto', 'Dry'), t('Pioggia', 'Rain')],
        gap: 104,
        w: 46,
        h: 118,
        y: 196,
        tones: ['sun', 'cyan'],
        size: 19,
      }) + tag(96, 36, ['P(H)', 'P(H) P(R ∣ H)', 'P(H ∣ R)'][k], amber),
  },
  bayes: {
    art: () => {
      const p = plane(204, 122),
        N = [
          [-100, 0],
          [0, -46],
          [0, 46],
          [100, -70],
          [100, -22],
          [100, 22],
          [100, 70],
        ];
      const E = [
        [0, 1],
        [0, 2],
        [1, 3],
        [1, 4],
        [2, 5],
        [2, 6],
      ];
      const names = ['100', '80', '20', '72', '8', '6', '14'];
      const lit = [4, 5];
      const order = [0, 1, 3, 2, 4, 5, 6];
      return (
        slab(p, 256, 190) +
        E.map(([a, b]) =>
          branch(p, N[a], N[b], lit.includes(b) ? amber : copper, lit.includes(b) ? 3 : 2),
        ).join('') +
        order
          .map((i) =>
            drum(
              p,
              ...N[i],
              names[i],
              lit.includes(i) ? 'cyan' : i > 2 ? 'dark' : 'wood',
              18,
              lit.includes(i) ? 22 : 10,
              15,
            ),
          )
          .join('') +
        tag(376, 52, '8/14, 6/14', ice)
      );
    },
  },
  deciban: {
    art: () =>
      beam(
        (x, y) => repeat(3, (i) => weight(x - 26 + 26 * i, y - 8 + 6 * (i % 2), 20, 'cyan')),
        (x, y) => weight(x, y, 20, 'sun'),
      ) + tag(240, 40, 'log₂ 3 = ' + num(lg(3)) + t(' bit', ' bits'), ice),
  },
  indipendenza: {
    art: () => {
      const p = plane(226, 128);
      return (
        slab(p, 270, 86) +
        branch(p, [-88, 0], [0, 0], amber, 3) +
        branch(p, [0, 0], [88, 0], amber, 3) +
        drum(p, -88, 0, 'X', 'cyan', 22, 14, 20) +
        p.box(-24, -24, 0, 48, 48, 34, 'brass') +
        p.mark(0, 0, 34, 'O', paper, 20, 'top') +
        drum(p, 88, 0, 'S', 'cyan', 22, 14, 20) +
        tag(356, 52, 'P(S ∣ O, X) = P(S ∣ O)', ice)
      );
    },
  },
  marginale: {
    art: () => {
      const M = [
          [0.2 * 0.8, 0.2 * 0.2],
          [0.8 * 0.1, 0.8 * 0.9],
        ],
        S = [M[0][0] + M[1][0], M[0][1] + M[1][1]];
      const p = plane(236, 150);
      return (
        board([...M, S], {
          p,
          cell: 62,
          tone: (i) => (i === 2 ? 'sun' : 'cyan'),
          height: (i, j, v) => 6 + 20 * v,
          text: (i, j, v) => num(v, 2),
          color: (i) => (i === 2 ? ink : paper),
          size: 18,
        }) + tag(116, 48, 'P(O) = ∑ P(X, O)', amber)
      );
    },
  },
  massima: {
    art: () => {
      const f = (u) => (u ** 6 * (1 - u) ** 14) / (0.3 ** 6 * 0.7 ** 14);
      const r = relief(f, { h: 118, y: 190 });
      return (
        r.s +
        ball(r.at(0.3, 0, 8), 8) +
        r.p.mark(r.X(0.3), 44, 1, '0,3'.replace(',', t(',', '.')), amber, 16, 'top') +
        tag(348, 56, t('6 scatti su 20', '6 signals in 20'), ice)
      );
    },
  },
  fisher: {
    art: () => {
      const J = (u) => 1 / ((0.02 + 0.96 * u) * (0.98 - 0.96 * u));
      const r = relief((u) => J(u) / J(0), { h: 92, y: 202 });
      return (
        r.s +
        ball(r.at(0.5, 0, 8), 7) +
        say(...r.at(0.5, 0, 26), 'J = 4', paper, 16) +
        tag(344, 46, 'J(p) = 1/[p(1 − p)]', amber)
      );
    },
  },
  'fisher-rao': {
    art: () => {
      const p = plane(196, 128),
        R = 190,
        at = (q) => {
          const a = Math.asin(Math.sqrt(q));
          return [-95 + R * Math.cos(a), -95 + R * Math.sin(a)];
        };
      const arc = (a, b, c, w) =>
        p.wire(
          range(41, (i) => [...at(a + ((b - a) * i) / 40), 3]),
          c,
          w,
        );
      const dist = (a, b) => 2 * Math.abs(Math.asin(Math.sqrt(b)) - Math.asin(Math.sqrt(a)));
      return (
        slab(p, 214, 214) +
        p.wire(
          range(41, (i) => [
            -95 + R * Math.cos((i * Math.PI) / 80),
            -95 + R * Math.sin((i * Math.PI) / 80),
            1,
          ]),
          paper,
          2,
        ) +
        arc(0.01, 0.06, ice, 7) +
        arc(0.45, 0.5, amber, 7) +
        [0.01, 0.06, 0.45, 0.5]
          .map((q, i) => p.disc(...at(q), 2, 5, 9, i < 2 ? 'cyan' : 'sun'))
          .join('') +
        legend([
          ['#7ac6cf', '1% – 6% · ' + num(dist(0.01, 0.06))],
          ['#e0b461', '45% – 50% · ' + num(dist(0.45, 0.5))],
        ])
      );
    },
  },
};
