// Disegni dei capitoli 11–15. Pesi, punteggi e frequenze escono dalle macchine del sito.
import { attention } from '../../assets/percorso/attenzione.js';
import { run, tokens, vocab } from '../../assets/percorso/decoder.js';
import { w, prompt, inspect, rank } from '../../assets/percorso/modello.js';
import { belief, dates } from '../../assets/percorso/curiosita.js';
import { quantize } from '../../assets/percorso/scala.js';
import { diary } from '../figure/messaggera.mjs';
import { list, num } from './forme.mjs';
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
  say,
  dashed,
  arrow,
  ball,
  slab,
  columns,
  board,
  wall,
  drum,
  tower,
  tag,
  legend,
} from './forme.mjs';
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
const pct = (v, d = 0) => num(100 * v, d) + '%';
const words = prompt.split(' ');
const toy = attention();
const ids = tokens(prompt);
const machine = run(w, ids);
const head = (l, h) => {
  const A = machine.blocks[l].att[h],
    n = ids.length;
  return list(n, (i) => list(n, (j) => (Array.isArray(A[i]) ? A[i][j] : A[i * n + j])));
};

export const transformers = {
  attenzione: {
    art: () =>
      columns(toy.weights[3], {
        values: toy.weights[3].map((v) => num(v)),
        labels: words,
        gap: 66,
        w: 36,
        h: 100,
        lsize: 16,
        tones: 'cyan',
      }) + tag(128, 260, t('Chi legge è «vicino»', 'The reader is “vicino”'), amber),
  },
  qkv: {
    art: () => {
      const x = [1, -1],
        L = [
          ['Q', x],
          ['K', [x[1], x[0]]],
          ['V', [x[0], 2 * x[1]]],
        ],
        p = plane(104, 168);
      return (
        slab(p, 104, 76, 'board', 0) +
        p.box(-42, -22, 0, 84, 44, 26, 'sun') +
        p.mark(0, 0, 26, 'vicino', ink, 19, 'top') +
        L.map(([n, v], i) => {
          const y = 78 + i * 74,
            q = plane(330, y);
          return (
            arrow([164, 160 + (i - 1) * 8], [262, y + 4], copper, 2) +
            board([v], {
              p: q,
              cell: 40,
              tone: ['cyan', 'brass', 'plum'][i],
              height: () => 12,
              text: (a, b, c) => num(c),
              size: 19,
            }) +
            say(416, y + 14, n, [ice, amber, rust][i], 22)
          );
        }).join('')
      );
    },
  },
  maschera: {
    steps: [
      ['La prima parola può leggere soltanto sé stessa.', 'The first word can read only itself.'],
      ['La seconda legge la prima e sé stessa.', 'The second reads the first and itself.'],
      ['La terza ne legge tre.', 'The third reads three.'],
      [
        'Le letture permesse sono dieci su sedici. A destra della diagonale il punteggio è −∞.',
        'The permitted readings are ten in sixteen. To the right of the diagonal the score is −∞.',
      ],
    ],
    art: (k) =>
      board(
        list(4, (i) => list(4, (j) => (j > i ? '−∞' : ''))),
        {
          cell: 48,
          y: 142,
          tone: (i, j) => (j > i ? 'dark' : i <= k ? (i === k ? 'cyan' : 'teal') : 'wood'),
          height: (i, j) => (j <= i && i <= k ? 22 : 5),
          text: (i, j, v) => v,
          color: () => dim,
          size: 17,
        },
      ) + tag(392, 52, `${((k + 1) * (k + 2)) / 2}`, ice),
  },
  teste: {
    art: () => {
      const side = (p, h) => {
        const A = head(0, h);
        return board(
          list(5, (i) => A[i]),
          {
            p,
            cell: 24,
            tone: (i, j, v) => (j > i ? null : v > 0.5 ? 'sun' : 'cyan'),
            height: (i, j, v) => (j > i ? 0 : 3 + 46 * v),
          },
        );
      };
      return (
        side(plane(134, 138), 0) +
        side(plane(346, 138), 1) +
        tag(134, 252, t('Testa 1', 'Head 1'), amber) +
        tag(346, 252, t('Testa 2', 'Head 2'), amber)
      );
    },
  },
  residua: {
    art: () => {
      const p = plane(222, 144),
        a = p.at(-100, 0, 14),
        b = p.at(92, 0, 14);
      return (
        slab(p, 280, 100) +
        edge(p, [-100, 0], [92, 0], copper, 3) +
        p.box(-126, -20, 0, 40, 40, 24, 'cyan') +
        p.mark(-106, 0, 24, 'x', paper, 23, 'top') +
        p.box(-34, -28, 0, 58, 56, 34, 'brass') +
        p.mark(-5, 0, 34, 'F(x)', paper, 20, 'top') +
        drum(p, 92, 0, '+', 'sun', 20, 16, 24) +
        `<path d="M${a[0]} ${a[1] - 18}C${a[0] + 40} 6 ${b[0] - 10} 40 ${b[0]} ${b[1] - 26}" fill="none" stroke="${ice}" stroke-width="4"/>` +
        arrow([b[0] - 1, b[1] - 36], [b[0], b[1] - 14], ice, 4) +
        tag(128, 262, 'y = x + F(x)', ice)
      );
    },
  },
  transformer: {
    art: () => {
      const L = list(4, (i) =>
        i % 2 ? [27, 'brass', 'FFN'] : [27, 'cyan', t('Attenzione', 'Attention')],
      );
      const p = plane(210, 218);
      return (
        slab(p, 158, 120, 'board', 0) +
        L.map(
          ([h, tone, n], i) =>
            p.box(-66, -46, 6 + i * 38, 132, 92, h, tone) +
            p.mark(0, 46, 6 + i * 38 + h / 2, n, paper, 17, 'left'),
        ).join('') +
        line(
          [
            [342, 238],
            [342, 52],
          ],
          ice,
          3,
        ) +
        arrow([342, 70], [342, 46], ice, 3) +
        say(396, 150, '2 × L', amber, 20)
      );
    },
  },
};
const next = inspect('il cane');
const five = rank([...next.p]).slice(0, 5);
const sharp = (T) => {
  const e = [...next.z].map((z) => Math.exp(z / T)),
    s = e.reduce((a, b) => a + b);
  return five.map(([, i]) => e[i] / s);
};
export const generators = {
  gpt: {
    art: () => {
      const p = plane(228, 134),
        out = ['cane', 'del', 'vicino', 'abbaia'];
      return (
        board([words, out], {
          p,
          cell: 62,
          tone: (i, j) => (i === 0 ? 'cyan' : j === 3 ? 'sun' : 'wood'),
          height: (i, j) => (i === 0 ? 12 : j === 3 ? 34 : 12),
          text: (i, j, v) => v,
          color: (i, j) => (i && j === 3 ? ink : paper),
          size: 16,
        }) + tag(384, 60, pct(machine.next[vocab.indexOf('abbaia')], 2), amber)
      );
    },
  },
  temperatura: {
    steps: [
      [
        'Con T = 0,65 le voci probabili si rafforzano.',
        'With T = 0.65 the probable entries grow stronger.',
      ],
      [
        'Con T = 1 restano le probabilità della macchina dopo «il cane».',
        'With T = 1 the machine’s probabilities after “il cane” remain.',
      ],
      ['Con T = 1,6 le differenze si attenuano.', 'With T = 1.6 the differences soften.'],
    ],
    art: (k) => {
      const T = [0.65, 1, 1.6][k];
      return (
        columns(sharp(T), {
          max: 0.4,
          values: sharp(T).map((v) => pct(v)),
          labels: five.map(([, i]) => vocab[i]),
          gap: 54,
          w: 30,
          h: 100,
          y: 178,
          tones: ['sun', 'cyan', 'cyan', 'cyan', 'cyan'],
        }) + tag(372, 54, 'T = ' + num(T), amber)
      );
    },
  },
  nucleo: {
    steps: [
      [
        'Le cinque voci più probabili dopo «il cane».',
        'The five most probable entries after “il cane”.',
      ],
      [
        'Top-k con k = 3 conserva le prime tre e ridistribuisce il resto.',
        'Top-k with k = 3 keeps the first three and redistributes the rest.',
      ],
      [
        'Top-p con p = 90% ne conserva quante bastano per raggiungere nove decimi, qui sei. Le prime cinque sono nella figura.',
        'Top-p with p = 90% keeps as many as are needed to reach nine tenths, six here. The figure shows the first five.',
      ],
    ],
    art: (k) => {
      const kept = k === 1 ? 3 : 5,
        pool = k ? inspect('il cane', k === 1 ? 3 : 4).dist : next.p,
        v = five.map(([, i]) => pool[i]);
      return (
        columns(v, {
          max: 0.5,
          values: v.map((x) => (x ? pct(x) : '0')),
          labels: five.map(([, i]) => vocab[i]),
          gap: 54,
          w: 30,
          h: 100,
          y: 178,
          tones: five.map((_, i) => (i < kept ? 'cyan' : 'wood')),
        }) + tag(372, 54, ['P', 'k = 3', 'p = 90%'][k], amber)
      );
    },
  },
  posizione: {
    steps: [
      [
        'Parole ai posti 0 e 3. Fra le due lancette vi sono novanta gradi.',
        'Words at positions 0 and 3. Between the two hands there are ninety degrees.',
      ],
      ['Ai posti 1 e 4 l’angolo è lo stesso.', 'At positions 1 and 4 the angle is the same.'],
      [
        'Ai posti 5 e 8 anche. Il prodotto dipende soltanto dalla distanza.',
        'At positions 5 and 8 too. The product depends only on the distance.',
      ],
    ],
    art: (k) => {
      const a = [0, 1, 5][k],
        p = plane(214, 146);
      const hand = (n, c) => {
        const u = (n * Math.PI) / 6;
        return (
          p.wire(
            [
              [0, 0, 16],
              [70 * Math.cos(u), 70 * Math.sin(u), 16],
            ],
            c,
            5,
          ) + ball(p.at(70 * Math.cos(u), 70 * Math.sin(u), 16), 7, c)
        );
      };
      return (
        slab(p, 214, 214) +
        p.disc(0, 0, 0, 92, 12, 'dark') +
        list(12, (n) => {
          const u = (n * Math.PI) / 6;
          return p.wire(
            [80, 90].map((r) => [r * Math.cos(u), r * Math.sin(u), 13]),
            copper,
            2,
          );
        }).join('') +
        hand(a, ice) +
        hand(a + 3, amber) +
        legend([
          [ice, 'q · ' + a],
          [amber, 'k · ' + (a + 3)],
        ])
      );
    },
  },
};
const V = 4096,
  d = 256,
  LL = 8;
