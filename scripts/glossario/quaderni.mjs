// Disegni dei quaderni. Gli esempi sono quelli dei quaderni stessi, ricalcolati qui.
import { train } from '../../assets/atlante/modelli.js';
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
  list,
  num,
  say,
  dashed,
  arrow,
  ball,
  slab,
  columns,
  board,
  relief,
  wall,
  drum,
  tag,
} from './forme.mjs';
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
const bell = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
const cards = [4, 5, 6, 7, 8, 9, 10, 11];
const field = (p) => slab(p, 214, 214, 'board', 26.75);
const tides = [
  [2, 1],
  [1, 2],
  [-1, -2],
  [-2, -1],
];
const G = 32;
const axes = (p) =>
  p.wire(
    [
      [-98, 0, 1],
      [98, 0, 1],
    ],
    copper,
    1.6,
  ) +
  p.wire(
    [
      [0, -98, 1],
      [0, 98, 1],
    ],
    copper,
    1.6,
  );
export const borders = {
  margine: {
    art: () => {
      const p = plane(232, 148),
        X = (v) => (v - 7.5) * 34;
      return (
        slab(p, 300, 128, 'board', 34) +
        p.flat(
          [
            [X(6), -62, 1],
            [X(9), -62, 1],
            [X(9), 62, 1],
            [X(6), 62, 1],
          ],
          '#26474a',
          ice,
          1,
        ) +
        p.wire(
          [
            [X(7.5), -62, 2],
            [X(7.5), 62, 2],
          ],
          paper,
          3,
        ) +
        [4, 5, 6, 9, 10, 11]
          .map((v, i) => {
            const y = [30, -34, 14, -10, 34, -28][i],
              on = v === 6 || v === 9;
            return (
              p.box(X(v) - 11, y - 11, 0, 22, 22, on ? 38 : 16, i < 3 ? 'cyan' : 'sun') +
              p.mark(X(v), y, on ? 38 : 16, String(v), i < 3 ? paper : ink, 15, 'top')
            );
          })
          .join('') +
        tag(388, 52, comma('d = 1,5'), amber)
      );
    },
  },
  svm: {
    art: () => {
      const p = plane(236, 146),
        W = [
          [-70, -40],
          [-44, -78],
          [-76, 12],
          [-30, -30],
        ],
        B = [
          [60, 44],
          [30, 78],
          [76, -6],
          [30, 30],
        ];
      const D = [...W.map((q) => [q, 'cyan']), ...B.map((q) => [q, 'sun'])].sort(
        (a, b) => a[0][0] + a[0][1] - b[0][0] - b[0][1],
      );
      return (
        field(p) +
        p.flat(
          [
            [40, -100, 1],
            [100, -40, 1],
            [-40, 100, 1],
            [-100, 40, 1],
          ],
          '#26474a',
          ice,
          1,
        ) +
        p.wire(
          [
            [70, -70, 2],
            [-70, 70, 2],
          ],
          paper,
          3,
        ) +
        D.map(([[x, y], c]) => p.disc(x, y, 0, 11, Math.abs(x + y) === 60 ? 32 : 12, c)).join('')
      );
    },
  },
  boosting: {
    steps: [
      [
        'Le otto schede pesano 1/8. La prima domanda sbaglia soltanto quella da 8 tacche.',
        'The eight cards weigh 1/8. The first question fails only on the one with 8 notches.',
      ],
      [
        'Quella scheda riceve metà del peso, le altre sette si dividono il resto.',
        'That card receives half the weight, the other seven share the rest.',
      ],
    ],
    art: (k) =>
      columns(
        cards.map((v) => (k ? (v === 8 ? 1 / 2 : 1 / 14) : 1 / 8)),
        {
          max: 0.5,
          values: cards.map((v) => (k ? (v === 8 ? '1/2' : '1/14') : '1/8')),
          labels: cards.map(String),
          gap: 36,
          w: 24,
          h: 104,
          size: 14,
          lsize: 16,
          tones: cards.map((v) => (v === 8 ? 'sun' : 'cyan')),
        },
      ),
  },
  foresta: {
    art: () => {
      const p = plane(226, 122),
        S = [5, 6, 8],
        v = S.map((b) => 7 >= b);
      return (
        slab(p, 270, 130) +
        S.map((b, i) => {
          const x = (i - 1) * 86;
          return (
            p.box(x - 12, -46, 0, 24, 24, 22, 'brass') +
            edge(p, [x, -34], [x - 18, 10]) +
            edge(p, [x, -34], [x + 18, 10]) +
            p.disc(x - 18, 14, 0, 11, v[i] ? 8 : 24, 'cyan') +
            p.disc(x + 18, 14, 0, 11, v[i] ? 24 : 8, 'sun') +
            p.mark(x, 50, 1, '≥ ' + b, amber, 17, 'top')
          );
        }).join('') +
        tag(366, 52, '7 → 2/3', amber)
      );
    },
  },
};
const mix = (x) => [0.5 * bell(x, 2, 2), 0.5 * bell(x, 8, 2)];
/** I dati di EM sono le sei temperature del capitolo sulle strutture. */
const E6 = [1, 2, 3, 6, 9, 10];
// Dodici giri di EM sulle sei temperature, a partire dagli stessi centri di K-means.
export const rounds = () => {
  let s = { q: 0.5, m: [1, 4], v: [4, 4] };
  const out = [s];
  for (let k = 0; k < 12; k++) {
    const r = E6.map((x) => {
      const a = (1 - s.q) * bell(x, s.m[0], Math.sqrt(s.v[0])),
        b = s.q * bell(x, s.m[1], Math.sqrt(s.v[1]));
      return b / (a + b);
    });
    const n1 = r.reduce((a, b) => a + b),
      n0 = 6 - n1;
    const m = [
      E6.reduce((a, x, i) => a + (1 - r[i]) * x, 0) / n0,
      E6.reduce((a, x, i) => a + r[i] * x, 0) / n1,
    ];
    s = {
      q: n1 / 6,
      m,
      v: [
        E6.reduce((a, x, i) => a + (1 - r[i]) * (x - m[0]) ** 2, 0) / n0,
        E6.reduce((a, x, i) => a + r[i] * (x - m[1]) ** 2, 0) / n1,
      ],
      r,
    };
    out.push(s);
  }
  return out;
};
export const shadows = {
  pca: {
    art: () => {
      const p = plane(236, 146),
        foot = ([x, y]) => [((x + y) / 2) * G, ((x + y) / 2) * G];
      return (
        field(p) +
        axes(p) +
        p.wire(
          [
            [-94, -94, 2],
            [94, 94, 2],
          ],
          ice,
          4,
        ) +
        tides
          .map(([x, y]) =>
            p.wire(
              [
                [x * G, y * G, 5],
                [...foot([x, y]), 5],
              ],
              rust,
              2.2,
              dashed,
            ),
          )
          .join('') +
        tides.map((q) => ball(p.at(...foot(q), 6), 5, ice)).join('') +
        tides.map(([x, y]) => p.disc(x * G, y * G, 0, 9, 22, 'sun')).join('') +
        tag(382, 262, comma('4,5 + 0,5'), amber)
      );
    },
  },
  oja: {
    steps: [
      [
        'Il peso parte lungo la sola prima lettura.',
        'The weight starts along the first reading alone.',
      ],
      [
        'Dopo quattro maree si è già volto verso la diagonale.',
        'After four tides it has already turned towards the diagonal.',
      ],
      [
        'Dopo sedici è vicino all’asse delle maree, con lunghezza prossima a uno.',
        'After sixteen it is near the axis of the tides, with length close to one.',
      ],
    ],
    art: (k) => {
      const w = train([1, 0], 0.1, true, 16)[[0, 4, 16][k]],
        v = Array.isArray(w) ? w : w.w,
        p = plane(236, 146);
      return (
        field(p) +
        axes(p) +
        p.wire(
          [
            [-94, -94, 1],
            [94, 94, 1],
          ],
          dim,
          1.6,
          dashed,
        ) +
        tides.map(([x, y]) => p.disc(x * G, y * G, 0, 7, 10, 'wood')).join('') +
        arrow(p.at(0, 0, 5), p.at(v[0] * 78, v[1] * 78, 5), ice, 5) +
        tag(384, 52, 'w = (' + num(v[0], 2) + '; ' + num(v[1], 2) + ')', ice)
      );
    },
  },
  miscela: {
    art: () => {
      const W = wall(),
        Y = (v) => v / 0.115,
        X = (u) => -4 + 18 * u,
        U = (x) => (x + 4) / 18,
        r = mix(7);
      return (
        W.s +
        W.curve((u) => Y(mix(X(u))[0]), ice, 3.5) +
        W.curve((u) => Y(mix(X(u))[1]), amber, 3.5) +
        W.segment([U(7), 0], [U(7), Y(r[1])], paper, 1.5, dashed) +
        ball(W.point(U(7), Y(r[0])), 6, ice) +
        ball(W.point(U(7), Y(r[1])), 6) +
        W.mark(U(2), '2') +
        W.mark(U(8), '8') +
        W.mark(U(7) - 0.03, '7', paper) +
        tag(376, 48, 'r(7) = ' + num(r[1] / (r[0] + r[1])), amber)
      );
    },
  },
  em: {
    steps: [
      ['Due campane qualunque sulle sei temperature.', 'Any two bells on the six temperatures.'],
      [
        'Ogni scheda si divide fra le due. Ogni campana prende la media e lo scarto della parte che le tocca.',
        'Each card is split between the two. Each bell takes the mean and spread of its share.',
      ],
      [
        'Dopo dodici giri le campane si trovano sui due gruppi.',
        'After twelve rounds the bells stand on the two groups.',
      ],
    ],
    art: (k) => {
      const s = rounds()[[0, 1, 12][k]],
        W = wall(),
        X = (u) => -2 + 16 * u,
        U = (x) => (x + 2) / 16,
        f = (i, x) => (i ? s.q : 1 - s.q) * bell(x, s.m[i], Math.sqrt(s.v[i]));
      const max = 0.27;
      return (
        W.s +
        W.curve((u) => f(0, X(u)) / max, ice, 3.5) +
        W.curve((u) => f(1, X(u)) / max, amber, 3.5) +
        E6.map((x) => ball(W.point(U(x), 0.05), 6, paper) + W.mark(U(x), String(x))).join('') +
        tag(360, 48, s.m.map((v) => num(v, 2)).join(' · '), amber)
      );
    },
  },
};
export const sight = {
  recettivo: {
    art: () => {
      const p = plane(236, 142);
      return (
        slab(p, 220, 220) +
        p.disc(0, 0, 0, 94, 6, 'dark') +
        p.box(-70, -48, 6, 140, 28, 10, 'plum') +
        p.box(-78, -16, 6, 156, 32, 30, 'cyan') +
        p.box(-70, 20, 6, 140, 28, 10, 'plum') +
        p.mark(0, 0, 36, '+', paper, 28, 'top') +
        p.mark(-46, -34, 16, '−', paper, 24, 'top') +
        p.mark(46, 34, 16, '−', paper, 24, 'top')
      );
    },
  },
  convoluzione: {
    steps: list(5, (j) => [
      `Coppia ${j + 1}. La differenza fra le due letture vale ${j === 3 ? 'uno, perché vi cade il bordo' : 'zero'}.`,
      `Pair ${j + 1}. The difference between the two readings is ${j === 3 ? 'one, because the edge falls there' : 'zero'}.`,
    ]),
    art: (k) => {
      const x = [0, 0, 0, 0, 1, 1],
        u = list(5, (j) => x[j + 1] - x[j]),
        p = plane(250, 100),
        q = plane(214, 192),
        c = 42;
      return (
        board([x], {
          p,
          cell: c,
          tone: (i, j, v) => (v ? 'sun' : 'wood'),
          height: () => 10,
          text: (i, j, v) => v,
          color: (i, j, v) => (v ? ink : paper),
          size: 20,
        }) +
        p.wire(
          [
            [(k - 3) * c, -21, 20],
            [(k - 1) * c, -21, 20],
            [(k - 1) * c, 21, 20],
            [(k - 3) * c, 21, 20],
            [(k - 3) * c, -21, 20],
          ],
          ice,
          4,
        ) +
        board([u.map((v, j) => (j <= k ? v : ''))], {
          p: q,
          cell: c,
          tone: (i, j, v) => (j > k ? 'dark' : v ? 'cyan' : 'wood'),
          height: (i, j, v) => (v ? 40 : 6),
          text: (i, j, v) => v,
          size: 20,
        }) +
        tag(384, 48, '−1 · +1', ice)
      );
    },
  },
  autoencoder: {
    art: () => {
      const p = plane(228, 142),
        L = [5, 3, 1, 3, 5],
        X = (l) => (l - 2) * 60,
        Y = (l, i) => (i - (L[l] - 1) / 2) * 34;
      return (
        slab(p, 290, 190) +
        L.slice(1)
          .map((n, l) =>
            list(L[l], (i) =>
              list(n, (j) =>
                edge(p, [X(l), Y(l, i)], [X(l + 1), Y(l + 1, j)], '#8a6a34', 1.2),
              ).join(''),
            ).join(''),
          )
          .join('') +
        L.map((n, l) =>
          list(n, (i) =>
            p.disc(
              X(l),
              Y(l, i),
              0,
              l === 2 ? 17 : 12,
              l === 2 ? 34 : 12,
              ['cyan', 'wood', 'sun', 'wood', 'cyan'][l],
            ),
          ).join(''),
        ).join('') +
        ((q) => say(q[0], q[1] - 24, 'z', paper, 22))(p.at(0, 0, 34))
      );
    },
  },
};
const alpha = [1, 0.8, 0.4, 0.05];
const rnd = (() => {
  let s = 7;
  const u = () => (s = (s * 48271) % 2147483647) / 2147483647;
  return list(48, () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()));
})();
const ringed = list(48, (i) => {
  const a = (i / 48) * 2 * Math.PI;
  return [2.3 * Math.cos(a), 2.3 * Math.sin(a)];
});
export const synthesis = {
  gan: {
    art: () => {
      const A = plane(112, 118),
        B = plane(356, 184);
      return (
        slab(A, 110, 110, 'board', 0) +
        A.box(-34, -34, 0, 68, 68, 50, 'plum') +
        A.mark(0, 0, 50, 'G', paper, 28, 'top') +
        slab(B, 110, 110, 'board', 0) +
        B.box(-34, -34, 0, 68, 68, 50, 'cyan') +
        B.mark(0, 0, 50, 'D', paper, 28, 'top') +
        arrow([176, 100], [306, 138], rust, 4) +
        arrow([284, 206], [150, 170], amber, 4) +
        say(268, 104, t('schede', 'cards'), rust, 17) +
        say(196, 218, t('giudizio', 'verdict'), amber, 17)
      );
    },
  },
  vae: {
    art: () => {
      const r = relief((u) => Math.exp(-((6 * u - 3) ** 2) / 1.2), { y: 188, h: 96 });
      return (
        r.s +
        r.p.mark(r.X(0.5), 42, 1, 'μ', amber, 21, 'top') +
        ball(r.at(0.62, 0, 8), 8) +
        arrow([284, 62], [r.at(0.62, 0, 8)[0] + 4, r.at(0.62, 0, 8)[1] - 14], amber, 3) +
        tag(352, 48, 'z = μ + σ ε', amber)
      );
    },
  },
  diffusione: {
    steps: [
      [
        'Quarantotto punti su una circonferenza, senza nebbia.',
        'Forty-eight points on a circle, with no fog.',
      ],
      ['Un poco di rumore. ᾱ = 0,8.', 'A little noise. ᾱ = 0.8.'],
      ['La forma si perde. ᾱ = 0,4.', 'The shape is being lost. ᾱ = 0.4.'],
      [
        'Resta quasi soltanto rumore. ᾱ = 0,05. La rete impara il cammino opposto.',
        'Almost only noise is left. ᾱ = 0.05. The network learns the opposite path.',
      ],
    ],
    art: (k) => {
      const p = plane(236, 146),
        a = alpha[k];
      const pts = ringed
        .map(([x, y], i) =>
          [
            Math.sqrt(a) * x + Math.sqrt(1 - a) * rnd[i],
            Math.sqrt(a) * y + Math.sqrt(1 - a) * rnd[(i * 7 + 5) % 48],
          ].map((v) => Math.max(-98, Math.min(98, v * 34))),
        )
        .sort((u, v) => u[0] + u[1] - v[0] - v[1]);
      return (
        field(p) +
        pts.map(([x, y]) => p.disc(x, y, 0, 5, 9, 'cyan')).join('') +
        tag(386, 48, 'ᾱ = ' + num(a), amber)
      );
    },
  },
};
export const actions = {
  rinforzo: {
    art: () => {
      const A = plane(120, 186),
        B = plane(346, 116);
      return (
        slab(A, 110, 110, 'board', 0) +
        A.box(-30, -30, 0, 60, 60, 44, 'cyan') +
        A.mark(0, 0, 44, 'π', paper, 28, 'top') +
        slab(B, 130, 130) +
        B.disc(-22, -22, 0, 18, 34, 'wood') +
        B.disc(24, 20, 0, 18, 18, 'brass') +
        `<path d="M124 124C140 60 210 40 272 80" fill="none" stroke="${ice}" stroke-width="4"/>` +
        arrow([256, 71], [276, 83], ice, 4) +
        `<path d="M338 196C320 252 250 262 188 222" fill="none" stroke="${amber}" stroke-width="4"/>` +
        arrow([204, 232], [184, 219], amber, 4) +
        say(176, 50, t('azione', 'action'), ice, 18) +
        say(330, 262, t('premio', 'reward'), amber, 18)
      );
    },
  },
  qlearning: {
    art: () => {
      const p = plane(230, 132),
        N = [
          [-96, 0],
          [0, 50],
          [96, 50],
          [96, -56],
        ],
        n = ['s', 's′', '3', '2'];
      return (
        slab(p, 280, 180) +
        edge(p, N[0], N[3], copper, 3) +
        edge(p, N[0], N[1], ice, 4) +
        edge(p, N[1], N[2], ice, 4) +
        [0, 3, 1, 2]
          .map((i) =>
            drum(
              p,
              ...N[i],
              n[i],
              ['brass', 'wood', 'cyan', 'sun'][i],
              22,
              [16, 24, 16, 36][i],
              22,
            ),
          )
          .join('') +
        say(...((q) => [q[0] - 14, q[1] + 28])(p.at(-48, 25, 0)), '1', ice, 20) +
        tag(376, 262, '1 + 3γ > 2', ice)
      );
    },
  },
  ritorno: {
    art: () => {
      const g = list(6, (k) => 0.8 ** k);
      return (
        columns(g, {
          values: g.map((v) => num(v, 2)),
          labels: g.map((_, k) => 'γ' + '⁰¹²³⁴⁵'[k]),
          gap: 46,
          w: 30,
          h: 90,
          lsize: 18,
        }) + tag(376, 50, comma('γ = 0,8'), amber)
      );
    },
  },
  policy: {
    art: () => {
      const p = plane(226, 142),
        q = 0.7;
      return (
        slab(p, 260, 170) +
        edge(p, [-88, 0], [76, -48], ice, 6) +
        edge(p, [-88, 0], [76, 48], copper, 2.5) +
        p.disc(-88, 0, 0, 32, 16, 'brass') +
        p.wire(
          [
            [-88, 0, 16],
            [-68, -14, 16],
          ],
          paper,
          4,
        ) +
        p.box(54, -72, 0, 44, 44, 70 * q, 'cyan') +
        p.mark(76, -50, 70 * q, 'A', paper, 22, 'top') +
        p.box(54, 28, 0, 44, 44, 70 * (1 - q), 'wood') +
        p.mark(76, 50, 70 * (1 - q), 'B', paper, 22, 'top') +
        tag(114, 262, 'P(A) = σ(θ)', amber)
      );
    },
  },
  critico: {
    steps: [
      [
        'Prima dell’addestramento la consegna sorprende. L’errore cade sul premio.',
        'Before training the delivery is a surprise. The error falls on the reward.',
      ],
      [
        'Quando il segnale lo annuncia, l’errore passa al segnale.',
        'When the signal announces it, the error moves to the signal.',
      ],
      [
        'Se il premio manca, nel momento atteso l’errore è negativo.',
        'If the reward fails to come, the error is negative at the expected moment.',
      ],
    ],
    art: (k) => {
      const d = [
          [0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, -1],
        ][k],
        p = plane(236, 156);
      return (
        slab(p, 300, 84, 'board', 0) +
        d
          .map((v, i) => {
            const x = (i - 2) * 56;
            return v < 0
              ? p.box(x - 16, -16, 0, 32, 32, 14, 'plum') +
                  arrow(p.at(x, 0, 78), p.at(x, 0, 26), rust, 5)
              : v
                ? p.box(x - 16, -16, 0, 32, 32, 62, i ? 'sun' : 'cyan')
                : p.disc(x, 0, 0, 7, 6, 'wood');
          })
          .join('') +
        p.mark(-112, 32, 1, t('Luce', 'Light'), amber, 16, 'top') +
        p.mark(108, 32, 1, t('Pacchi', 'Parcels'), amber, 16, 'top') +
        tag(388, 52, 'δ = ' + (k === 2 ? '−1' : '+1'), k === 2 ? rust : amber)
      );
    },
  },
  esplorazione: {
    art: () =>
      columns([0.71, 0.9, 0.75], {
        max: 0.9,
        values: ['71%', '90%', '75%'],
        labels: [t('Mai', 'Never'), '1/10', '1/2'],
        gap: 86,
        w: 44,
        h: 104,
        size: 19,
        lsize: 18,
        tones: ['wood', 'cyan', 'wood'],
      }),
  },
};
const tape = (s) => [...s].map(Number),
  Fa = tape('1101001110'),
  Mo = tape('0111010101'),
  coin = tape('0010110010');
