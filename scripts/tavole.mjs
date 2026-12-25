// Esegui "npm run tavole" per ricostruire le copertine. Nessuna libreria esterna.
import { readFileSync, writeFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { inspect, prompt } from '../assets/percorso/modello.js';
import { binary, encode } from '../assets/experiments.js';
import {
  plane,
  line,
  face,
  oval,
  repeat as rep,
  text,
  plate,
  copper,
  ice,
  amber,
  paper,
  ink,
} from '../assets/solidi.js';
const shadow = '#4a3b22',
  lake = '#183034',
  rim = '#608e92';
const dot = (x, y, r, c = amber) => oval(x, y, r, r, c);
const range = (n, step) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * step);
function cable(x, y, end, n = 3, c = copper) {
  return range(n, 6)
    .map(
      (v) =>
        line(
          [
            [x, y + v],
            [end, y + v],
          ],
          c,
          1.3,
        ) +
        dot(x, y + v, 2, c) +
        dot(end, y + v, 2, c),
    )
    .join('');
}
function tag(x, y, label, c = amber, leader) {
  const w = label.length * 11 + 26;
  return (
    (leader ? line([[x, y], ...leader], c, 1.1) + dot(...leader.at(-1), 3, c) : '') +
    plate(x - w / 2, y - 16, w, 32, c, '#15130e') +
    text(x, y + 6, label, c, 18)
  );
}
function house(p, x, y, w, l, h, tone = 'wood') {
  const { box, wire, flat } = p,
    a = x + w,
    b = y + l,
    H = h + w * 0.37;
  const edge = tone === 'teal' ? rim : '#b69354';
  return (
    box(x, y, 0, w, l, h, tone) +
    flat(
      [
        [x, b, h],
        [x + w / 2, b, H],
        [a, b, h],
      ],
      ink,
      edge,
    ) +
    flat(
      [
        [x + w / 2, b + 1, H],
        [x + w / 2, y - 1, H],
        [a + 2, y - 1, h - 1],
        [a + 2, b + 1, h - 1],
      ],
      tone === 'teal' ? '#345358' : '#614725',
      edge,
    ) +
    wire(
      [
        [x - 1, b, h - 1],
        [x + w / 2, b, H],
        [a + 2, b + 1, h - 1],
      ],
      edge,
      1.7,
    ) +
    wire(
      [
        [x + w * 0.48, b, 1],
        [x + w * 0.48, b, h * 0.57],
      ],
      edge,
      w * 0.18,
    ) +
    rep(2, (i) =>
      wire(
        [
          [a, y + l * (0.25 + i * 0.47), h * 0.44],
          [a, y + l * (0.25 + i * 0.47), h * 0.75],
        ],
        paper,
        2.4,
      ),
    )
  );
}
function pine(p, x, y, h, c = copper) {
  const { flat, wire } = p;
  return (
    wire(
      [
        [x, y],
        [x, y, 13],
      ],
      c,
      2,
    ) +
    flat(
      [
        [x - 5, y, 8],
        [x, y, h],
        [x + 5, y, 8],
        [x, y + 5, 7],
      ],
      '#1b2420',
      c,
    ) +
    wire(
      [
        [x, y, h],
        [x, y + 5, 7],
      ],
      c,
      0.85,
    )
  );
}
function coast() {
  const p = plane(161, 170),
    q = plane(477, 170);
  let s = p.base(166, 154, 'teal', 0) + q.base(166, 154);
  for (let i = 0; i < 26; i++) {
    const [x, y] = p.at(3 + ((i * 29) % 65), -61 + ((i * 41) % 118));
    s += line(
      [
        [x - 5, y],
        [x + 5 + (i % 9), y],
      ],
      i % 4 ? rim : '#96b6aa',
      0.95,
    );
  }
  s += p.box(-79, -71, 0, 66, 142, 8, 'dark') + p.box(-16, -38, 0, 46, 16, 6, 'wood');
  for (let i = 0; i < 4; i++)
    s += p.wire(
      [
        [-8 + i * 10, -39, 7],
        [-8 + i * 10, -22, 7],
      ],
      copper,
    );
  for (let i = 0; i < 3; i++)
    s += house(plane(161, 162), -60, -63 + i * 21, 25, 17, 17 + (i % 2) * 7, 'teal');
  // Faro, lanterna e molo.
  const x = -39,
    y = 36;
  s += p.disc(x, y, 8, 21, 6, 'wood');
  for (let j = 0; j < 4; j++)
    s += p.disc(x, y, 14 + j * 16, 16 - j * 1.1, 16, j % 2 ? 'teal' : 'pale');
  s += p.disc(x, y, 78, 17, 5, 'teal') + p.disc(x, y, 83, 10, 16, 'sun');
  for (let i = -1; i <= 1; i++)
    s += p.wire(
      [
        [x + i * 8, y - i * 5, 83],
        [x + i * 8, y - i * 5, 99],
      ],
      ink,
      1.8,
    );
  s += p.disc(x, y, 99, 13, 4, 'teal');
  const [a, b] = p.at(x, y, 104);
  s +=
    face(
      [
        [a - 16, b],
        [a, b - 13],
        [a + 16, b],
      ],
      lake,
      ice,
    ) +
    line(
      [
        [a, b - 13],
        [a, b - 23],
      ],
      ice,
    );
  for (const [u, v, r] of [
    [214, 174, 0.85],
    [147, 219, 1],
  ]) {
    s +=
      '<g transform="translate(' +
      u +
      ' ' +
      v +
      ') scale(' +
      r +
      ')">' +
      face(
        [
          [-18, -4],
          [17, -4],
          [9, 2],
          [-12, 2],
        ],
        ink,
        ice,
      ) +
      line(
        [
          [0, -5],
          [0, -39],
        ],
        ice,
        1.6,
      ) +
      face(
        [
          [-15, -8],
          [-3, -33],
          [-3, -8],
        ],
        '#668887',
        '#b1c9bf',
      ) +
      face(
        [
          [3, -29],
          [14, -8],
          [3, -8],
        ],
        lake,
        ice,
      ) +
      '</g>';
  }
  s +=
    '<path d="M146 64a14 14 0 0 1 17-11a22 22 0 0 1 42-1q19-3 23 12Z" stroke="' +
    ice +
    '" fill="' +
    lake +
    '" stroke-width="1.5"/>';
  s += rep(8, (i) =>
    line(
      [
        [171 + i * 8, 70 + 5 * (i % 2)],
        [167 + i * 8, 79 + 5 * (i % 2)],
      ],
      rim,
      1.5,
    ),
  );
  // Borgo a terrazze, torri e merli.
  s += oval(505, 74, 40, 40, '#8e692e', amber, 1.5) + oval(505, 74, 47, 47, 'none', copper);
  for (let i = 0; i < 24; i++) {
    const rad = (i * Math.PI) / 12,
      pt = (r) => [505 + Math.cos(rad) * r, 74 + Math.sin(rad) * r];
    s += line([pt(52), pt(i % 3 ? 56 : 62)], copper, 1.25);
  }
  s += q.box(-73, -65, 0, 112, 96, 16, 'wood') + q.box(-66, -58, 16, 90, 81, 12, 'plate');
  const t = plane(477, 142);
  function tower(u, v, h) {
    return (
      t.box(u, v, 0, 26, 26, h, 'wood') +
      t.box(u - 2, v - 2, h, 30, 30, 6, 'brass') +
      rep(
        3,
        (i) =>
          t.box(u - 2 + i * 12, v + 23, h + 6, 6, 5, 6, 'wood') +
          t.box(u + 23, v - 2 + i * 12, h + 6, 5, 6, 6, 'wood'),
      ) +
      rep(
        3,
        (i) =>
          t.wire(
            [
              [u + 13, v + 26, h - 13 - i * 17],
              [u + 13, v + 26, h - 21 - i * 17],
            ],
            paper,
            3,
          ) +
          t.wire(
            [
              [u + 26, v + 13, h - 13 - i * 17],
              [u + 26, v + 13, h - 21 - i * 17],
            ],
            amber,
            3,
          ),
      )
    );
  }
  s +=
    tower(-52, -43, 59) +
    t.box(-40, -20, 0, 60, 31, 34, 'wood') +
    tower(-50, -7, 84) +
    tower(-9, -42, 70) +
    tower(-3, -8, 56);
  s += q.wire(
    [
      [24, 17, 16],
      [55, 18, 0],
      [55, 60, 1],
      [71, 66],
    ],
    '#8f703f',
    8,
  );
  for (let j = 0; j < 3; j++) s += house(q, -62 + 30 * j, 39, 23, 20, j === 1 ? 27 : 18);
  for (const [u, v, h] of [
    [-72, 46, 45],
    [55, -57, 50],
    [57, -42, 38],
    [30, 53, 42],
    [44, 64, 52],
  ])
    s += pine(q, u, v, h);
  return s;
}
function ovens() {
  return [158, 482]
    .map((cx, j) => {
      const p = plane(cx, 180),
        c = j ? amber : ice;
      const { box, flat, wire, disc, mark } = p;
      let s =
        p.base(172, 144) +
        box(-66, -56, 0, 88, 60, 76, 'wood') +
        box(-69, -59, 76, 94, 66, 6, 'plate') +
        box(-62, -54, 82, 20, 20, 18, 'wood') +
        box(-65, -57, 100, 26, 26, 5, 'brass');
      s += flat(
        [
          [-59, 5, 20],
          [15, 5, 20],
          [15, 5, 47],
          [4, 5, 61],
          [-48, 5, 61],
          [-59, 5, 47],
        ],
        ink,
        c,
      );
      for (let i = 0; i < 7; i++) {
        const u = -54 + i * 9;
        s += flat(
          [
            [u, 5, 22],
            [u + 5, 5, 34 + (i % 3) * 9],
            [u + 8, 5, 22],
          ],
          '#916335',
          amber,
          0.9,
        );
      }
      s +=
        mark(23, -25, 54, j ? 'B' : 'A', c, 28, 'right') +
        rep(4, (i) =>
          wire(
            [
              [23, -41, 12 + i * 4],
              [23, -11, 12 + i * 4],
            ],
            copper,
          ),
        );
      s += box(-36, 8, 0, 110, 54, 6, j ? 'wood' : 'teal');
      for (let i = 0; i < (j ? 6 : 8); i++) {
        const a = j ? 3 : 4,
          x = -22 + (i % a) * 26,
          y = 22 + Math.floor(i / a) * 25;
        s +=
          disc(x, y, 6, 9.3, 4, 'sun') +
          wire(
            [
              [x - 6, y, 10],
              [x, y + 3, 10],
              [x, y - 4, 10],
              [x + 7, y, 10],
            ],
            ink,
            1.6,
          );
      }
      return s;
    })
    .join('');
}
function boardBits(x, y, seq, c) {
  const step = Math.min(32, 282 / seq.length);
  return [...seq]
    .map((v, i) => {
      const X = x + (i - (seq.length - 1) / 2) * step;
      return (
        plate(
          X - step * 0.44,
          y - 14,
          step * 0.88,
          28,
          v === '1' ? c : '#806536',
          v === '1' ? '#282619' : ink,
          3,
        ) + text(X, y + 6, v, v === '1' ? c : paper)
      );
    })
    .join('');
}
function beacon(cx, tone) {
  const p = plane(cx, 176);
  let s =
    p.base(122, 104) +
    p.box(-35, -35, 0, 70, 70, 18, 'wood') +
    p.disc(0, 0, 18, 31, 6, 'brass') +
    p.disc(0, 0, 24, 23, 50, tone);
  for (const [x, y] of [
    [-18, 13],
    [0, 23],
    [16, 16],
    [23, 0],
    [14, -18],
  ])
    s += p.wire(
      [
        [x, y, 25],
        [x, y, 74],
      ],
      ink,
      2.8,
    );
  return (
    s +
    p.disc(0, 0, 74, 30, 5, 'wood') +
    p.disc(0, 0, 79, 16, 6, 'dark') +
    rep(4, (i) =>
      p.wire(
        [
          [-21 + i * 12, 35, 5],
          [-21 + i * 12, 35, 13],
        ],
        tone === 'sun' ? amber : ice,
        3,
      ),
    )
  );
}
function code() {
  const input = '010101010101',
    { low, high } = encode(input).at(-1);
  let s = boardBits(161, 43, input, ice) + boardBits(485, 43, binary(low, high), amber);
  const p = plane(320, 162);
  s += cable(112, 139, 532, 5) + beacon(114, 'cyan') + beacon(526, 'sun') + p.base(124, 124);
  for (let i = 0; i < 4; i++)
    s += p.box(
      -50 + 10 * i,
      -50 + 10 * i,
      i * 14,
      100 - i * 20,
      100 - i * 20,
      12,
      i === 3 ? 'brass' : 'teal',
    );
  return s + tag(320, 255, 'Codifica', paper);
}
function tower(cx) {
  const p = plane(cx, 204);
  let s = p.base(96, 96);
  for (const [u, v] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    s +=
      p.wire(
        [
          [u * 26, v * 26, 0],
          [u * 3, v * 3, 130],
        ],
        amber,
        2.3,
      ) + p.box(u * 26 - 5, v * 26 - 5, 0, 10, 10, 7, 'brass');
    if (u < 0 || v < 0) continue;
    for (let j = 0; j < 4; j++) {
      const h = j * 30 + 6,
        w = 26 - h * 0.178,
        a = w - 5.3;
      for (const sign of [-1, 1])
        s +=
          p.wire(
            [
              [w * sign, w, h],
              [a * -sign, a, h + 30],
            ],
            copper,
            1,
          ) +
          p.wire(
            [
              [w, w * sign, h],
              [a, a * -sign, h + 30],
            ],
            copper,
            1,
          );
    }
  }
  s +=
    p.wire(
      [
        [0, 0, 126],
        [0, 0, 152],
      ],
      amber,
      2,
    ) + dot(cx, 51, 5, ice);
  for (let i = 1; i <= 3; i++)
    for (const a of [-1, 1])
      s +=
        '<path fill="none" stroke="' +
        rim +
        '" stroke-width="1.6" d="M' +
        (cx + a * i * 10) +
        ' ' +
        (51 - i * 9) +
        'q' +
        a * i * 8 +
        ' ' +
        i * 9 +
        ' 0 ' +
        18 * i +
        '"/>';
  return s;
}
function radio() {
  let s = tower(98) + tower(542);
  for (let i = 0; i < 3; i++) {
    const y = 76 + i * 65,
      c = i === 1 ? '#c87c69' : ice;
    s +=
      line(
        [
          [139, 139],
          [177, y],
          [455, y],
          [501, 139],
        ],
        c,
        1.6,
      ) +
      boardBits(203, y, '1', ice) +
      boardBits(437, y, i === 1 ? '0' : '1', c);
  }
  return (
    s +
    face(
      [
        [323, 90],
        [291, 145],
        [315, 145],
        [307, 192],
        [349, 129],
        [325, 129],
      ],
      '#513121',
      '#d19573',
      2,
    )
  );
}
function packageBox(p, x, y, z, w) {
  const h = w * 0.8;
  return (
    p.box(x, y, z, w, w, h, 'wood') +
    p.wire(
      [
        [x + w / 2, y, z + h],
        [x + w / 2, y + w, z + h],
        [x + w / 2, y + w, z],
      ],
      amber,
      3,
    ) +
    p.wire(
      [
        [x, y + w / 2, z + h],
        [x + w, y + w / 2, z + h],
        [x + w, y + w / 2, z],
      ],
      amber,
      3,
    ) +
    p.flat(
      [
        [x + 5, y + w, z + 5],
        [x + 17, y + w, z + 5],
        [x + 17, y + w, z + 14],
        [x + 5, y + w, z + 14],
      ],
      paper,
      paper,
    )
  );
}
function time() {
  const p = plane(160, 177),
    q = plane(482, 154);
  let s =
    p.base(162, 146) +
    q.base(162, 146) +
    p.box(-70, -58, 0, 16, 55, 82, 'wood') +
    p.box(-77, -65, 82, 30, 69, 6, 'brass');
  s +=
    oval(134, 81, 39, 39, ink, amber, 2.5) +
    rep(12, (i) => {
      const dot = (r) => [
        134 + r * Math.sin((i * Math.PI) / 6),
        81 - r * Math.cos((i * Math.PI) / 6),
      ];
      return line([dot(29), dot(34)], copper, 2);
    }) +
    line(
      [
        [119, 72],
        [134, 81],
        [150, 57],
      ],
      ice,
      2.6,
    ) +
    dot(134, 81, 3);
  s += packageBox(p, -22, -55, 0, 50) + packageBox(p, -53, 8, 0, 48) + packageBox(p, 6, 7, 0, 58);
  s +=
    q.box(-66, -38, 0, 132, 76, 13, 'wood') +
    q.box(-66, -38, 13, 132, 4, 25, 'dark') +
    q.box(-66, -34, 13, 4, 72, 25, 'dark');
  for (let i = 0; i < 10; i++) {
    const x = -48 + (i % 5) * 24,
      y = i < 5 ? -14 : 15,
      c = i === 3 || i === 4 ? amber : ice;
    const [a, b] = q.at(x, y, 26);
    s +=
      oval(a, b, 13.2, 13.2, c === amber ? '#6c4d20' : '#214045', c, 1.75) +
      dot(a - 4, b - 4, 3, c);
  }
  return s + q.box(-66, 35, 13, 132, 4, 10, 'brass') + q.box(62, -38, 13, 4, 76, 10, 'brass');
}
function village() {
  // Il nastro conserva l'ordine del campione del capitolo.
  let s =
    plate(33, 25, 574, 92, copper, '#18160f') +
    line(
      [
        [36, 85],
        [605, 85],
      ],
      copper,
      1.8,
    );
  for (let i = 0; i < 8; i++) {
    const x = 75 + i * 70;
    const pear = i === 3 || i > 4;
    s +=
      '<g transform="translate(' +
      x +
      ' 68)">' +
      (pear
        ? '<path d="M-7 -16Q-8 -25 0 -25Q8 -25 8 -16C9 -10 17 -8 17 2Q17 15 0 15Q-17 15 -17 2C-17 -8 -9 -9 -7 -16Z" stroke="' +
          ice +
          '" fill="' +
          lake +
          '" stroke-width="1.7"/>'
        : '<path d="M0 -13C-25 -25 -20 16 -6 15L0 14L6 15C20 16 25 -25 0 -13Z" stroke="' +
          amber +
          '" fill="#694821" stroke-width="1.7"/>') +
      line(
        [
          [0, pear ? -23 : -11],
          [2, pear ? -34 : -23],
        ],
        paper,
        1.8,
      ) +
      face(
        [
          [1, -18],
          [9, -25],
          [17, -24],
          [10, -18],
        ],
        '#3f5c50',
        ice,
        1,
      ) +
      '</g>' +
      text(x, 108, i + 4, paper, 16);
  }
  s +=
    line(
      [
        [250, 21],
        [250, 121],
      ],
      amber,
      2.4,
    ) +
    line(
      [
        [42, 213],
        [601, 213],
      ],
      shadow,
      9,
    ) +
    line(
      [
        [42, 213],
        [601, 213],
      ],
      paper,
      1.1,
      'stroke-dasharray="7 7"',
    );
  for (const i of [1, 2, 3, 6, 9, 10]) {
    const p = plane(20 + 54 * i, 183);
    s +=
      p.base(28, 25, 'board', 0) +
      house(p, -9, -9, 18, 18, 19, i < 4 ? 'teal' : 'wood') +
      line(
        [
          [20 + 54 * i, 205],
          [20 + 54 * i, 220],
        ],
        paper,
      );
  }
  for (const [x, c] of [
    [128, ice],
    [470, amber],
  ])
    s +=
      line(
        [
          [x, 214],
          [x, 248],
        ],
        c,
        2,
      ) +
      dot(x, 213, 5, c) +
      tag(x, 247, 'Ritiro', c);
  return s;
}
function chip(cx, y, name, kind = 'wood', k = 1) {
  const p = plane(cx, y, k);
  let s = '';
  for (let i = 0; i < 7; i++) {
    const a = -33 + 11 * i;
    for (const j of [1, -1]) {
      s +=
        p.wire(
          [
            [a, j * 38, 4],
            [a, j * 47, 4],
            [a, j * 47, 0],
          ],
          copper,
          2.4 * k,
        ) +
        p.wire(
          [
            [j * 38, a, 4],
            [j * 47, a, 4],
            [j * 47, a, 0],
          ],
          copper,
          2.4 * k,
        );
    }
  }
  return (
    s +
    p.box(-40, -40, 4, 80, 80, 14, 'plate') +
    p.box(-33, -33, 18, 66, 66, 6, kind) +
    p.ring(-25, 24, 24, 3, ink) +
    text(
      cx,
      y - 18,
      name,
      kind === 'teal' ? ice : paper,
      Math.min(23, 82 / Math.max(1, name.length)) * k,
    )
  );
}
function greenhouse() {
  let s = cable(155, 149, 535, 3);
  const p = plane(131, 168);
  s +=
    p.base(121, 117) +
    p.box(-45, -37, 0, 90, 74, 45, 'teal') +
    p.flat(
      [
        [-45, 37, 45],
        [0, 37, 82],
        [45, 37, 45],
      ],
      lake,
      ice,
    ) +
    p.flat(
      [
        [0, 37, 82],
        [0, -37, 82],
        [45, -37, 45],
        [45, 37, 45],
      ],
      '#2b4747',
      ice,
    );
  for (let i = 0; i < 4; i++) {
    const x = -39 + 23 * i;
    s +=
      p.wire(
        [
          [x, 37, 3],
          [x, 37, 40],
        ],
        rim,
      ) +
      p.wire(
        [
          [0, 35 - 23 * i, 82],
          [45, 35 - 23 * i, 45],
          [45, 35 - 23 * i, 0],
        ],
        rim,
      ) +
      p.wire(
        [
          [x + 10, 37, 5],
          [x + 10, 37, 28],
          [x + 14, 37, 32],
        ],
        '#a4b99e',
        1.8,
      ) +
      p.wire(
        [
          [x + 10, 37, 18],
          [x + 2, 37, 24],
        ],
        '#a4b99e',
        2,
      );
  }
  s +=
    p.box(-29, -25, 59, 12, 12, 31, 'wood') +
    p.disc(-23, -19, 90, 11, 6, 'sun') +
    oval(73, 58, 21, 21, '#856433', amber) +
    rep(12, (i) => {
      const a = (i * Math.PI) / 6,
        pt = (r) => [73 + Math.cos(a) * r, 58 + Math.sin(a) * r];
      return line([pt(27), pt(33)], amber);
    });
  s += chip(306, 157, 'h', 'teal', 0.94) + chip(463, 157, 'q', 'brass', 0.94);
  s +=
    line(
      [
        [463, 104],
        [463, 54],
        [306, 54],
        [306, 104],
      ],
      copper,
      1.8,
    ) +
    face(
      [
        [300, 92],
        [306, 104],
        [312, 92],
      ],
      amber,
      amber,
    ) +
    tag(384, 54, 'Errore');
  const q = plane(562, 149);
  s += q.disc(0, 0, 0, 15, 7, 'wood') + q.disc(0, 0, 7, 10, 20, 'sun');
  return (
    s +
    ['A', 'B', 'A', 'A', 'B', 'B', 'A', 'B']
      .map(
        (l, i) =>
          plate(264 + i * 41, 214, 34, 36, l === 'A' ? ice : amber, ink, 4) +
          text(281 + i * 41, 239, l, l === 'A' ? ice : amber, 20),
      )
      .join('')
  );
}
function press() {
  const p = plane(153, 177);
  let s = cable(192, 125, 325, 4) + p.base(151, 160) + p.box(-57, -40, 0, 114, 83, 10, 'wood');
  for (const x of [-52, 39]) s += p.box(x, -10, 10, 14, 21, 89, 'brass');
  s += p.box(-58, -18, 99, 118, 36, 14, 'wood') + p.disc(0, 0, 50, 9, 85, 'brass');
  for (let i = 0; i < 7; i++) s += p.ring(0, 0, 57 + i * 6, 10, 'none', ink, 2);
  s +=
    p.wire(
      [
        [-43, 0, 135],
        [43, 0, 135],
      ],
      amber,
      4,
    ) +
    p.disc(43, 0, 131, 5, 8, 'wood') +
    p.disc(-43, 0, 131, 5, 8, 'wood');
  s +=
    p.box(-35, -29, 40, 70, 58, 10, 'dark') +
    p.box(-33, 0, 11, 66, 61, 3, 'pale') +
    rep(4, (i) =>
      p.wire(
        [
          [-24, 26 + i * 7, 15],
          [20 - (i % 2) * 13, 26 + i * 7, 15],
        ],
        shadow,
        1.6,
      ),
    );
  for (let i = 0; i < 2; i++) {
    const y = 61 + i * 75;
    s += line(
      [
        [321, 125],
        [352, y + 13],
        [416, y + 13],
      ],
      i === 0 ? amber : rim,
      1.75,
    );
    for (let j = 0; j < 6 + (i ? 2 : 0); j++) {
      const x = 412 + j * 23,
        c = i ? 'teal' : 'wood';
      s +=
        face(
          [
            [x, y],
            [x + 8, y - 7],
            [x + 30, y - 7],
            [x + 22, y],
          ],
          i ? rim : '#775d34',
          i ? ice : copper,
        ) +
        face(
          [
            [x + 22, y],
            [x + 30, y - 7],
            [x + 30, y + 22],
            [x + 22, y + 29],
          ],
          ink,
          i ? ice : copper,
        ) +
        plate(x, y, 22, 29, i ? rim : copper, c === 'teal' ? lake : '#2a2111', 0) +
        text(x + 11, y + 21, (i ? 'abbaiano' : 'abbaia')[j], i ? ice : amber, 19);
    }
  }
  const words = ['Il', 'cane', 'del', 'vicino', '?'];
  return (
    s +
    words.map((v, i) => tag([284, 348, 416, 495, 563][i], 226, v, i === 4 ? amber : paper)).join('')
  );
}
function switches() {
  let s = '';
  for (const y of [83, 213])
    for (const dest of [83, 213])
      s += line(
        [
          [125, y],
          [181, y],
          [264, dest],
        ],
        rim,
        1.6,
      );
  for (const [i, y] of [83, 213].entries()) {
    const p = plane(97, y + 5);
    s +=
      line(
        [
          [347, y],
          [393, y],
          [436, 148],
          [548, 148],
        ],
        copper,
        2,
      ) +
      p.base(67, 66) +
      p.box(-21, -21, 0, 42, 42, 10, 'wood') +
      p.disc(0, 0, 10, 12, 7, 'plate') +
      line(
        [
          [97, y - 11],
          [i ? 78 : 116, y - 40],
        ],
        paper,
        5,
      ) +
      dot(i ? 78 : 116, y - 40, 9, i ? amber : ice) +
      text(32, y + 5, i ? 'y' : 'x', paper, 23) +
      chip(306, y + 13, i ? 'y−x' : 'x−y', 'teal', 0.97) +
      tag(304, y + 52, 'ReLU', ice);
  }
  const p = plane(548, 168);
  return (
    s +
    chip(436, 160, '+', 'brass', 0.52) +
    p.base(77, 77) +
    p.disc(0, 0, 0, 19, 15, 'plate') +
    p.disc(0, 0, 15, 13, 16, 'brass') +
    oval(548, 108, 31, 34, '#977334', amber, 2.3) +
    line(
      [
        [537, 133],
        [532, 100],
        [548, 112],
        [564, 100],
        [559, 133],
      ],
      paper,
      2,
    ) +
    rep(5, (i) => {
      const a = (i * Math.PI) / 4;
      return line(
        [
          [548 + 41 * Math.cos(a), 108 - 42 * Math.sin(a)],
          [548 + 52 * Math.cos(a), 108 - 53 * Math.sin(a)],
        ],
        amber,
        2,
      );
    }) +
    tag(540, 240, 'XOR')
  );
}
function railway() {
  let s =
    rep(40, (i) =>
      line(
        [
          [23 + i * 15, 180],
          [33 + i * 15, 201],
        ],
        shadow,
        3,
      ),
    ) +
    line(
      [
        [20, 183],
        [609, 183],
      ],
      copper,
      2,
    ) +
    line(
      [
        [29, 197],
        [618, 197],
      ],
      copper,
      2,
    );
  for (const [i, w] of ['Il', 'cane', 'del', 'vicino'].entries()) {
    const x = 92 + 152 * i,
      p = plane(x, 135);
    s +=
      p.base(76, 75) +
      house(p, -23, -25, 46, 50, 38, 'teal') +
      p.box(-16, -20, 38, 26, 26, 25, 'wood') +
      p.box(-18, -22, 63, 30, 30, 4, 'brass');
    s +=
      oval(x - 8, 84, 8, 8, ink, amber) +
      line(
        [
          [x - 8, 78],
          [x - 8, 84],
          [x - 4, 86],
        ],
        paper,
      );
    s += tag(x, 242, w, ice, [[x, 192]]) + dot(x, 190, 6, amber);
    if (i < 3)
      s += face(
        [
          [x + 63, 184],
          [x + 76, 190],
          [x + 63, 196],
        ],
        amber,
        amber,
      );
  }
  return s;
}
function mask() {
  // Il reticolo della maschera rimane ortogonale.
  const words = ['Il', 'cane', 'del', 'vicino'];
  let s = cable(102, 143, 198, 5);
  for (let i = 0; i < 4; i++) {
    const y = 55 + 52 * i;
    for (let j = 0; j < 4; j++) {
      const x = 295 + j * 79;
      s += plate(
        x,
        y,
        69,
        43,
        i < j ? shadow : j === 1 && i === 3 ? amber : rim,
        i < j ? ink : i === 3 ? '#3b2d16' : lake,
        5,
      );
      if (i < j)
        s += rep(5, (k) =>
          line(
            [
              [x + 5 + 11 * k, y + 35],
              [x + 20 + 11 * k, y + 8],
            ],
            shadow,
            1.5,
          ),
        );
      else s += oval(x + 34, y + 21, 6, 6, i === 3 ? amber : ice);
    }
    s +=
      text(329 + i * 79, 36, words[i], paper, 17) +
      text(246, y + 27, words[i], i === 3 ? amber : paper, 17);
  }
  s += chip(114, 140, 'Q · K', 'teal', 1.14) + tag(113, 233, 'Maschera', ice);
  return s;
}
function decoder() {
  const prediction = inspect(prompt);
  let s = cable(127, 142, 550, 6);
  for (const [i, w] of ['il', 'cane', 'del', 'vicino'].entries())
    s +=
      line(
        [
          [69, 61 + 52 * i],
          [134, 61 + 52 * i],
          [150, 142],
        ],
        rim,
      ) + tag(69, 61 + 52 * i, w, ice);
  for (const x of [234, 398]) {
    const p = plane(x, 166, 0.92);
    s +=
      p.base(99, 99) +
      p.box(-45, -45, 0, 90, 90, 22, 'wood') +
      p.box(-42, -42, 24, 84, 84, 14, 'dark');
    for (let j = 0; j < 2; j++)
      s +=
        p.box(-37 + j * 39, -35, 38, 35, 70, 16, 'cyan') +
        rep(4, (k) =>
          p.wire(
            [
              [-30 + j * 39, -22 + k * 14, 55],
              [-10 + j * 39, -22 + k * 14, 55],
            ],
            ice,
            1.6,
          ),
        );
    s +=
      p.wire(
        [
          [-45, 48, 9],
          [-52, 49, 9],
          [-52, 49, 78],
          [42, 49, 78],
          [42, 49, 55],
        ],
        amber,
        1.65,
      ) + tag(x, 243, 'Blocco ' + (x === 234 ? '1' : '2'));
  }
  const rate = prediction.p[prediction.id];
  return (
    s +
    plate(496, 74, 128, 134, copper, ink) +
    text(560, 102, 'Massimo', paper, 17) +
    text(560, 135, prediction.word, ice, 21) +
    plate(510, 148, 100, 10, shadow, '#211d11', 1) +
    plate(510, 148, 100 * rate, 10, ice, lake, 1) +
    text(560, 188, (100 * rate).toFixed(2).replace('.', ',') + '%', amber, 19)
  );
}
function cache() {
  let s = cable(132, 148, 508, 6);
  for (const j of [0, 1]) {
    const x = j ? 504 : 136,
      p = plane(x, 158, 0.9);
    s += p.base(120, 115);
    for (let i = 0; i < 4; i++) {
      const y = -49 + i * 26;
      s +=
        p.box(-47, y, 0, 94, 12, 9, 'wood') + p.box(-43, y + 4, 9, 86, 4, 61, j ? 'wood' : 'teal');
      s += rep(5, (k) => p.box(-38 + 16 * k, y + 8, 40, 12, 2, 22, 'dark', 0.9));
      s += rep(11, (k) =>
        p.wire(
          [
            [-39 + 7.5 * k, y + 9, 12],
            [-39 + 7.5 * k, y + 9, 18],
          ],
          amber,
          1.6,
        ),
      );
    }
    s += tag(x, 247, j ? 'V · valori' : 'K · chiavi', j ? amber : ice);
  }
  s += chip(320, 162, 'KV', 'brass', 1.1);
  return s + tag(320, 48, 'Cache', paper, [[320, 98]]);
}
function library() {
  const p = plane(171, 193, 0.91);
  let s =
    p.base(180, 126) +
    p.box(-74, -41, 0, 146, 69, 9, 'wood') +
    p.box(-73, -40, 9, 6, 63, 114, 'wood') +
    p.box(64, -40, 9, 6, 63, 114, 'wood');
  for (const h of [9, 66]) {
    s += p.box(-68, -39, h, 132, 62, 4, 'wood');
    for (let i = 0; i < 12; i++) {
      const x = -65 + i * 10.6,
        z = 30 + ((i * 19 + h) % 20);
      s +=
        p.box(x, -15, h + 4, 9, 35, z, ['wood', 'teal', 'brass', 'dark'][i % 4]) +
        p.wire(
          [
            [x + 2, 20, h + z],
            [x + 7, 20, h + z],
          ],
          paper,
          1.3,
        ) +
        p.wire(
          [
            [x + 2, 20, h + 10],
            [x + 7, 20, h + 10],
          ],
          amber,
        );
    }
  }
  s += p.box(-75, -41, 122, 147, 69, 6, 'wood');
  const q = plane(464, 164);
  s +=
    q.base(172, 144) +
    q.box(-56, -55, 0, 115, 113, 9, 'wood') +
    q.box(-53, -52, 9, 109, 107, 6, 'pale');
  for (let i = 0; i < 7; i++)
    s += q.wire(
      [
        [-38, -33 + i * 12, 15],
        [43 - (i % 3) * 8, -33 + i * 12, 15],
      ],
      i === 3 ? '#087583' : shadow,
      i === 3 ? 5 : 2,
    );
  return (
    s +
    line(
      [
        [488, 159],
        [542, 199],
      ],
      copper,
      12,
    ) +
    oval(456, 134, 44, 44, 'none', ink, 8) +
    oval(456, 134, 44, 44, 'none', amber, 4) +
    line(
      [
        [492, 160],
        [543, 201],
      ],
      amber,
      5,
    ) +
    tag(510, 43, 'Fonte', ice, [
      [475, 43],
      [454, 89],
    ])
  );
}
const plates = [
  coast,
  ovens,
  code,
  radio,
  time,
  village,
  greenhouse,
  press,
  switches,
  railway,
  mask,
  decoder,
  cache,
  library,
];
// I due SVG hanno la stessa geometria e gli stessi dati del modello.
const captions = new Map(
  Object.entries({
    'Blocco 1': 'Block 1',
    'Blocco 2': 'Block 2',
    Codifica: 'Encode',
    Errore: 'Error',
    Fonte: 'Source',
    'K · chiavi': 'K · keys',
    'V · valori': 'V · values',
    Maschera: 'Mask',
    Massimo: 'Maximum',
    Ritiro: 'Pickup',
    '97,08%': '97.08%',
  }),
);
function save(file, content) {
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== content)
      throw new Error('Aggiorna la tavola ' + file.pathname);
  } else writeFileSync(file, content);
}
for (const [i, draw] of plates.entries()) {
  const chapter = chapters[i];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="286" viewBox="0 0 640 286" font-family="monospace" stroke-linejoin="round" stroke-linecap="round">\n<title>' +
    chapter.title +
    '</title>\n' +
    '<defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#f2b648" opacity=".09"/></pattern></defs>\n' +
    '<rect width="640" height="286" fill="#0f0d0a"/><rect width="640" height="286" fill="url(#grid)"/>\n' +
    draw().replaceAll('><', '>\n<') +
    '\n</svg>\n';
  const path = chapter.path + '/' + (i ? 'tavola' : 'paesaggio') + '.svg';
  save(new URL('../' + path, import.meta.url), svg);
  const title = readFileSync(
    new URL('../en/' + chapter.path + '/index.html', import.meta.url),
    'utf8',
  ).match(/<title>(.+?) · Ars Inferendi<\/title>/)[1];
  const english = svg
    .replace('<title>' + chapter.title + '</title>', '<title>' + title + '</title>')
    .replace(/>([^<>]+)<\/text>/g, (match, label) =>
      captions.has(label) ? '>' + captions.get(label) + '</text>' : match,
    );
  save(new URL('../en/' + path, import.meta.url), english);
}
