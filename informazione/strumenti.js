import { agree, locale, minus } from '../assets/i18n/locale.js';
import { copy } from '../assets/i18n/strumenti.js';
// I sei strumenti condividono la proiezione delle tavole del libro.
import {
  plane,
  line,
  oval,
  repeat as rep,
  ice,
  amber,
  copper,
  paper,
  ink,
} from '../assets/solidi.js';
const p = plane(80, 73),
  { wire, disc, box, ring, mark } = p;
const pin = (x, y, r, c = ice) => oval(x, y, r, r, c, ink, 0.9);
const base = () => p.base(70, 62, 'plate', 16);
const number = (v, n = 3) =>
  minus(Number(v.toFixed(n)).toLocaleString(locale, { maximumFractionDigits: n }));
const percent = (v) => number(v * 100, 3) + '%';
const svg = (body) =>
  '<svg viewBox="0 0 160 118" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">' +
  body +
  '</svg>';

function source({ wet }) {
  let s =
    base() +
    box(-26, -13, 0, 17, 17, 6, 'wood') +
    disc(-17, -5, 6, 3, 38, 'brass') +
    wire(
      [
        [-29, -5, 38],
        [-3, -5, 38],
      ],
      paper,
      2,
    ) +
    wire(
      [
        [-17, -5, 44],
        [-17, -5, 61],
      ],
      paper,
      2,
    );
  s += p.flat(
    [
      [-29, -5, 49],
      [-4, -5, 55],
      [-29, -5, 60],
    ],
    ice,
    ice,
  );
  s +=
    disc(11, 5, 0, 15, 6, 'brass') +
    disc(11, 5, 6, 11, 26, 'teal') +
    rep(4, (i) =>
      wire(
        [
          [11, 16, 10 + 5 * i],
          [16, 15, 10 + 5 * i],
        ],
        paper,
        1.25,
      ),
    ) +
    disc(11, 5, 32, 14, 4, 'cyan') +
    ring(11, 5, 36, 11, ink, ice);
  if (wet) {
    s +=
      '<path d="M75 26Q74 16 84 15C87 -1 109 1 113 12Q130 12 130 26Z" fill="#1d3a40" stroke="' +
      ice +
      '" stroke-width="1.6"/>';
    s +=
      '<g class="drops">' +
      rep(5, (i) =>
        line(
          [
            [86 + 8 * i, 30 + (i % 2) * 4],
            [82 + 8 * i, 39 + (i % 2) * 4],
          ],
          ice,
          1.8,
        ),
      ) +
      '</g>';
  } else {
    s +=
      pin(106, 24, 12, amber) +
      rep(10, (i) => {
        const point = (r) => [
          106 + Math.cos((i * Math.PI) / 5) * r,
          24 + Math.sin((i * Math.PI) / 5) * r,
        ];
        return line([point(16), point(21)], amber, 1.6);
      });
  }
  return s;
}
function memory({ r }) {
  let s = base() + box(-26, -22, 0, 53, 43, 9, 'wood');
  for (let i = 0; i < 4; i++) {
    const y = -18 + 10 * i;
    s += box(-22, y, 9, 44, 5, 36, 'teal') + box(-17, y, 45, 11, 5, 3, 'brass');
    s += rep(4, (j) => box(-20 + 10 * j, y + 5, 19, 7, 1, 16, j === 0 ? 'cyan' : 'plate'));
    s += wire(
      [
        [-20, y + 5, 13],
        [20, y + 5, 13],
      ],
      amber,
      2,
    );
  }
  return (
    s +
    wire(
      [
        [-22, 21, 5],
        [22, 21, 5],
      ],
      ink,
      3,
    ) +
    wire(
      [
        [-22, 21, 5],
        [-22 + 44 * r, 21, 5],
      ],
      ice,
      3,
    )
  );
}
function predictor({ q }) {
  let s = base();
  for (const a of [-1, 1])
    for (let v = -16; v <= 16; v += 8) {
      s +=
        wire(
          [
            [v, a * 21, 8],
            [v, a * 26, 8],
            [v, a * 26, 0],
          ],
          amber,
          2.1,
        ) +
        wire(
          [
            [a * 21, v, 8],
            [a * 27, v, 8],
            [a * 27, v, 0],
          ],
          amber,
          2.1,
        );
    }
  s +=
    box(-22, -22, 3, 44, 44, 10, 'wood') +
    box(-18, -18, 13, 36, 36, 8, 'teal') +
    disc(0, 0, 21, 12, 19, 'brass') +
    disc(0, 0, 40, 13, 4, 'cyan') +
    ring(0, 0, 44, 9, '#173338', ice);
  const a = 2 * Math.PI * (q - 0.5);
  return (
    s +
    wire(
      [
        [0, 0, 44],
        [11 * Math.sin(a), -11 * Math.cos(a), 44],
      ],
      paper,
      2.7,
    ) +
    mark(0, 22, 8, 'Q', paper, 9)
  );
}
function gauge({ cost }) {
  const pos = (r, a) => [80 + r * Math.sin(a), 42 - r * Math.cos(a)];
  let s =
    base() +
    disc(0, 0, 0, 19, 7, 'wood') +
    disc(0, 0, 7, 9, 24, 'brass') +
    oval(85, 39, 32, 32, '#443219', copper, 1.6) +
    oval(80, 42, 32, 32, ink, amber, 2) +
    rep(13, (i) =>
      line(
        [pos(i % 3 ? 24 : 20, (i - 6) * 0.36), pos(28, (i - 6) * 0.36)],
        i < 7 ? ice : amber,
        1.8,
      ),
    );
  s += line(
    [pos(-6, 0), pos(21, 0)],
    ice,
    2.6,
    'class="needle" transform="rotate(' +
      ((cost / (1 + cost) - 0.5) * 4.32 * 180) / Math.PI +
      ' 80 42)"',
  );
  return (
    s +
    pin(80, 42, 4, amber) +
    line(
      [
        [72, 60],
        [88, 60],
      ],
      copper,
      3,
    )
  );
}
function scale({ gap }) {
  let s = base() + disc(0, 0, 0, 14, 7, 'wood') + disc(0, 0, 7, 5, 45, 'brass');
  const dy = (11 * gap) / (0.4 + gap);
  s +=
    line(
      [
        [38, 21 - dy],
        [122, 21 + dy],
      ],
      paper,
      2.4,
    ) + pin(80, 21, 5, amber);
  for (const a of [-1, 1]) {
    const x = 80 + a * 39,
      y = 21 + (a * dy * 39) / 42;
    const plate = plane(x, y + 43);
    s +=
      line(
        [
          [x - 18, y + 41],
          [x, y],
          [x + 18, y + 41],
        ],
        copper,
        1.6,
      ) +
      plate.disc(0, 0, 0, 15, 4, a === 1 ? 'brass' : 'teal') +
      plate.disc(0, 0, 4, 8, 7, a === 1 ? 'sun' : 'cyan');
  }
  return s;
}
function servo({ grad }) {
  let s =
    base() +
    box(-23, -17, 0, 46, 34, 8, 'wood') +
    disc(0, 0, 8, 17, 8, 'brass') +
    disc(0, 0, 16, 13, 8, 'teal');
  s += rep(9, (i) => {
    const dot = (r) => [80 + r * Math.sin((i - 4) * 0.26), 49 - r * Math.cos((i - 4) * 0.26)];
    return line([dot(38), dot(44)], i === 4 ? paper : copper, 1.7);
  });
  const a = -grad * 0.7,
    tip = [80 + 31 * Math.sin(a), 49 - 31 * Math.cos(a)];
  return s + line([[80, 49], tip], paper, 5) + pin(...tip, 8, ice) + pin(80, 49, 4, amber);
}
const draw = [source, memory, predictor, gauge, scale, servo];
export const names = [
  copy.source,
  copy.memory,
  copy.predictor,
  copy.surprise,
  copy.comparison,
  copy.update,
];
export function instruments(state) {
  const gap =
    state.gap < 1e-12
      ? agree('0 bit')
      : state.gap < 0.00005
        ? copy.value00001Bit
        : agree('+' + number(state.gap, 4) + ' bit');
  const values = [
    state.wet ? copy.rain : copy.sunshine,
    state.rain + copy.outOf + state.n,
    percent(state.q),
    agree(number(state.cost) + ' bit'),
    gap,
    percent(state.proposed),
  ];
  return draw.map((fn, i) => ({ name: names[i], image: svg(fn(state)), value: values[i] }));
}
