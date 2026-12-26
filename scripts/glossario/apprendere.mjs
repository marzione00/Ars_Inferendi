// Disegni dei capitoli 6–10.
import { entropy } from '../../assets/common/informazione.js';
import { wheel } from '../figure/incisione.mjs';
import {
  plane,
  copper,
  ice,
  amber,
  paper,
  ink,
  dim,
  rust,
  t,
  series,
  list,
  num,
  say,
  dashed,
  arrow,
  ball,
  slab,
  columns,
  board,
  rod,
  wall,
  drum,
  network,
  tag,
  legend,
} from './forme.mjs';
const lg = Math.log2;
const comma = (s) => s.replaceAll(',', t(',', '.'));
const edge = (p, a, b, c = copper, w = 2, extra = '') =>
  p.wire(
    [
      [...a, 6],
      [...b, 6],
    ],
    c,
    w,
    extra,
  );
const softmax = (z, T = 1) => {
  const e = z.map((v) => Math.exp(v / T)),
    s = e.reduce((a, b) => a + b);
  return e.map((v) => v / s);
};
const sigma = (z) => 1 / (1 + Math.exp(-z));
const T6 = [1, 2, 3, 6, 9, 10];
const rounds = (() => {
  let c = [1, 4];
  const out = [c];
  for (let k = 0; k < 2; k++) {
    const m = (c[0] + c[1]) / 2;
    c = [T6.filter((x) => x < m), T6.filter((x) => x >= m)].map(
      (g) => g.reduce((a, b) => a + b) / g.length,
    );
    out.push(c);
  }
  return out;
})();
const chain = (p, xs, names, tones, o = {}) =>
  slab(p, xs.at(-1) - xs[0] + 80, 74, 'board', 20) +
  xs
    .slice(1)
    .map((x, i) => edge(p, [xs[i], 0], [x, 0], o.wire ?? copper, o.w ?? 3))
    .join('') +
  xs
    .map(
      (x, i) =>
        p.box(x - 19, -19, 0, 38, 38, o.h?.[i] ?? 26, tones[i] ?? 'cyan') +
        p.mark(x, 0, o.h?.[i] ?? 26, names[i], o.color?.[i] ?? paper, 19, 'top'),
    )
    .join('');