export const scaling = {
  parametro: {
    art: () => {
      const a = V * d,
        b = 12 * LL * d * d;
      return (
        tower(
          [
            [(a / (a + b)) * 156, 'sun', 'V d'],
            [(b / (a + b)) * 156, 'cyan', '12 L d²'],
          ],
          { x: 196, y: 230, w: 84, size: 18 },
        ) +
        say(
          364,
          142,
          (a + b).toLocaleString(t('it-IT', 'en-GB'), { useGrouping: true }),
          paper,
          23,
        ) +
        say(364, 170, t('parametri', 'parameters'), amber, 17)
      );
    },
  },
  cache: {
    art: () => {
      const n = 8,
        side = (p, f) =>
          board(
            list(n, (i) => list(n, (j) => Number(j <= i))),
            {
              p,
              cell: 14,
              tone: (i, j, v) => (v ? f(i, j) : null),
              height: (i, j) => (f(i, j) === 'cyan' ? 14 : 4),
            },
          );
      return (
        side(plane(134, 134), () => 'cyan') +
        side(plane(346, 134), (i, j) => (i === j ? 'cyan' : 'wood')) +
        tag(134, 250, t('Rilettura · 36', 'Reading again · 36'), amber) +
        tag(346, 250, 'Cache · 8', ice)
      );
    },
  },
  gqa: {
    art: () => {
      const p = plane(226, 128),
        Y = (i, n) => (i - (n - 1) / 2) * (168 / n);
      return (
        slab(p, 250, 196) +
        list(8, (i) => edge(p, [-84, Y(i, 8)], [70, Y(Math.floor(i / 4), 2)], copper, 2)).join('') +
        list(8, (i) => p.box(-96, Y(i, 8) - 8, 0, 24, 16, 16, 'cyan')).join('') +
        list(
          2,
          (i) =>
            p.box(56, Y(i, 2) - 24, 0, 40, 48, 26, 'sun') +
            p.mark(76, Y(i, 2), 26, 'KV', ink, 17, 'top'),
        ).join('') +
        legend([
          ['#39666b', t('8 domande', '8 questions')],
          ['#c69c53', t('2 registri', '2 registers')],
        ]) +
        tag(104, 262, 'MiB 24 → 6', amber)
      );
    },
  },
  esperti: {
    art: () => {
      const p = plane(224, 142),
        s = [3, 1, 0];
      return (
        slab(p, 270, 184) +
        s
          .map((v, i) =>
            edge(p, [-20, 0], [80, (i - 1) * 60], v === 3 ? amber : dim, v === 3 ? 4 : 1.6),
          )
          .join('') +
        edge(p, [-108, 0], [-20, 0], copper, 3) +
        p.box(-122, -14, 0, 28, 28, 18, 'cyan') +
        p.box(-46, -24, 0, 48, 48, 28, 'brass') +
        p.mark(-22, 0, 28, 'router', paper, 15, 'top') +
        s
          .map((v, i) => {
            const y = (i - 1) * 60,
              h = v === 3 ? 44 : 10;
            return (
              p.box(58, y - 21, 0, 42, 42, h, v === 3 ? 'sun' : 'dark') +
              p.mark(79, y, h, String(v), v === 3 ? ink : dim, 20, 'top')
            );
          })
          .join('')
      );
    },
  },
  quantizzazione: {
    art: () => {
      const u = [0.9, 0.23, -0.4, -0.62],
        q = quantize(u, 4),
        W = wall({ x: 54, length: 356, h: 158 }),
        Y = (v) => 0.5 + v / 2;
      return (
        W.s +
        list(15, (i) =>
          W.segment(
            [0, Y((i - 7) * q.scale)],
            [1, Y((i - 7) * q.scale)],
            '#7d6536',
            1,
            'opacity=".6"',
          ),
        ).join('') +
        W.segment([0, 0.5], [1, 0.5], copper, 2) +
        u
          .map((v, i) => {
            const x = 0.14 + i * 0.24;
            return (
              W.segment([x, 0.5], [x, Y(v)], rust, 3) +
              ball(W.point(x, Y(v)), 5, rust) +
              W.segment([x + 0.08, 0.5], [x + 0.08, Y(q.values[i])], ice, 6) +
              W.mark(x + 0.04, num(v) + ' → ' + num(q.codes[i]), paper, 15)
            );
          })
          .join('')
      );
    },
  },
};
export const assistants = {
  sft: {
    art: () => {
      const p = plane(206, 136);
      return (
        slab(p, 268, 160, 'board', 0) +
        p.box(-120, -62, 0, 240, 52, 14, 'wood') +
        p.mark(0, -36, 14, t('A che ora il martedì?', 'What time on Tuesday?'), paper, 18, 'top') +
        p.box(-120, 14, 0, 104, 52, 34, 'cyan') +
        p.mark(-68, 40, 34, t('Alle 9.', 'At 9.'), paper, 21, 'top') +
        tag(372, 54, '−log₂ P(y ∣ x)', amber)
      );
    },
  },
  lora: {
    art: () => {
      const A = plane(134, 126),
        n = 6;
      return (
        board(
          list(n, () => list(n, () => 0)),
          { p: A, cell: 21, tone: 'wood', height: () => 8 },
        ) +
        say(134, 224, 'W', amber, 22) +
        board([list(n, () => 0)], { p: plane(366, 92), cell: 21, tone: 'cyan', height: () => 20 }) +
        say(424, 82, 'A', ice, 22) +
        board(
          list(n, () => [0]),
          { p: plane(334, 190), cell: 21, tone: 'cyan', height: () => 20 },
        ) +
        say(396, 214, 'B', ice, 22) +
        say(270, 122, '+', paper, 30)
      );
    },
  },
  rlhf: {
    art: () => {
      const B = [4, 1, 0.25],
        q = B.map((b) => 1 / (1 + Math.exp(-Math.log(3) / b)));
      return (
        columns(q, {
          max: 1,
          labels: B.map((b) => 'β = ' + num(b)),
          gap: 84,
          w: 42,
          h: 112,
          size: 19,
          lsize: 17,
          tones: ['wood', 'cyan', 'sun'],
        }) + tag(396, 50, 'r = ln 3', amber)
      );
    },
  },
  dpo: {
    art: () => {
      const p = plane(230, 166);
      return (
        slab(p, 270, 160, 'board', 0) +
        [
          ['9', 3 / 4, 'cyan'],
          ['10', 1 / 4, 'plum'],
        ]
          .map(([n], i) => {
            const x = (i - 0.5) * 126;
            return (
              p.box(x - 44, 10, 0, 88, 50, 10, 'pale') +
              p.mark(x, 35, 10, t('Alle ', 'At ') + n, ink, 20, 'top')
            );
          })
          .join('') +
        [
          ['9', 3 / 4, 'cyan'],
          ['10', 1 / 4, 'plum'],
        ]
          .map(
            ([, v, c], i) =>
              p.box((i - 0.5) * 126 - 24, -60, 0, 48, 48, 84 * v, c) +
              say(
                ...((q) => [q[0], q[1] - 28])(p.at((i - 0.5) * 126, -36, 84 * v)),
                num(v),
                paper,
                18,
              ),
          )
          .join('') +
        tag(376, 60, 'u = ln 3', amber)
      );
    },
  },
  rag: {
    steps: [
      [
        'La domanda arriva alla macchina, i cui pesi rimangono fermi.',
        'The question reaches the machine, whose weights stay fixed.',
      ],
      [
        'Il cercatore trova l’avviso pertinente e lo mette davanti alla domanda.',
        'The searcher finds the relevant notice and puts it before the question.',
      ],
      [
        'La risposta si appoggia a un documento che si può rileggere.',
        'The answer rests on a document that can be read again.',
      ],
    ],
    art: (k) => {
      const S = plane(106, 118),
        M = plane(272, 170),
        A = plane(406, 226);
      return (
        slab(S, 110, 110, 'board', 0) +
        list(4, (i) => {
          const on = k && i === 2;
          return S.box(-44 + i * 23, -36, on ? 34 : 0, 15, 72, 48, on ? 'sun' : 'wood');
        }).join('') +
        (k ? arrow([166, 104], [232, 140], amber, 3.5) : '') +
        slab(M, 96, 96, 'board', 0) +
        M.box(-32, -32, 0, 64, 64, 46, 'cyan') +
        M.mark(0, 0, 46, 'LM', paper, 23, 'top') +
        (k === 2
          ? arrow([326, 186], [366, 208], ice, 3.5) +
            A.box(-24, -32, 0, 48, 64, 8, 'pale') +
            A.mark(0, 0, 8, '10', ink, 23, 'top')
          : '') +
        say(256, 270, t('Domanda', 'Question'), paper, 17) +
        arrow([266, 252], [270, 222], copper, 3)
      );
    },
  },
  soglia: {
    art: () => {
      const W = wall(),
        Y = (v) => v / 4.4;
      return (
        W.s +
        W.segment([0, Y(1)], [1, Y(1)], ice, 3) +
        W.curve((u) => Y(4 * (1 - u)), amber, 3.5) +
        W.segment([0.75, 0], [0.75, Y(1)], paper, 1.5, dashed) +
        ball(W.point(0.75, Y(1)), 8) +
        W.mark(0.02, '0') +
        W.mark(0.75, '3/4') +
        W.mark(0.98, '1') +
        legend([
          [amber, t('Rispondere', 'Answering')],
          [ice, t('Astenersi', 'Abstaining')],
        ])
      );
    },
  },
};
export const messengers = {
  'inferenza-attiva': {
    art: () => {
      const p = plane(236, 142),
        N = [
          [-92, 0],
          [0, -56],
          [92, 0],
          [0, 56],
        ],
        names = [t('Aria', 'Air'), 'S', t('Credenza', 'Belief'), 'A'];
      const loop = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
      ];
      return (
        slab(p, 270, 186) +
        loop
          .map(([a, b], i) => {
            const [x, y] = N[a],
              [X, Y] = N[b];
            return arrow(
              p.at(x + (X - x) * 0.32, y + (Y - y) * 0.32, 6),
              p.at(x + (X - x) * 0.7, y + (Y - y) * 0.7, 6),
              i < 2 ? ice : amber,
              4,
            );
          })
          .join('') +
        [1, 0, 2, 3]
          .map((i) =>
            drum(
              p,
              ...N[i],
              names[i],
              ['wood', 'cyan', 'plum', 'sun'][i],
              i % 2 ? 22 : 32,
              18,
              i % 2 ? 21 : 15,
            ).replace(i === 3 ? `fill="${paper}"` : '\u0000', `fill="${ink}"`),
          )
          .join('') +
        legend([
          [ice, t('Lettura', 'Reading')],
          [amber, t('Azione', 'Action')],
        ])
      );
    },
  },
  'energia-libera': {
    art: () => {
      const W = wall(),
        Y = (v) => (v - 0.7) / 2.4,
        f = (q) => belief(Math.min(0.999, Math.max(0.001, q))).total;
      return (
        W.s +
        W.segment([0, Y(1)], [1, Y(1)], ice, 2.5, dashed) +
        W.curve((q) => Y(f(q)), amber, 4) +
        ball(W.point(0.75, Y(1)), 8) +
        W.mark(0.02, '0') +
        W.mark(0.5, '½') +
        W.mark(0.75, '¾') +
        W.mark(0.98, '1') +
        tag(250, 100, 'F = 1 + KL', amber)
      );
    },
  },
  'coperta-markov': {
    art: () => {
      const p = plane(228, 136);
      return (
        slab(p, 280, 150) +
        [-34, 34]
          .map(
            (y) => edge(p, [-94, 0], [0, y], copper, 2.4) + edge(p, [0, y], [94, 0], copper, 2.4),
          )
          .join('') +
        drum(p, -94, 0, 'X', 'wood', 25, 14, 22) +
        [
          ['S', -34],
          ['A', 34],
        ]
          .map(
            ([n, y]) =>
              p.box(-14, y - 24, 0, 28, 48, 50, 'cyan') + p.mark(0, y, 50, n, paper, 21, 'top'),
          )
          .join('') +
        drum(p, 94, 0, 'M', 'sun', 25, 14, 22).replace(`fill="${paper}"`, `fill="${ink}"`) +
        tag(114, 262, 'I(X; M ∣ S, A) = 0', ice)
      );
    },
  },
  omeostasi: {
    art: () => {
      const rows = [1 / 7, 1].map((k) => diary(k)),
        p = [plane(240, 104), plane(240, 188)];
      return rows
        .map(
          (r, i) =>
            board([r.slice(0, 28), r.slice(28)], {
              p: p[i],
              cell: 10.5,
              tone: (a, b, v) => (v ? 'cyan' : 'wood'),
              height: (a, b, v) => (v ? 22 : 4),
            }) +
            tag(i ? 104 : 380, i ? 250 : 46, `${r.filter(Boolean).length}/56`, i ? amber : ice),
        )
        .join('');
    },
  },
  'energia-attesa': {
    art: () => {
      const p = plane(236, 194);
      return (
        slab(p, 250, 104, 'board', 0) +
        tower(
          [
            [28, 'cyan', '1'],
            [84, 'sun', '3'],
          ],
          { p, at: -66, w: 60, bare: true, size: 18 },
        ) +
        tower([[28, 'cyan', '1']], { p, at: 66, w: 60, bare: true, size: 18 }) +
        p.mark(-66, 44, 1, t('Registro', 'Register'), amber, 16, 'top') +
        p.mark(66, 44, 1, t('Levante', 'East'), amber, 16, 'top') +
        legend([
          ['#39666b', 'I(S; O)'],
          ['#c69c53', 'E[log₂ P(O)]'],
        ])
      );
    },
  },
  ambiguita: {
    art: () => {
      const v = [Math.log2(6), 1, dates],
        got = [0, 1, dates];
      const p = plane(240, 178);
      return (
        slab(p, 290, 104, 'board', 0) +
        v
          .map((h, i) => {
            const x = (i - 1) * 92;
            return (
              p.box(x - 38, -20, 0, 34, 34, h * 21, 'wood') +
              (got[i]
                ? p.box(x + 2, -20, 0, 34, 34, got[i] * 21, 'cyan')
                : p.ring(x + 19, -3, 0, 12, ink, dim, 1.6)) +
              p.mark(
                x,
                36,
                1,
                [t('Dado', 'Die'), t('Registro', 'Register'), t('Almanacco', 'Almanac')][i],
                amber,
                15,
                'top',
              )
            );
          })
          .join('') +
        legend([
          ['#453820', t('Entropia', 'Entropy')],
          ['#39666b', t('Informazione', 'Information')],
        ])
      );
    },
  },
};
