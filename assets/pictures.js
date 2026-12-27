// Le miniature sono disegni nello stesso sistema di coordinate delle tavole.
import { plane, line, oval, repeat as rep, ice, amber, paper, copper, ink } from './solidi.js';
const p = plane(35, 45),
  { wire, box, disc, ring } = p;
const pin = (x, y, r = 3, c = ice) => oval(x, y, r, r, c, ink, 0.65);
const ground = () => box(-17, -17, -4, 34, 34, 4, 'wood', 1.45);
const arrows = (x, y) =>
  line(
    [
      [x - 4, y - 4],
      [x, y],
      [x - 4, y + 4],
    ],
    ice,
    2,
  );
function chip() {
  let s = '';
  for (const a of [-1, 1])
    for (let i = -12; i <= 12; i += 8)
      s +=
        wire(
          [
            [16 * a, i, 0],
            [22 * a, i, 0],
          ],
          amber,
          2,
        ) +
        wire(
          [
            [i, 16 * a, 0],
            [i, 22 * a, 0],
          ],
          amber,
          2,
        );
  return s + box(-16, -16, 0, 32, 32, 8, 'wood') + box(-10, -10, 8, 20, 20, 4, 'cyan');
}
function table() {
  return (
    ground() +
    rep(3, (i) =>
      rep(3, (j) =>
        box(-15 + 10 * i, -15 + 10 * j, 0, 9, 9, i === 1 ? 6 : 2, i === 1 ? 'cyan' : 'plate', 0.95),
      ),
    )
  );
}
function stack() {
  return rep(3, (i) => box(-15, -15, i * 10 - 4, 30, 30, 5, i === 2 ? 'cyan' : 'wood', 1.5));
}
function network() {
  const pts = [
    [13, 21],
    [14, 45],
    [35, 12],
    [35, 33],
    [35, 55],
    [58, 23],
    [58, 45],
  ];
  return (
    rep(2, (i) => rep(3, (j) => line([pts[i], pts[2 + j], pts[5 + i]], copper, 1.3))) +
    pts
      .map(([x, y], i) => plane(x, y).box(-4, -4, 0, 8, 8, 5, i < 2 || i > 4 ? 'brass' : 'cyan'))
      .join('')
  );
}
function memory() {
  return (
    ground() +
    rep(
      3,
      (j) =>
        box(-14, j * 10 - 12, 0, 29, 3, 20, j === 2 ? 'cyan' : 'wood') +
        rep(3, (i) => box(-11 + i * 8, j * 10 - 9, 7, 5, 1, 8, 'dark', 0.85)),
    )
  );
}
function coins() {
  return (
    disc(-10, 6, 0, 10, 5, 'wood') +
    disc(-10, 6, 5, 10, 5, 'brass') +
    ring(-10, 6, 10, 7, 'none', amber) +
    disc(9, -6, 0, 10, 16, 'teal') +
    disc(9, -6, 16, 10, 7, 'cyan') +
    ring(9, -6, 23, 7, 'none', ice)
  );
}
function dial() {
  return (
    ground() +
    disc(0, 0, 0, 12, 8, 'plate') +
    oval(35, 28, 21, 21, ink, amber, 2) +
    rep(8, (i) =>
      pin(35 + 16 * Math.sin((i * Math.PI) / 4), 28 + 16 * Math.cos((i * Math.PI) / 4), 1.6, amber),
    ) +
    line(
      [
        [25, 23],
        [35, 28],
        [44, 16],
      ],
      ice,
      2.4,
    ) +
    pin(35, 28)
  );
}
function signal() {
  return (
    ground() +
    wire(
      [
        [0, 0],
        [0, 0, 31],
      ],
      amber,
      2.8,
    ) +
    wire(
      [
        [-10, 0],
        [0, 0, 26],
        [10, 0],
      ],
      copper,
      1.5,
    ) +
    pin(35, 14, 4) +
    '<path d="M27 8q-8 7 0 14M43 8q8 7 0 14M21 4q-12 11 0 22M49 4q12 11 0 22" fill="none" stroke="' +
    ice +
    '" stroke-width="1.7"/>'
  );
}
function drawers() {
  return (
    box(-14, -14, 0, 28, 28, 31, 'wood') +
    rep(
      3,
      (i) =>
        box(-12, 14, 1 + i * 10, 24, i === 1 ? 9 : 2, 8, i === 1 ? 'cyan' : 'wood') +
        wire(
          [
            [-4, i === 1 ? 23 : 16, 5 + i * 10],
            [4, i === 1 ? 23 : 16, 5 + i * 10],
          ],
          paper,
          1.5,
        ),
    )
  );
}
function books() {
  return (
    ground() +
    rep(
      5,
      (i) =>
        box(-14 + 6 * i, -8, 0, 5, 17, 26 - (i % 2) * 6, i === 2 ? 'cyan' : 'wood') +
        wire(
          [
            [-13 + 6 * i, 9, 5],
            [-10 + 6 * i, 9, 5],
          ],
          paper,
          1.6,
        ),
    )
  );
}
function choice() {
  return (
    line(
      [
        [35, 12],
        [35, 26],
        [15, 39],
        [15, 48],
      ],
      amber,
      1.8,
    ) +
    line(
      [
        [35, 26],
        [55, 39],
        [55, 48],
      ],
      amber,
      1.8,
    ) +
    plane(35, 20).box(-7, -7, 0, 14, 14, 7, 'wood') +
    plane(15, 50).box(-7, -7, 0, 14, 14, 7, 'cyan') +
    plane(55, 50).box(-7, -7, 0, 14, 14, 7, 'brass')
  );
}
function bars() {
  return (
    ground() +
    rep(4, (i) => box(-15 + i * 8, -5, 0, 6, 10, [8, 21, 14, 34][i], i === 3 ? 'cyan' : 'brass'))
  );
}
function readout() {
  return (
    box(-9, -9, -3, 20, 20, 4, 'wood') +
    box(-3, -3, 1, 6, 6, 11, 'wood') +
    box(-22, -4, 13, 44, 6, 27, 'wood') +
    p.flat(
      [
        [-19, 3, 16],
        [19, 3, 16],
        [19, 3, 37],
        [-19, 3, 37],
      ],
      '#0a1416',
      ice,
    ) +
    rep(3, (i) =>
      wire(
        [
          [-14, 3, 32 - i * 5],
          [12 - i * 5, 3, 32 - i * 5],
        ],
        ice,
        1.3,
      ),
    )
  );
}
function gate() {
  return (
    ground() +
    disc(0, 0, 0, 11, 7, 'brass') +
    line(
      [
        [35, 38],
        [49, 14],
      ],
      paper,
      4,
    ) +
    pin(49, 14, 7, ice)
  );
}
function senses() {
  return (
    ground() +
    disc(0, 0, 0, 13, 8, 'wood') +
    disc(0, 0, 8, 9, 16, 'teal') +
    ring(0, 0, 24, 9, '#496766', ice) +
    pin(35, 20, 4, paper)
  );
}
function compare() {
  return (
    box(-11, -9, 0, 22, 18, 4, 'wood') +
    wire(
      [
        [0, 0, 4],
        [0, 0, 32],
      ],
      amber,
      2,
    ) +
    line(
      [
        [12, 15],
        [58, 15],
      ],
      amber,
      1.8,
    ) +
    [14, 56]
      .map(
        (x, i) =>
          line(
            [
              [x - 10, 36],
              [x, 15],
              [x + 10, 36],
            ],
            copper,
          ) + plane(x, 40).disc(0, 0, 0, 8, 5, i ? 'brass' : 'cyan'),
      )
      .join('') +
    pin(35, 14, 3, amber)
  );
}
function flow() {
  return (
    rep(3, (i) => box(-16 + i * 11, -15, 0, 9, 30, 8 + i * 5, i === 2 ? 'cyan' : 'wood')) +
    line(
      [
        [18, 11],
        [53, 11],
      ],
      ice,
      2,
    ) +
    arrows(53, 11)
  );
}
function tokens() {
  return (
    rep(3, (i) =>
      plane(14 + i * 21, 34 + 5 * i).box(-6, -6, 0, 12, 12, 12, i === 0 ? 'cyan' : 'wood'),
    ) +
    line(
      [
        [11, 51],
        [57, 51],
      ],
      ice,
      1.75,
    ) +
    arrows(57, 51)
  );
}
function cable() {
  return (
    line(
      [
        [14, 36],
        [35, 23],
        [57, 36],
      ],
      copper,
      2,
    ) +
    line(
      [
        [14, 36],
        [35, 52],
        [57, 36],
      ],
      copper,
      2,
    ) +
    [
      [14, 36],
      [35, 23],
      [35, 52],
      [57, 36],
    ]
      .map(([x, y], i) => plane(x, y).disc(0, 0, 0, 7, 11, i === 1 ? 'cyan' : 'wood'))
      .join('')
  );
}
function lens() {
  return (
    table() +
    line(
      [
        [42, 33],
        [57, 49],
      ],
      amber,
      5,
    ) +
    oval(31, 23, 15, 15, '#142a2f', ice, 2.2) +
    line(
      [
        [24, 24],
        [29, 29],
        [38, 17],
      ],
      paper,
      2.5,
    )
  );
}
function parcel() {
  return (
    box(-15, -15, -4, 30, 30, 28, 'wood') +
    wire(
      [
        [0, -15, 24],
        [0, 15, 24],
        [0, 15, -4],
      ],
      amber,
      2.7,
    ) +
    wire(
      [
        [-15, 0, 24],
        [15, 0, 24],
        [15, 0, -4],
      ],
      amber,
      2.7,
    ) +
    wire(
      [
        [-12, 15, 6],
        [-5, 15, 6],
      ],
      ice,
      4,
    )
  );
}
const symbols = {
  chip,
  table,
  stack,
  network,
  memory,
  coins,
  dial,
  signal,
  drawers,
  books,
  choice,
  bars,
  readout,
  gate,
  senses,
  compare,
  flow,
  tokens,
  cable,
  lens,
  parcel,
};
export function symbol(key) {
  const drawing = symbols[key]();
  return (
    '<svg aria-hidden="true" focusable="false" width="70" height="70" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 70 70">' +
    drawing +
    '</svg>'
  );
}
export function icon(i) {
  return (
    '<span class="stand">' +
    symbol(['coins', 'table', 'signal', 'bars', 'cable', 'chip', 'books'][i]) +
    '</span>'
  );
}
export function preview(i) {
  const path = [
    'informazione',
    'inferenza',
    'comunicazione',
    'apprendimento',
    'strutture',
    'generazione',
  ][i];
  return (
    '<figure class="preview"><img src="' +
    path +
    '/' +
    (i ? 'tavola' : 'paesaggio') +
    '.svg" width="640" height="286" alt="" ' +
    (i ? 'loading="lazy"' : 'fetchpriority="high"') +
    '></figure>'
  );
}