const child = Fa.map((v, i) => (coin[i] ? Mo[i] : v));
const count = (r) => r.reduce((a, b) => a + b);
export const selection = {
  merito: {
    art: () => {
      const P = ['1111011101', '1101101011', '1011010110', '0100101100'].map(tape);
      return (
        board(P, {
          cell: 27,
          y: 140,
          x: 218,
          tone: (i, j, v) => (i > 1 ? (v ? 'wood' : 'dark') : v ? 'cyan' : 'dark'),
          height: (i, j, v) => (v ? 18 : 4),
        }) +
        tag(384, 52, 'F = ' + P.map(count).slice(0, 2).join(', '), ice) +
        say(96, 262, 'F = ' + P.map(count).slice(2).join(', '), amber, 18)
      );
    },
  },
  incrocio: {
    steps: [
      [
        'Due nastri conservati. Dove differiscono la moneta può scegliere.',
        'Two tapes that were kept. Where they differ the coin can choose.',
      ],
      [
        'A ogni posizione il figlio copia dal primo o dal secondo.',
        'At each position the child copies from the first or the second.',
      ],
    ],
    art: (k) =>
      board(k ? [Fa, Mo, child] : [Fa, Mo], {
        cell: 32,
        y: 138,
        x: 232,
        tone: (i, j) => (i === 0 ? 'cyan' : i === 1 ? 'sun' : coin[j] ? 'sun' : 'cyan'),
        height: (i, j) => (i === 2 ? 16 : k && (i === 1) !== Boolean(coin[j]) ? 3 : 16),
        text: (i, j, v) => v,
        color: (i, j) => (i === 1 || (i === 2 && coin[j]) ? ink : paper),
        size: 19,
      }),
  },
  mutazione: {
    art: () => {
      const a = '1101101011',
        M = a.split('').map((c, i) => (i === 6 ? 1 - c : Number(c)));
      return (
        board([tape(a), M], {
          cell: 33,
          y: 136,
          x: 232,
          tone: (i, j, v) => (i && j === 6 ? 'plum' : v ? 'cyan' : 'dark'),
          height: (i, j, v) => (i && j === 6 ? 34 : v ? 16 : 6),
          text: (i, j, v) => v,
          size: 20,
        }) + tag(108, 262, 'm = 1/G', amber)
      );
    },
  },
};