export const structures = {
  supervisionato: {
    art: () => {
      const A = plane(142, 118),
        B = plane(338, 172),
        P = [
          [-34, -34],
          [0, -34],
          [-34, 0],
          [34, 0],
          [0, 34],
          [34, 34],
        ];
      const side = (p, f) =>
        slab(p, 118, 118) +
        P.map(([x, y], i) => p.box(x - 11, y - 11, 0, 22, 22, 20, f(i))).join('');
      return (
        side(A, (i) => (i < 3 ? 'cyan' : 'sun')) +
        side(B, () => 'plate') +
        tag(142, 248, t('Con i nomi', 'With names'), amber) +
        tag(338, 54, t('Senza nomi', 'Without names'), ice)
      );
    },
  },
  guadagno: {
    art: () => {
      const rest = (5 / 8) * entropy([1 / 5, 4 / 5]),
        p = plane(234, 128);
      return (
        slab(p, 300, 130, 'board', 0) +
        rod([[1, 'wood', 'H(Y) = 1']], { p, at: -34, length: 280, size: 17 }) +
        rod(
          [
            [rest, 'wood', num(rest)],
            [1 - rest, 'cyan', 'G = ' + num(1 - rest)],
          ],
          { p, at: 34, length: 280, size: 17 },
        ) +
        tag(372, 52, 'G = H(Y) − H(Y ∣ R)', ice)
      );
    },
  },
  albero: {
    art: () => {
      const p = plane(214, 138);
      const leaf = (y, a, b) =>
        p.box(56, y - 22, 0, 44, 44, 9 * a, 'cyan') +
        (b ? p.box(56, y - 22, 9 * a, 44, 44, 9 * b, 'sun') : '');
      return (
        slab(p, 250, 180) +
        edge(p, [-76, 0], [74, -52], amber, 3) +
        edge(p, [-76, 0], [74, 52], amber, 3) +
        leaf(-52, 3, 0) +
        p.box(-104, -28, 0, 56, 56, 36, 'brass') +
        p.mark(-76, 0, 36, '< 6', paper, 20, 'top') +
        leaf(52, 1, 4) +
        legend([
          ['#39666b', 'Helion-9'],
          ['#c69c53', 'Nereide-7'],
        ])
      );
    },
  },
  kmeans: {
    steps: [
      [
        'I centri partono da 1 e 4 gradi. Ogni scheda sceglie il più vicino.',
        'The centres start from 1 and 4 degrees. Each card chooses the nearer.',
      ],
      [
        'Ogni centro si porta nella media delle proprie schede, 1,5 e 7. La scheda da 3 gradi cambia gruppo.',
        'Each centre moves to the mean of its cards, 1.5 and 7. The card with 3 degrees changes group.',
      ],
      [
        'I centri arrivano a 2 e 8,33. Nessuna scheda cambia più.',
        'The centres reach 2 and 8.33. No card changes any more.',
      ],
    ],
    art: (k) => {
      const c = rounds[k],
        m = (c[0] + c[1]) / 2,
        p = plane(222, 140),
        X = (v) => (v - 5.5) * 28;
      return (
        slab(p, 300, 110, 'board', 28) +
        p.wire(
          [
            [X(m), -52, 2],
            [X(m), 52, 2],
          ],
          paper,
          2,
          dashed,
        ) +
        T6.map(
          (v) =>
            p.box(X(v) - 11, -36, 0, 22, 22, 20, v < m ? 'cyan' : 'sun') +
            p.mark(X(v), -25, 20, String(v), v < m ? paper : ink, 14, 'top'),
        ).join('') +
        c.map((v, i) => p.disc(X(v), 24, 0, 13, 30, i ? 'sun' : 'cyan')).join('') +
        tag(372, 52, c.map((v) => num(v, 2)).join(' · '), amber)
      );
    },
  },
};
export const nets = {
  neurone: {
    art: () => {
      const p = plane(224, 140),
        I = [-56, 0, 56];
      return (
        slab(p, 260, 166) +
        I.map((y) => edge(p, [-92, y], [20, 0], copper, 3)).join('') +
        edge(p, [20, 0], [98, 0], amber, 4) +
        I.map((y, i) => drum(p, -92, y, 'x' + '₁₂₃'[i], 'cyan', 17, 12, 17)).join('') +
        p.box(-10, -30, 0, 60, 60, 34, 'brass') +
        p.mark(20, 0, 34, '∑ σ', paper, 21, 'top') +
        drum(p, 102, 0, 'q', 'sun', 17, 12, 18) +
        tag(368, 52, 'q = σ(w · x + b)', amber)
      );
    },
  },
  nascosto: {
    art: () =>
      network([2, 2, 1], {
        gx: 104,
        gy: 74,
        p: plane(236, 146),
        r: 20,
        size: 17,
        tone: (l) => ['wood', 'cyan', 'sun'][l],
        name: (l, i) => [['x', 'y'], ['h₁', 'h₂'], ['z']][l][i],
      }) + tag(362, 52, 'h₁ = ReLU(x − y)', ice),
  },
  backprop: {
    steps: [
      [
        'La luce 0,8 attraversa i due stadi. L’apparecchio annuncia 0,334.',
        'The light 0.8 crosses the two stages. The device announces 0.334.',
      ],
      ['Era giorno. L’esito costa 1,582 bit.', 'It was day. The outcome costs 1.582 bits.'],
      [
        'Le derivate risalgono dall’uscita al primo peso, moltiplicandosi a ogni passaggio.',
        'The derivatives climb back from the output to the first weight, multiplying at each passage.',
      ],
    ],
    art: (k) => {
      const h = sigma(0.8),
        q = sigma(-h),
        p = plane(214, 146);
      const a = (x, z) => p.at(x, 0, z);
      return (
        chain(
          p,
          [-96, 0, 96],
          [comma('0,8'), num(h, 2), num(q)],
          ['cyan', 'cyan', k ? 'plum' : 'sun'],
          {
            h: [26, 26, k ? 44 : 26],
            color: [paper, paper, k ? paper : ink],
            wire: k === 2 ? amber : ice,
            w: k === 2 ? 2 : 4,
          },
        ) +
        (k === 2
          ? arrow(a(84, 74), a(12, 62), amber, 3) + arrow(a(-12, 62), a(-84, 62), amber, 3)
          : '') +
        (k ? tag(374, 62, '−log₂ q = ' + num(-lg(q)), rust) : '')
      );
    },
  },
  campionamento: {
    art: () => {
      const p = plane(140, 170),
        Q = [1 / 8, 7 / 8];
      return (
        slab(p, 130, 130) +
        wheel(p, 0, 0, 0, 50, 0.42) +
        rod(
          [
            [Q[0], 'wood', '0'],
            [Q[1], 'cyan', '1'],
          ],
          { p: plane(336, 122), length: 190, h: 24, size: 18 },
        ) +
        tag(330, 232, comma('0,42 > 1/8 → 1'), amber)
      );
    },
  },
  autoregressiva: {
    steps: [
      ['La macchina ha scritto zero.', 'The machine has written zero.'],
      [
        'Lo zero torna all’ingresso e la ruota sceglie uno.',
        'The zero goes back to the input and the wheel chooses one.',
      ],
      [
        'L’uno torna a sua volta all’ingresso. La striscia cresce una cifra alla volta.',
        'The one goes back to the input in turn. The strip grows one digit at a time.',
      ],
    ],
    art: (k) => {
      const s = [0, 1, 0, 1].slice(0, k + 1),
        p = plane(150, 206),
        q = plane(286, 138);
      const last = q.at((k - 1.5) * 38, 0, 20);
      return (
        board([list(4, (j) => (j <= k ? s[j] : ''))], {
          p: q,
          cell: 38,
          tone: (i, j, v) => (j > k ? 'dark' : v ? 'cyan' : 'wood'),
          height: (i, j) => (j === k ? 18 : 8),
          text: (i, j, v) => v,
          size: 21,
        }) +
        slab(p, 96, 96) +
        p.box(-30, -30, 0, 60, 60, 38, 'brass') +
        p.mark(0, 0, 38, 'Q', paper, 24, 'top') +
        `<path d="M${last[0]} ${last[1] - 14}C${last[0]} 44 150 40 150 146" fill="none" stroke="${amber}" stroke-width="3"/>` +
        arrow([150, 130], [150, 152], amber, 3)
      );
    },
  },
};
const words = ['il', 'cane', 'del', 'vicino', 'abbaia'];
const verbs = ['abbaia', 'abbaiano', 'dorme', 'dormono', 'corre'];
export const language = {
  ngramma: {
    art: () =>
      board([words], {
        cell: 56,
        y: 132,
        x: 226,
        tone: (i, j) => (j < 2 ? 'dark' : j === 4 ? 'sun' : 'cyan'),
        height: (i, j) => (j < 2 ? 6 : 24),
        text: (i, j, v) => v,
        color: (i, j) => (j < 2 ? dim : j === 4 ? ink : paper),
        size: 15,
      }) + tag(376, 54, 'n = 3', amber),
  },
  smoothing: {
    steps: [
      [
        'Senza tacche i quattro verbi letti ricevono un quarto ciascuno, «corre» nulla.',
        'Without tallies the four verbs read receive a quarter each, “corre” nothing.',
      ],
      [
        'Con una tacca per voce i primi scendono a 2/9 e «corre» sale a 1/9.',
        'With one tally per entry the first fall to 2/9 and “corre” rises to 1/9.',
      ],
    ],
    art: (k) =>
      columns(
        verbs.map((_, i) => ((i < 4 ? 1 : 0) + k) / (4 + 5 * k)),
        {
          max: 0.25,
          labels: verbs,
          values: verbs.map((_, i) => (k ? (i < 4 ? '2/9' : '1/9') : i < 4 ? '1/4' : '0')),
          gap: 58,
          w: 32,
          h: 92,
          y: 172,
          lsize: 13,
          tones: ['cyan', 'cyan', 'cyan', 'cyan', 'sun'],
        },
      ),
  },
  token: {
    art: () => {
      const p = plane(230, 144);
      return (
        slab(p, 240, 150, 'board', 0) +
        [
          ['can', 'e'],
          ['can', 'i'],
        ]
          .map((r, i) => {
            const y = (i - 0.5) * 66;
            return (
              p.box(-96, y - 22, 0, 118, 44, 24, 'cyan') +
              p.mark(-37, y, 24, r[0], paper, 25, 'top') +
              p.box(32, y - 22, 0, 52, 44, 24, 'sun') +
              p.mark(58, y, 24, r[1], ink, 25, 'top')
            );
          })
          .join('') +
        tag(354, 48, t('Due parole, tre token', 'Two words, three tokens'), amber)
      );
    },
  },
  bpe: {
    steps: [
      [
        '«cane cani cane» lettera per lettera, dodici segni.',
        '“cane cani cane” letter by letter, twelve signs.',
      ],
      [
        'La coppia più frequente, «c a», diventa un segno solo.',
        'The most frequent pair, “c a”, becomes a single sign.',
      ],
      [
        'Poi si fondono «ca» e «n». I segni sono sei.',
        'Then “ca” and “n” merge. The signs are six.',
      ],
    ],
    art: (k) => {
      const cut = [(w) => [...w], (w) => ['ca', w[2], w[3]], (w) => ['can', w[3]]][k],
        p = plane(238, 136),
        W = 40;
      return (
        slab(p, 190, 176, 'board', 0) +
        ['cane', 'cani', 'cane']
          .map((w, i) => {
            let x = -2 * W;
            return cut(w)
              .map((c) => {
                const L = W * c.length,
                  y = (i - 1) * 54,
                  s =
                    p.box(
                      x + 2,
                      y - 19,
                      0,
                      L - 4,
                      38,
                      c.length > 1 ? 26 : 10,
                      c.length > 1 ? 'sun' : 'cyan',
                    ) +
                    p.mark(
                      x + L / 2,
                      y,
                      c.length > 1 ? 26 : 10,
                      c,
                      c.length > 1 ? ink : paper,
                      21,
                      'top',
                    );
                x += L;
                return s;
              })
              .join('');
          })
          .join('') +
        tag(380, 54, [12, 9, 6][k] + t(' segni', ' signs'), amber)
      );
    },
  },
  onehot: {
    art: () => {
      const E = [
          [2, 0],
          [1, 1],
          [0, 2],
          [1, 0],
        ],
        p = plane(330, 178);
      return (
        board([[0], [1], [0], [0]], {
          p: plane(136, 130),
          cell: 40,
          tone: (i, j, v) => (v ? 'sun' : 'dark'),
          height: (i, j, v) => (v ? 28 : 6),
          text: (i, j, v) => v,
          color: (i, j, v) => (v ? ink : dim),
          size: 21,
        }) +
        board(E, {
          p,
          cell: 40,
          tone: (i) => (i === 1 ? 'cyan' : 'dark'),
          height: (i) => (i === 1 ? 28 : 6),
          text: (i, j, v) => v,
          color: (i) => (i === 1 ? paper : dim),
          size: 21,
        }) +
        arrow([176, 128], [244, 164], amber, 3)
      );
    },
  },
  perplessita: {
    art: () =>
      columns(
        list(4, () => 0.25),
        { values: list(4, () => '¼'), gap: 60, w: 36, h: 64, y: 168 },
      ) + tag(352, 54, 'L = 2 → PPL = 4', amber),
  },
  'good-turing': {
    art: () => {
      const c =
          'il cane del vicino abbaia i cani del vicino abbaiano il cane del vicino dorme i cani del vicino dormono'.split(
            ' ',
          ),
        once = c.map((w) => c.filter((v) => v === w).length === 1);
      return (
        board(
          list(4, (i) => list(5, (j) => Number(once[i * 5 + j]))),
          {
            cell: 42,
            y: 138,
            tone: (i, j, v) => (v ? 'sun' : 'wood'),
            height: (i, j, v) => (v ? 30 : 8),
          },
        ) + tag(376, 54, 'n₁/N = 4/20', amber)
      );
    },
  },
  vettore: {
    art: () => {
      const p = plane(214, 138);
      return (
        slab(p, 200, 200, 'board', 40) +
        p.wire(
          [
            [-80, -80, 1],
            [80, -80, 1],
          ],
          dim,
          2,
        ) +
        p.wire(
          [
            [-80, -80, 1],
            [-80, 80, 1],
          ],
          dim,
          2,
        ) +
        p.wire(
          [
            [40, -80, 2],
            [40, 0, 2],
            [-80, 0, 2],
          ],
          paper,
          1.4,
          dashed,
        ) +
        arrow(p.at(-80, -80, 3), p.at(40, 0, 3), ice, 5) +
        p.mark(-20, -92, 1, '3', amber, 20, 'top') +
        p.mark(-92, -40, 1, '2', amber, 20, 'top') +
        tag(364, 60, 'x = (3, 2)', ice)
      );
    },
  },
};
const z3 = [2, 1, 0];
export const layers = {
  percettrone: {
    art: () => {
      const A = plane(126, 128),
        H = ['10001', '10001', '11111', '10001', '10001'].map((r) => [...r].map(Number)),
        B = plane(270, 176),
        C = plane(400, 216);
      return (
        board(H, {
          p: A,
          cell: 24,
          tone: (i, j, v) => (v ? 'cyan' : 'dark'),
          height: (i, j, v) => (v ? 10 : 4),
        }) +
        arrow([176, 128], [216, 148], copper, 3) +
        slab(B, 96, 96, 'board', 0) +
        series(4, (i) => {
          const x = (i % 2) * 42 - 21,
            y = Math.floor(i / 2) * 42 - 21,
            a = [0.4, 2.1, 3.6, 5.2][i];
          return (
            B.disc(x, y, 0, 16, 12, 'brass') +
            B.wire(
              [
                [x, y, 12],
                [x + 13 * Math.cos(a), y + 13 * Math.sin(a), 12],
              ],
              paper,
              3,
            )
          );
        }) +
        arrow([322, 190], [364, 206], copper, 3) +
        C.disc(0, 0, 0, 20, 8, 'wood') +
        ball(C.at(0, 0, 26), 17, '#7ac6cf')
      );
    },
  },
  xor: {
    art: () =>
      board(
        [
          [0, 1],
          [1, 0],
        ],
        {
          cell: 82,
          y: 146,
          tone: (i, j, v) => (v ? 'cyan' : 'wood'),
          height: (i, j, v) => (v ? 52 : 10),
          text: (i, j) => i + ', ' + j,
          size: 24,
        },
      ),
  },
  relu: {
    art: () => {
      const w = wall();
      return (
        w.s +
        w.segment([0.5, 0], [0.5, 1], dim, 1.4, dashed) +
        w.curve((u) => Math.max(0.01, 2 * (u - 0.5)), ice, 4.5) +
        ball(w.point(0.5, 0.01), 7) +
        w.mark(0.03, '−3') +
        w.mark(0.5, '0') +
        w.mark(0.97, '3') +
        tag(142, 60, 'max(0, z)', amber)
      );
    },
  },
  logit: {
    art: () => {
      const z = [2.4, 0.9, -0.6, -1.7],
        p = plane(240, 162);
      return (
        z
          .map((v, i) => {
            const x = (i - 1.5) * 64;
            return p.box(
              x - 17,
              -17,
              Math.min(0, v * 28),
              34,
              34,
              Math.abs(v * 28),
              v > 0 ? 'cyan' : 'plum',
            );
          })
          .join('') +
        p.wire(
          [
            [-128, 26, 0],
            [128, 26, 0],
          ],
          amber,
          2,
        ) +
        z
          .map((v, i) => {
            const [x, y] = p.at((i - 1.5) * 64, 0, Math.max(0, v * 28));
            return say(x, y - 24, num(v), paper, 18);
          })
          .join('')
      );
    },
  },
  softmax: {
    steps: [
      [
        'Tre punteggi, 2, 1 e 0. La loro somma non ha significato.',
        'Three scores, 2, 1 and 0. Their sum has no meaning.',
      ],
      ['Gli esponenziali sono tutti positivi.', 'The exponentials are all positive.'],
      [
        'Divisi per il totale diventano probabilità.',
        'Divided by the total they become probabilities.',
      ],
    ],
    art: (k) =>
      columns([z3, z3.map(Math.exp), softmax(z3)][k], {
        max: [2.6, 7.6, 0.72][k],
        gap: 80,
        w: 42,
        h: 110,
        y: 196,
        size: 19,
        tones: ['cyan', 'sun', 'cyan'][k],
      }) + tag(368, 56, ['zᵢ', 'exp(zᵢ)', 'exp(zᵢ) / ∑'][k], amber),
  },
  sgd: {
    art: () => {
      const p = plane(236, 146),
        A = [1, 1, 1, 0];
      return (
        slab(p, 286, 110, 'board', 0) +
        A.map((v, i) => {
          const x = (i - 1.5) * 66;
          return (
            p.box(x - 26, -26, 0, 52, 52, i === 0 ? 40 : 10, v ? 'cyan' : 'plum') +
            p.mark(x, 0, i === 0 ? 40 : 10, v ? t('sì', 'yes') : 'no', paper, 21, 'top')
          );
        }).join('') +
        tag(374, 58, t('Uno su quattro', 'One in four'), amber)
      );
    },
  },
  adam: {
    art: () => {
      const p = plane(240, 192),
        S = [
          [112, 4],
          [40, 40],
        ];
      return (
        slab(p, 250, 110, 'board', 0) +
        S.map((r, i) =>
          r
            .map((h, j) => {
              const x = (i - 0.5) * 118 + (j - 0.5) * 44;
              return p.box(x - 16, -16, 0, 32, 32, h, j ? 'sun' : 'cyan');
            })
            .join(''),
        ).join('') +
        p.mark(-59, 38, 1, 'SGD', amber, 19, 'top') +
        p.mark(59, 38, 1, 'Adam', amber, 19, 'top') +
        legend([
          ['#39666b', 'g₁'],
          ['#c69c53', 'g₂'],
        ])
      );
    },
  },
  embedding: {
    art: () => {
      const p = plane(232, 142),
        W = [
          ['gatto', -62, 58, 'sun'],
          ['cane', 52, -40, 'cyan'],
          ['cucciolo', 74, 40, 'cyan'],
        ];
      return (
        slab(p, 220, 200) +
        p.wire(
          [
            [52, -40, 4],
            [74, 40, 4],
          ],
          ice,
          3,
        ) +
        W.map(([, x, y, c]) => p.disc(x, y, 0, 12, 26, c)).join('') +
        W.map(([n, x, y]) => {
          const q = p.at(x, y, 26);
          return say(q[0], q[1] - 16, n, paper, 18);
        }).join('')
      );
    },
  },
  jacobiana: {
    art: () =>
      board(
        [
          [1, 2],
          [1, 1],
        ],
        {
          cell: 78,
          y: 150,
          height: (i, j, v) => 22 * v,
          tone: (i, j) => (i === j ? 'cyan' : 'teal'),
          text: (i, j, v) => v,
          size: 30,
        },
      ) + tag(366, 54, 'Jᵢⱼ = ∂yᵢ / ∂xⱼ', amber),
  },
};
const glyph = (r) => r.flatMap((x) => [...x].map((c) => (c === '1' ? 1 : -1)));
const Hs = glyph(['10001', '10001', '11111', '10001', '10001']),
  Ns = glyph(['10001', '11001', '10101', '10011', '10001']);
