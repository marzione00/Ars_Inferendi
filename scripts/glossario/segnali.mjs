// Disegni dei capitoli 3, 4 e 5.
import { binaryEntropy } from '../../assets/common/informazione.js';
import {
  plane,
  line,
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
  relief,
  wall,
  drum,
  tower,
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
/** Un albero binario di codice: i nodi con la parola che li raggiunge. */
const codeTree = (words, sizes) => {
  const p = plane(236, 142),
    at = (w) => [
      -96 + 62 * w.length,
      [...w].reduce((y, b, i) => y + (b === '1' ? 1 : -1) * (52 / 1.75 ** i), 0),
    ];
  const inner = [...new Set(words.flatMap((w) => list(w.length, (i) => w.slice(0, i))))];
  const all = [...inner, ...words].sort((a, b) => at(a)[0] + at(a)[1] - at(b)[0] - at(b)[1]);
  return (
    slab(p, 260, 190) +
    all
      .filter(Boolean)
      .map((w) => edge(p, at(w.slice(0, -1)), at(w), words.includes(w) ? amber : copper))
      .join('') +
    all
      .map((w) => {
        const i = words.indexOf(w);
        if (i < 0) return p.disc(...at(w), 0, 8, 8, 'brass');
        const [x, y] = at(w),
          h = sizes[i];
        return (
          p.box(x - 17, y - 17, 0, 34, 34, h, 'cyan') +
          p.mark(x, y, h, w, paper, w.length > 2 ? 14 : 17, 'top')
        );
      })
      .join('')
  );
};
// 000 con i taccuini che partono da una tacca per esito: 1/2, 2/3, 3/4.
const cuts = [1 / 2, 2 / 3, 3 / 4];
const cube = (v) => [
  (v & 4 ? 1 : 0) * 100 - 50,
  (v & 2 ? 1 : 0) * 100 - 50,
  (v & 1 ? 1 : 0) * 66 + 6,
];

export const compression = {
  prefisso: {
    art: () => codeTree(['0', '10', '11'], [52, 26, 10]) + tag(384, 52, '0 · 10 · 11', ice),
  },
  huffman: {
    art: () =>
      codeTree(['0', '10', '110', '111'], [52, 26, 13, 13]) +
      tag(384, 46, comma('1,75') + t(' bit', ' bits'), ice),
  },
  'entropia-condizionata': {
    art: () =>
      columns([binaryEntropy(8638 / 20000), 0.762], {
        max: 1,
        gap: 108,
        w: 50,
        h: 110,
        y: 196,
        size: 18,
        tones: ['wood', 'cyan'],
        labels: [t('Sola', 'Alone'), t('Dopo un’altra', 'After another')],
      }) + tag(374, 50, 'H(X ∣ Y) ≤ H(X)', amber),
  },
  aritmetica: {
    steps: [
      [
        'Con la regola di Laplace il primo zero ha probabilità 1/2 e conserva la metà sinistra del segmento.',
        'By Laplace’s rule the first zero has probability 1/2 and keeps the left half of the segment.',
      ],
      [
        'Il secondo zero ha probabilità 2/3. Rimane un terzo del segmento.',
        'The second zero has probability 2/3. A third of the segment is left.',
      ],
      [
        'Il terzo ha probabilità 3/4. Rimane un quarto, che costa due bit.',
        'The third has probability 3/4. A quarter is left, which costs two bits.',
      ],
    ],
    art: (k) => {
      const p = plane(222, 146);
      let left = 1;
      return (
        slab(p, 300, 164, 'board', 0) +
        series(k + 1, (i) => {
          const keep = left * cuts[i],
            s = rod(
              [
                [keep, i === k ? 'cyan' : 'teal', '0'],
                [left - keep, 'wood', '1'],
              ],
              { p, at: -50 + 50 * i, total: 1, length: 280, h: 18, l: 32 },
            );
          left = keep;
          return s;
        }) +
        tag(
          384,
          48,
          `${['1/2', '1/3', '1/4'][k]} · ${num(-lg(left), 3)}` + (k ? t(' bit', ' bits') : ' bit'),
          ice,
        )
      );
    },
  },
  mdl: {
    art: () => {
      const p = plane(236, 198);
      return (
        slab(p, 250, 100, 'board', 0) +
        tower(
          [
            [10, 'sun'],
            [120, 'wood', '12'],
          ],
          { p, at: -62, w: 58, bare: true, size: 18 },
        ) +
        tower(
          [
            [10, 'sun'],
            [80, 'cyan', '8'],
          ],
          { p, at: 62, w: 58, bare: true, size: 18 },
        ) +
        p.mark(-62, 42, 1, t('Trascrivi', 'Copy out'), amber, 15, 'top') +
        p.mark(62, 42, 1, t('Eccezioni', 'Exceptions'), amber, 15, 'top') +
        tag(392, 60, '13 → 9 bit', ice)
      ).replace('9 bit<', t('9 bit<', '9 bits<'));
    },
  },
  markov: {
    art: () => {
      const p = plane(240, 150),
        A = p.at(-70, 0, 14),
        B = p.at(70, 0, 14);
      return (
        slab(p, 230, 110) +
        drum(p, -70, 0, '0', 'wood', 26, 14, 24) +
        drum(p, 70, 0, '1', 'cyan', 26, 14, 24) +
        `<path d="M${A[0] + 26} ${A[1] - 14}Q250 60 ${B[0] - 4} ${B[1] - 24}" fill="none" stroke="${ice}" stroke-width="3"/>` +
        arrow([B[0] - 14, B[1] - 48], [B[0] - 3, B[1] - 24], ice, 3) +
        `<path d="M${B[0] - 30} ${B[1] + 10}Q196 236 ${A[0] + 2} ${A[1] + 26}" fill="none" stroke="${amber}" stroke-width="3"/>` +
        arrow([A[0] + 12, A[1] + 48], [A[0] + 2, A[1] + 25], amber, 3) +
        say(280, 72, '7/8', ice, 19) +
        say(182, 250, '6/7', amber, 19) +
        say(A[0] - 48, A[1] - 6, '1/8', dim, 17) +
        say(B[0] + 50, B[1] + 6, '1/7', dim, 17)
      );
    },
  },
};
export const transmission = {
  canale: {
    art: () => {
      const p = plane(236, 140),
        N = [
          [-88, -44],
          [-88, 44],
          [88, -44],
          [88, 44],
        ];
      return (
        slab(p, 240, 150) +
        edge(p, N[0], N[3], rust, 2, dashed) +
        edge(p, N[1], N[2], rust, 2, dashed) +
        edge(p, N[0], N[2], ice, 4) +
        edge(p, N[1], N[3], ice, 4) +
        N.map((q, i) => drum(p, ...q, String(i % 2), i % 2 ? 'cyan' : 'wood', 20, 14, 20)).join(
          '',
        ) +
        legend([
          [ice, '1 − p'],
          [rust, 'p'],
        ])
      );
    },
  },
  ripetizione: {
    steps: [
      ['Lo stesso segnale parte tre volte.', 'The same signal leaves three times.'],
      ['Una copia si inverte lungo la linea.', 'One copy flips along the line.'],
      [
        'Il voto accetta la cifra che compare almeno due volte.',
        'The vote accepts the digit that appears at least twice.',
      ],
    ],
    art: (k) => {
      const p = plane(k === 2 ? 190 : 236, 134);
      const got = [1, k ? 0 : 1, 1];
      return (
        board([[1], [got[1]], [1]], {
          p,
          cell: 66,
          tone: (i, j, v) => (v ? 'cyan' : 'plum'),
          height: () => 30,
          text: (i) => got[i],
          size: 24,
        }) +
        (k === 2
          ? arrow([258, 150], [318, 184], amber, 3) +
            drum(plane(362, 210), 0, 0, '1', 'cyan', 30, 40, 26)
          : '')
      );
    },
  },
  'distanza-hamming': {
    art: () => {
      const p = plane(240, 160);
      const E = list(8, (v) => [4, 2, 1].filter((b) => !(v & b)).map((b) => [v, v | b])).flat();
      const path = ['0,4', '4,6', '6,7'];
      const order = list(8, (v) => v).sort(
        (a, b) =>
          cube(a)[0] + cube(a)[1] + cube(a)[2] * 0.01 - cube(b)[0] - cube(b)[1] - cube(b)[2] * 0.01,
      );
      return (
        slab(p, 150, 150) +
        E.map(([a, b]) =>
          p.wire(
            [cube(a), cube(b)],
            path.includes(a + ',' + b) ? amber : copper,
            path.includes(a + ',' + b) ? 4.5 : 1.8,
          ),
        ).join('') +
        order
          .map((v) =>
            ball(
              p.at(...cube(v)),
              v === 0 || v === 7 ? 13 : 7,
              v === 0 || v === 7 ? '#39666b' : '#56401e',
              v === 0 || v === 7 ? ice : amber,
            ),
          )
          .join('') +
        say(p.at(...cube(0))[0] - 36, p.at(...cube(0))[1] + 2, '000', paper, 17) +
        say(p.at(...cube(7))[0] + 34, p.at(...cube(7))[1] + 6, '111', paper, 17) +
        tag(96, 48, 'd = 3', amber)
      );
    },
  },
  controllo: {
    steps: [
      [
        'Undici cifre, delle quali quattro di controllo nelle posizioni 1, 2, 4 e 8.',
        'Eleven digits, four of them checks in positions 1, 2, 4 and 8.',
      ],
      ['Nel viaggio si altera la quinta.', 'On the way the fifth is altered.'],
      [
        'Falliscono i controlli 1 e 4. La loro somma indica la posizione da correggere.',
        'Checks 1 and 4 fail. Their sum shows the position to correct.',
      ],
    ],
    art: (k) => {
      const sent = [...'10001011001'].map(Number),
        got = sent.map((v, i) => (k && i === 4 ? 1 - v : v));
      const p = plane(232, 142);
      const fails = [1, 2, 4, 8].filter((b) =>
        got.reduce((a, v, i) => a ^ ((i + 1) & b ? v : 0), 0),
      );
      return (
        board([got], {
          p,
          cell: 33,
          tone: (i, j) =>
            k && j === 4
              ? 'plum'
              : fails.includes(j + 1) && k === 2
                ? 'sun'
                : [1, 2, 4, 8].includes(j + 1)
                  ? 'brass'
                  : 'cyan',
          height: (i, j) => (k === 2 && fails.includes(j + 1) ? 30 : k && j === 4 ? 20 : 8),
          text: (i, j, v) => v,
          color: (i, j) => (fails.includes(j + 1) && k === 2 ? ink : paper),
          size: 20,
        }) +
        series(11, (j) => p.mark((j - 5) * 33, 40, -6, String(j + 1), amber, 14, 'top')) +
        (k === 2
          ? tag(376, 60, fails.join(' + ') + ' = ' + fails.reduce((a, b) => a + b), amber)
          : '')
      );
    },
  },
  interlacciamento: {
    steps: [
      [
        'Le tre copie partono di seguito. Una scarica distrugge tutte quelle di B.',
        'The three copies leave in a row. One discharge destroys all those of B.',
      ],
      [
        'Con le copie distanziate la stessa scarica toglie una copia a ciascun segnale.',
        'With the copies spread out the same discharge takes one copy from each signal.',
      ],
    ],
    art: (k) => {
      const s = [...(k ? 'ABCABCABC' : 'AAABBBCCC')];
      const p = plane(236, 134),
        tone = { A: 'cyan', B: 'sun', C: 'pale' };
      const hit = p.at(0, 0, 60);
      return (
        board([s], {
          p,
          cell: 38,
          tone: (i, j, v) => (j > 2 && j < 6 ? 'plum' : tone[v]),
          height: (i, j) => (j > 2 && j < 6 ? 6 : 20),
          text: (i, j, v) => v,
          color: (i, j, v) => (j > 2 && j < 6 ? rust : v === 'A' ? paper : ink),
          size: 21,
        }) +
        line(
          [
            [hit[0] + 16, hit[1] - 62],
            [hit[0] - 8, hit[1] - 22],
            [hit[0] + 12, hit[1] - 26],
            [hit[0] - 4, hit[1] + 18],
          ],
          rust,
          4,
        )
      );
    },
  },
  capacita: {
    art: () => {
      const r = relief((u) => 1 - binaryEntropy(u), { h: 104, y: 196 });
      return (
        r.s +
        ball(r.at(0.1, 0, 8), 8) +
        tag(346, 48, 'C(10%) = ' + num(1 - binaryEntropy(0.1)), amber) +
        r.p.mark(r.X(0.02), 44, 1, '0', amber, 16, 'top') +
        r.p.mark(r.X(0.5), 44, 1, '½', amber, 16, 'top') +
        r.p.mark(r.X(0.97), 44, 1, '1', amber, 16, 'top')
      );
    },
  },
  rumore: {
    art: () =>
      columns(
        [1, 3, 7, 15, 31].map((v) => lg(1 + v)),
        { labels: ['1', '3', '7', '15', '31'], gap: 58, w: 32, h: 112, y: 184, lsize: 17 },
      ) +
      tag(108, 262, 'log₂(1 + P/N)', amber) +
      say(410, 280, 'P/N', amber, 17),
  },
};
const loss = (w) => (2 * w - 6) ** 2 / 2;
const logistic = (x) => 1 / (1 + Math.exp(-(4.353 - 0.754 * x)));
export const learning = {
  quadrati: {
    art: () => {
      const P = [
          [1, 3],
          [2, 6],
          [3, 5],
          [4, 8],
        ],
        mx = 2.5,
        my = 5.5;
      const b =
          P.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) /
          P.reduce((a, [x]) => a + (x - mx) ** 2, 0),
        a = my - b * mx,
        f = (x) => a + b * x;
      const w = wall(),
        U = (x) => (x - 0.3) / 4.6,
        V = (y) => y / 9.5;
      return (
        w.s +
        P.map(([x, y]) => {
          const e = Math.abs(y - f(x)),
            du = (e / 9.5) * w.ratio;
          return w.area(
            [
              [U(x), V(y)],
              [U(x), V(f(x))],
              [U(x) + du, V(f(x))],
              [U(x) + du, V(y)],
            ],
            '#563f21',
            amber,
          );
        }).join('') +
        w.segment([0.02, V(f(0.3 + 4.6 * 0.02))], [0.98, V(f(0.3 + 4.6 * 0.98))], ice, 3.5) +
        P.map(([x, y]) => ball(w.point(U(x), V(y)), 7)).join('')
      );
    },
  },
  perdita: {
    art: () =>
      columns([1, 2, 3, 4].map(loss), {
        labels: ['w = 1', '2', '3', '4'],
        gap: 66,
        w: 36,
        h: 98,
        y: 200,
        tones: ['sun', 'cyan', 'cyan', 'cyan'],
        lsize: 17,
        size: 18,
      }),
  },
  grad: {
    art: () => {
      const f = (u) => loss(0.6 + 4.8 * u) / 11.6,
        r = relief(f, { h: 104, y: 194 });
      const u = (w) => (w - 0.6) / 4.8,
        a = r.at(u(1), 0, 8),
        b = r.at(u(1.75), 0, 12);
      return (
        r.s +
        ball(a, 9) +
        arrow([a[0] + 10, a[1] + 4], b, amber, 3.5) +
        tag(330, 52, 'g = −8', amber) +
        r.p.mark(r.X(u(3)), 44, 1, 'w = 3', ice, 16, 'top')
      );
    },
  },
  tasso: {
    steps: [
      ['Il peso parte da 1. La perdita vale 8.', 'The weight starts from 1. The loss is 8.'],
      [
        'Con η = 0,1 la prima correzione lo porta a 1,8.',
        'With η = 0.1 the first correction brings it to 1.8.',
      ],
      ['La seconda, più corta, a 2,28.', 'The second, shorter, to 2.28.'],
      [
        'La terza a 2,568. Il passo si accorcia perché la pendenza diminuisce.',
        'The third to 2.568. The step shortens because the slope falls.',
      ],
    ],
    art: (k) => {
      const W = [1];
      for (let i = 0; i < 3; i++) W.push(W[i] - 0.1 * 2 * (2 * W[i] - 6));
      const u = (w) => (w - 0.6) / 4.8,
        r = relief((v) => loss(0.6 + 4.8 * v) / 11.6, { h: 104, y: 194 });
      return (
        r.s +
        series(k + 1, (i) =>
          ball(r.at(u(W[i]), 0, 8), i === k ? 10 : 6, i === k ? amber : '#56401e'),
        ) +
        tag(330, 52, 'w = ' + num(W[k]) + ' · L = ' + num(loss(W[k])), ice)
      );
    },
  },
  overfitting: {
    art: () => {
      const P = [
          [1, 3],
          [2, 6],
          [3, 5],
          [4, 8],
        ],
        cubic = (x) =>
          P.reduce(
            (a, [xi, yi], i) =>
              a + yi * P.reduce((b, [xj], j) => (i === j ? b : (b * (x - xj)) / (xi - xj)), 1),
            0,
          );
      const w = wall(),
        X = (u) => 0.55 + 4 * u,
        U = (x) => (x - 0.55) / 4,
        V = (y) => Math.min(1, Math.max(0, y / 12));
      return (
        w.s +
        w.curve((u) => V(2 + 1.4 * X(u)), ice, 3.5) +
        w.curve((u) => V(cubic(X(u))), rust, 3) +
        P.map(([x, y]) => ball(w.point(U(x), V(y)), 7)).join('') +
        legend(
          [
            [ice, t('Due parametri', 'Two parameters')],
            [rust, t('Quattro parametri', 'Four parameters')],
          ],
          462,
          26,
        )
      );
    },
  },
  validazione: {
    art: () => {
      const p = plane(230, 140);
      return (
        slab(p, 300, 80, 'board', 0) +
        rod(
          [
            [28, 'cyan', '28'],
            [4, 'sun', '4'],
            [4, 'plum', '4'],
          ],
          { p, length: 280, h: 34, l: 50, size: 19 },
        ) +
        legend([
          ['#39666b', t('Addestramento', 'Training')],
          ['#c69c53', t('Validazione', 'Validation')],
          ['#543449', t('Prova', 'Test')],
        ])
      );
    },
  },
  sigmoide: {
    art: () => {
      const w = wall(),
        f = (u) => 1 / (1 + Math.exp(-(12 * u - 6)));
      return (
        w.s +
        w.segment([0, 0.5], [0.5, 0.5], dim, 1.5, dashed) +
        w.segment([0.5, 0], [0.5, 0.5], dim, 1.5, dashed) +
        w.curve(f, ice, 4) +
        ball(w.point(0.5, 0.5), 8) +
        w.mark(0.5, 'z = 0') +
        w.mark(0.06, '−6') +
        w.mark(0.95, '6') +
        tag(140, 62, 'q = ½', amber)
      );
    },
  },
  logistica: {
    art: () => {
      const w = wall(),
        U = (x) => (x - 0.5) / 4;
      return (
        w.s +
        w.curve((u) => logistic(0.5 + 4 * u), ice, 4) +
        [1, 0.9, 0.9, 0.8].map((q, i) => ball(w.point(U(i + 1), q), 7)).join('') +
        series(4, (i) => w.mark(U(i + 1), String(i + 1))) +
        tag(364, 60, 'z = a + b x', amber)
      );
    },
  },
  densita: {
    art: () => {
      const f = (u) => Math.exp(-((6 * u - 3) ** 2) / 2),
        r = relief(f, { h: 112, y: 192 });
      const pts = list(25, (i) => 1 / 3 + i / 72);
      return (
        r.s +
        r.p.flat(
          [
            [r.X(1 / 3), r.l / 2 + 0.5, 0],
            ...pts.map((u) => [r.X(u), r.l / 2 + 0.5, r.h * f(u)]),
            [r.X(2 / 3), r.l / 2 + 0.5, 0],
          ],
          '#c69c53',
          amber,
          1.4,
        ) +
        r.p.mark(r.X(1 / 3), 44, 1, '−σ', amber, 16, 'top') +
        r.p.mark(r.X(2 / 3), 44, 1, '+σ', amber, 16, 'top') +
        tag(358, 54, comma('68,3%'), amber)
      );
    },
  },
  varianza: {
    art: () =>
      columns([4, 1, 1, 4], {
        labels: ['2', '1', '−1', '−2'],
        gap: 64,
        w: 36,
        h: 84,
        y: 194,
        lsize: 18,
        size: 18,
      }) +
      tag(356, 52, comma('10/4 = 2,5'), amber) +
      say(74, 60, 'x²', ice, 20),
  },
  derivata: {
    art: () => {
      const w = wall(),
        f = (u) => (6 * u - 3) ** 2 / 2 / 4.8,
        V = (x) => (0.5 - (x - 2)) / 4.8;
      return (
        w.s +
        w.curve(f, ice, 3.5) +
        w.segment([0.02, V(0.12)], [2.45 / 6, V(2.45)], amber, 3) +
        ball(w.point(2 / 6, 0.5 / 4.8), 8) +
        w.mark(2 / 6, '2') +
        w.mark(0.5, '3') +
        tag(352, 62, 'L′(2) = −1', amber)
      );
    },
  },
  mse: {
    art: () => {
      const T = [1, 2, 3, 6, 9, 10],
        c = [2, 25 / 3],
        e = T.map((x, i) => (x - c[i > 2 ? 1 : 0]) ** 2);
      return (
        columns(e, {
          labels: T.map(String),
          values: e.map((v) => num(v, 2)),
          gap: 50,
          w: 30,
          h: 84,
          y: 180,
          tones: ['cyan', 'cyan', 'cyan', 'sun', 'sun', 'sun'],
          lsize: 17,
        }) +
        tag(
          116,
          262,
          num(
            e.reduce((a, b) => a + b),
            2,
          ) +
            ' / 6 = ' +
            num(e.reduce((a, b) => a + b) / 6, 2),
          amber,
        )
      );
    },
  },
};