const wire = (i, j) => (i === j ? 0 : Hs[i] * Hs[j] + Ns[i] * Ns[j]);
const spoilt = Hs.map((v, i) => ([2, 5, 21].includes(i) ? -v : v));
export const recalled = (() => {
  const s = [...spoilt];
  for (let turn = 0; turn < 5; turn++)
    s.forEach((_, i) => {
      const f = s.reduce((a, v, j) => a + wire(i, j) * v, 0);
      if (f) s[i] = Math.sign(f);
    });
  return { state: s, target: Hs };
})();
const grid = (s, base) =>
  board(
    list(5, (i) => s.slice(5 * i, 5 * i + 5)),
    {
      cell: 36,
      y: 140,
      tone: (i, j, v) => (base[5 * i + j] !== v ? 'plum' : v > 0 ? 'cyan' : 'dark'),
      height: (i, j, v) => (v > 0 ? 18 : 5),
    },
  );
const gates = (p, xs, names) =>
  xs
    .map(
      (x, i) =>
        p.box(x - 5, -34, 0, 10, 8, 56, 'brass') +
        p.box(x - 5, 26, 0, 10, 8, 56, 'brass') +
        p.box(x - 5, -34, 56, 10, 68, 9, 'brass') +
        p.mark(x + 5, 0, 60, names[i], paper, 15, 'right'),
    )
    .join('');
export const memories = {
  hopfield: {
    steps: [
      [
        'La sigla di Helion-9 arriva con tre lampade sbagliate.',
        'The code of Helion-9 arrives with three lamps wrong.',
      ],
      [
        'Ogni lampada segue il segno della somma ricevuta dalle altre. La sigla è ricostruita.',
        'Each lamp follows the sign of the sum received from the others. The code is restored.',
      ],
    ],
    art: (k) => grid(k ? recalled.state : spoilt, Hs),
  },
  rnn: {
    art: () => {
      const p = plane(236, 136);
      return (
        slab(p, 300, 128) +
        [-102, -34, 34, 102]
          .map((x, i) => (i ? edge(p, [x - 68, -18], [x, -18], amber, 4) : ''))
          .join('') +
        [-102, -34, 34, 102].map((x) => edge(p, [x, 44], [x, -18], copper, 2)).join('') +
        [-102, -34, 34, 102]
          .map(
            (x, i) =>
              p.box(x - 18, -36, 0, 36, 36, 26, 'cyan') +
              p.mark(x, -18, 26, 'h' + '₁₂₃₄'[i], paper, 17, 'top'),
          )
          .join('') +
        [-102, -34, 34, 102]
          .map((x, i) => drum(p, x, 46, 'x' + '₁₂₃₄'[i], 'wood', 13, 9, 14))
          .join('')
      );
    },
  },
  stato: {
    art: () => {
      const h = [1];
      for (let i = 0; i < 5; i++) h.push(Math.tanh(0.8 * h[i]));
      return (
        columns(h, {
          values: h.map((v) => num(v, 2)),
          labels: h.map((_, i) => String(i)),
          gap: 48,
          w: 30,
          h: 104,
          y: 178,
          lsize: 17,
        }) + tag(364, 52, comma('h ← tanh(0,8 h)'), amber)
      );
    },
  },
  svanito: {
    steps: [
      [
        'Con un fattore di 0,6 il segnale si riduce a meno di un ventesimo in sei passaggi.',
        'With a factor of 0.6 the signal falls below a twentieth in six passages.',
      ],
      [
        'Con 1,6 diventa quasi diciassette volte tanto.',
        'With 1.6 it becomes almost seventeen times as large.',
      ],
    ],
    art: (k) => {
      const g = list(7, (i) => (k ? 1.6 : 0.6) ** i);
      return (
        columns(g, {
          values: g.map((v) => num(v, v < 1 ? 2 : 1)),
          labels: g.map((_, i) => String(i)),
          gap: 42,
          w: 26,
          h: 108,
          y: 182,
          lsize: 16,
          size: 14,
          tones: k ? 'plum' : 'cyan',
        }) +
        tag(
          k ? 112 : 366,
          56,
          k ? '1,6ⁿ'.replace(',', t(',', '.')) : '0,6ⁿ'.replace(',', t(',', '.')),
          amber,
        )
      );
    },
  },
  lstm: {
    art: () => {
      const p = plane(232, 164);
      return (
        slab(p, 300, 110, 'board', 0) +
        p.box(-146, -14, 0, 292, 28, 8, 'cyan') +
        p.mark(-120, 0, 8, 'c', paper, 20, 'top') +
        p.mark(130, 0, 8, 'c′', paper, 20, 'top') +
        gates(p, [-70, 0, 70], ['f', 'i', 'o']) +
        legend([
          ['#39666b', t('Memoria', 'Memory')],
          ['#805f29', t('Porte', 'Gates')],
        ])
      );
    },
  },
  gru: {
    art: () => {
      const p = plane(232, 164);
      return (
        slab(p, 270, 110, 'board', 0) +
        p.box(-131, -14, 0, 262, 28, 8, 'sun') +
        p.mark(-108, 0, 8, 'h', ink, 20, 'top') +
        p.mark(114, 0, 8, 'h′', ink, 20, 'top') +
        gates(p, [-46, 46], ['r', 'z']) +
        legend([
          ['#c69c53', t('Stato', 'State')],
          ['#805f29', t('Porte', 'Gates')],
        ])
      );
    },
  },
  encoder: {
    art: () => {
      const p = plane(230, 140),
        tri = (a, b, c, d, tone) =>
          p.flat(
            [
              [a, -c, 30],
              [b, -d, 30],
              [b, d, 30],
              [a, c, 30],
            ],
            tone[0],
            tone[2],
            1.4,
          ) +
          p.flat(
            [
              [a, c, 30],
              [b, d, 30],
              [b, d, 0],
              [a, c, 0],
            ],
            tone[1],
            tone[2],
            1.4,
          ) +
          p.flat(
            [
              [b, -d, 30],
              [b, d, 30],
              [b, d, 0],
              [b, -d, 0],
            ],
            tone[1],
            tone[2],
            1.4,
          );
      return (
        slab(p, 300, 140, 'board', 0) +
        tri(-136, -34, 58, 18, ['#39666b', '#152c2e', '#76c5cc']) +
        p.box(-14, -16, 0, 28, 32, 30, 'sun') +
        tri(34, 136, 18, 58, ['#39666b', '#152c2e', '#76c5cc']) +
        p.mark(-90, 0, 30, 'E', paper, 26, 'top') +
        p.mark(0, 0, 30, 'h', ink, 22, 'top') +
        p.mark(92, 0, 30, 'D', paper, 26, 'top')
      );
    },
  },
};
