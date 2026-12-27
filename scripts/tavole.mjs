// Esegui "npm run tavole" per ricostruire le copertine. Nessuna libreria esterna.
import { relayCover } from './figure/vesper.mjs';
import { eidraCover } from './figure/eidra.mjs';
import { isEnglish } from '../assets/i18n/locale.js';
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
// Anemometro del faro e dieci schede di una sera di forza quattro.
function windGauge() {
  const p = plane(162, 198),
    q = plane(478, 166);
  let s =
    p.base(150, 134) +
    q.base(176, 150) +
    p.box(-26, -26, 0, 52, 52, 13, 'wood') +
    p.disc(0, 0, 13, 9, 88, 'brass') +
    p.disc(0, 0, 101, 13, 8, 'plate');
  const [cx, cy] = p.at(0, 0, 124);
  for (const [dx, dy] of [
    [-62, 9],
    [31, 26],
    [36, -25],
  ])
    s +=
      line(
        [
          [cx, cy],
          [cx + dx, cy + dy],
        ],
        amber,
        3,
      ) +
      oval(cx + dx, cy + dy, 14, 11, '#214045', ice, 2) +
      oval(cx + dx - 3, cy + dy - 2, 7, 5, ink, ice, 1.2);
  s += dot(cx, cy, 6, amber);
  for (const [y, w] of [
    [47, 74],
    [72, 96],
    [97, 66],
  ])
    s +=
      '<path fill="none" stroke="' +
      rim +
      '" stroke-width="2" d="M' +
      (250 - w / 4) +
      ' ' +
      y +
      'q' +
      w / 4 +
      ' -13 ' +
      w / 2 +
      ' 0t' +
      w / 2 +
      ' 0"/>';
  s += q.box(-74, -46, 0, 148, 92, 12, 'wood');
  for (let i = 0; i < 10; i++) {
    const x = -66 + (i % 5) * 27,
      y = i < 5 ? -38 : 6,
      lost = i === 3 || i === 4;
    s +=
      q.box(x, y, 12, 22, 32, 7, lost ? 'brass' : 'cyan') +
      [9, 16, 23]
        .map((v) =>
          q.wire(
            [
              [x + 5, y + v, 19.5],
              [x + (lost && v === 16 ? 10 : 17), y + v, 19.5],
            ],
            lost ? ink : paper,
            1.7,
          ),
        )
        .join('');
  }
  return s;
}
// Il fascio con i nomi passa per il cancelletto, l'altro sta sulla scala delle temperature.
function twoBundles() {
  const p = plane(166, 158),
    q = plane(464, 150);
  let s = p.base(214, 92) + p.box(-98, -20, 0, 196, 40, 10, 'wood');
  for (let i = 0; i < 8; i++) {
    const x = -92 + i * 21 + (i > 2 ? 14 : 0);
    if (i === 3)
      s += p.wire(
        [
          [x - 9, -26, 10],
          [x - 9, -26, 62],
          [x - 9, 26, 62],
          [x - 9, 26, 10],
        ],
        paper,
        3,
      );
    s += p.box(x, -13, 10, 6, 26, 32, i < 3 || i === 4 ? 'brass' : 'cyan');
  }
  s += q.base(214, 92) + q.box(-98, -20, 0, 196, 40, 10, 'plate');
  for (let v = 0; v <= 10; v++)
    s += q.wire(
      [
        [-90 + 18 * v, 8, 10.5],
        [-90 + 18 * v, v % 5 ? 14 : 19, 10.5],
      ],
      paper,
      1.4,
    );
  for (const v of [1, 2, 3, 6, 9, 10])
    s += q.box(-93 + 18 * v, -15, 10, 6, 20, 26, v < 4 ? 'brass' : 'cyan');
  for (const [v, c] of [
    [2, amber],
    [25 / 3, ice],
  ]) {
    const [x, y] = q.at(-90 + 18 * v, -5, 46);
    s += face(
      [
        [x, y],
        [x - 10, y - 18],
        [x + 10, y - 18],
      ],
      ink,
      c,
      2.4,
    );
  }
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
// Il faro misura la luce e la invia a due stadi. In basso una striscia di esercizio.
function lighthouse() {
  let s = cable(155, 149, 535, 3);
  const p = plane(131, 176);
  s +=
    p.base(121, 117) +
    p.disc(0, 0, 0, 30, 9, 'wood') +
    p.disc(0, 0, 9, 21, 62, 'plate') +
    p.disc(0, 0, 71, 28, 5, 'wood') +
    p.disc(0, 0, 76, 14, 25, 'sun') +
    p.disc(0, 0, 101, 20, 6, 'brass') +
    p.box(30, 14, 0, 24, 24, 16, 'teal') +
    p.disc(42, 26, 16, 7, 5, 'cyan') +
    oval(42, 48, 15, 15, '#856433', amber) +
    rep(12, (i) => {
      const a = (i * Math.PI) / 6,
        pt = (r) => [42 + Math.cos(a) * r, 48 + Math.sin(a) * r];
      return line([pt(20), pt(25)], amber);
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
    ['0', '0', '1', '0', '1', '0', '0', '1']
      .map(
        (l, i) =>
          plate(264 + i * 41, 214, 34, 36, l === '1' ? amber : ice, ink, 4) +
          text(281 + i * 41, 239, l, l === '1' ? amber : ice, 20),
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
// Il molo a forma di T, con i due depositi e la casa del registro.
function wharf() {
  const p = plane(366, 186, 0.95);
  const wave = (x, y) =>
    line(
      range(9, 7).map((v, i) => [x + v, y + (i % 2 ? 4 : 0)]),
      rim,
      1.2,
    );
  let s =
    [
      [96, 60],
      [190, 38],
      [560, 118],
      [236, 238],
      [330, 256],
      [420, 268],
    ]
      .map((at) => wave(...at))
      .join('') +
    p.box(-118, -118, -9, 40, 236, 9, 'wood') +
    p.box(-78, -20, -9, 150, 40, 9, 'wood');
  for (let i = 0; i < 11; i++)
    s += p.wire(
      [
        [-118, -108 + 21.6 * i, 0],
        [-78, -108 + 21.6 * i, 0],
      ],
      shadow,
    );
  for (let i = 0; i < 7; i++)
    s += p.wire(
      [
        [-62 + 21.6 * i, -20, 0],
        [-62 + 21.6 * i, 20, 0],
      ],
      shadow,
    );
  s +=
    house(p, -126, -150, 48, 46, 36, 'teal') +
    p.disc(-98, 0, 0, 9, 4, 'brass') +
    p.disc(-98, 0, 4, 5, 20, 'cyan') +
    house(p, -126, 104, 48, 46, 36, 'teal') +
    p.box(78, -24, -9, 52, 48, 9, 'board') +
    p.box(84, -18, 0, 40, 36, 22, 'wood') +
    p.box(88, -14, 22, 32, 28, 4, 'pale') +
    rep(4, (i) =>
      p.wire(
        [
          [92, -8 + 6 * i, 27],
          [115 - (i % 2) * 7, -8 + 6 * i, 27],
        ],
        i === 1 ? '#087583' : shadow,
        i === 1 ? 3 : 1.6,
      ),
    );
  return (
    s +
    tag(508, 72, 'Levante', ice, [[432, 81]]) +
    tag(112, 240, 'Ponente', ice, [[162, 204]]) +
    tag(556, 218, 'Registro', amber, [[494, 228]])
  );
}
// La cisterna in sezione, con il galleggiante legato alla valvola, e il registro delle letture.
function cistern() {
  const p = plane(232, 186, 0.78),
    q = plane(490, 176, 0.92);
  const water = ['#2c5a60', '#17373b', '#1f474c', ice];
  let s =
    p.box(-84, -84, -8, 168, 168, 8, 'board') +
    p.box(-84, -84, 0, 168, 9, 96, 'wood') +
    p.box(-84, -84, 0, 9, 168, 96, 'wood') +
    p.box(-75, -75, 0, 150, 150, 50, water) +
    p.wire(
      [
        [-75, 75, 66],
        [-75, -75, 66],
        [75, -75, 66],
      ],
      amber,
      1.6,
      'stroke-dasharray="5 4"',
    );
  for (let i = 0; i < 4; i++)
    s += p.wire(
      [
        [-58 + 34 * i, 58, 50],
        [-44 + 34 * i, 44, 50],
      ],
      '#4f8d93',
      1.2,
    );
  s +=
    p.disc(4, 4, 48, 20, 10, 'brass') +
    p.wire(
      [
        [4, 4, 58],
        [4, -46, 122],
        [4, -92, 122],
      ],
      paper,
      3,
    ) +
    p.box(-14, -128, 106, 36, 36, 30, 'brass') +
    p.box(-120, -119, 112, 106, 18, 16, 'teal') +
    p.disc(4, -110, 136, 11, 5, 'cyan');
  s +=
    q.box(-62, -56, -8, 124, 112, 8, 'wood') +
    q.box(-54, -48, 0, 108, 96, 6, 'pale') +
    q.wire(
      [
        [0, -48, 6],
        [0, 48, 6],
      ],
      '#8d7449',
      2,
    );
  [22, -8, 14, -26, 6, 18, -12, 9].forEach((v, i) => {
    const y = -40 + 11 * i;
    s +=
      q.wire(
        [
          [-46, y, 7],
          [-10, y, 7],
        ],
        '#6b5836',
        1.5,
      ) +
      q.wire(
        [
          [28, y, 7],
          [28 + v * 0.8, y, 7],
        ],
        v > 0 ? '#087583' : '#8a4f1c',
        4,
      );
  });
  return (
    s +
    tag(432, 46, 'Valvola', amber, [[326, 54]]) +
    tag(84, 222, 'Segno', amber, [[131, 135]]) +
    tag(500, 256, 'Registro', ice, [[492, 214]])
  );
}
// La tenda del genio. Dietro restano le urne, davanti scorre il nastro dei segni.
function curtain() {
  const p = plane(330, 168, 0.8);
  const cloth = ['#5a3a24', '#6d4a2b'];
  let s =
    p.box(-178, -96, -8, 356, 178, 8, 'board') +
    p.disc(-104, -62, 0, 27, 52, 'teal') +
    p.ring(-104, -62, 52, 22, ink, rim) +
    p.disc(-12, -62, 0, 27, 52, 'wood') +
    p.ring(-12, -62, 52, 22, ink, copper) +
    p.disc(80, -62, 0, 27, 52, 'teal') +
    p.ring(80, -62, 52, 22, ink, rim);
  for (const [x, on] of [
    [-110, 0],
    [-98, 1],
    [-18, 1],
    [-4, 1],
    [74, 0],
    [88, 0],
  ])
    s += oval(...p.at(x, -62, 56), 6.5, 6.5, on ? '#805f29' : '#39666b', on ? amber : ice, 1.3);
  for (let i = 0; i < 14; i++) {
    const x = -160 + 22 * i,
      y = i % 2 ? 6 : 0;
    s += p.flat(
      [
        [x, y, 92],
        [x + 22, 6 - y, 92],
        [x + 22, 6 - y, 24 + 10 * (i % 3)],
        [x, y, 24 + 10 * ((i + 2) % 3)],
      ],
      cloth[i % 2],
      '#a37a33',
      1,
    );
  }
  s += p.wire(
    [
      [-168, 3, 95],
      [156, 3, 95],
    ],
    amber,
    4,
  );
  s += p.box(-160, 44, 0, 320, 26, 8, 'pale');
  [...'0010111000'].forEach((mark, i) => {
    s += p.disc(-142 + 31 * i, 57, 8, 8, 8, mark === '1' ? 'brass' : 'cyan');
  });
  return s + tag(512, 58, 'Stati', amber, [[437, 122]]) + tag(534, 214, 'Segni', ice, [[396, 230]]);
}
// La navetta fra Mneme e il faro. Dove mancano le letture l'ovale dell'incertezza si allarga.
function course() {
  const p = plane(330, 162, 0.95);
  const at = (u) => [118 + 372 * u, 78 + 118 * u - 60 * u * (1 - u)];
  let s =
    p.box(58, -96, -8, 128, 128, 8, 'board') +
    p.disc(122, -32, 0, 44, 10, 'teal') +
    p.disc(122, -32, 10, 17, 58, 'pale') +
    p.disc(122, -32, 68, 21, 5, 'wood') +
    p.disc(122, -32, 73, 11, 15, 'sun') +
    p.disc(122, -32, 88, 15, 4, 'brass');
  s +=
    oval(92, 66, 46, 46, '#1d3a40', rim, 1.6) +
    oval(92, 66, 66, 17, 'none', amber, 2.2) +
    oval(78, 54, 7, 7, '#142a2f', rim, 1) +
    oval(104, 82, 5, 5, '#142a2f', rim, 1);
  s += line(
    Array.from({ length: 31 }, (_, i) => at(0.12 + 0.024 * i)),
    copper,
    1.6,
    'stroke-dasharray="6 5"',
  );
  [0.18, 0.28, 0.38, 0.48].forEach((u, i) => {
    const [x, y] = at(u);
    s +=
      oval(x, y, 9, 6, '#142a2f', ice, 1.4) + dot(x + [6, -8, 5, -4][i], y + [-9, 8, 7, -8][i], 4);
  });
  [
    [0.59, 17, 11],
    [0.72, 30, 18],
  ].forEach(([u, a, b]) => {
    const [x, y] = at(u);
    s += '<g fill-opacity=".45">' + oval(x, y, a, b, '#39666b', ice, 1.6) + '</g>';
  });
  const [x, y] = at(0.72);
  s +=
    face(
      [
        [x - 15, y - 9],
        [x + 15, y + 5],
        [x - 6, y + 11],
        [x - 5, y + 2],
      ],
      '#c6b995',
      paper,
    ) +
    line(
      [
        [x - 5, y + 2],
        [x + 15, y + 5],
      ],
      '#796444',
      1.4,
    );
  return (
    s +
    tag(92, 150, 'Mneme', ice, [[92, 113]]) +
    tag(250, 218, 'Letture', amber, [[218, 111]]) +
    tag(544, 44, 'Approdo', amber, [[465, 106]])
  );
}
const plates = {
  informazione: eidraCover,
  inferenza: relayCover,
  compressione: code,
  comunicazione: radio,
  apprendimento: windGauge,
  strutture: twoBundles,
  serie: cistern,
  catena: curtain,
  rotta: course,
  generazione: lighthouse,
  testo: press,
  strati: switches,
  memoria: railway,
  transformer: mask,
  gpt: decoder,
  scala: cache,
  assistente: library,
  curiosita: wharf,
};
// I due SVG hanno la stessa geometria e gli stessi dati del modello.
const captions = new Map(
  Object.entries({
    'Blocco 1': 'Block 1',
    'Blocco 2': 'Block 2',
    Codifica: 'Encode',
    Errore: 'Error',
    Fonte: 'Source',
    Levante: 'East',
    Ponente: 'West',
    Registro: 'Register',
    'K · chiavi': 'K · keys',
    'V · valori': 'V · values',
    Maschera: 'Mask',
    Massimo: 'Maximum',
    Ritiro: 'Pickup',
    Valvola: 'Valve',
    Segno: 'Mark',
    Stati: 'States',
    Segni: 'Marks',
    Letture: 'Readings',
    Approdo: 'Landing',
    '97,08%': '97.08%',
  }),
);
export function chapterCover(chapter) {
  const draw = plates[chapter.path];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="286" viewBox="0 0 640 286" font-family="monospace" stroke-linejoin="round" stroke-linecap="round">\n<title>' +
    chapter.title +
    '</title>\n' +
    '<defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#f2b648" opacity=".09"/></pattern></defs>\n' +
    '<rect width="640" height="286" fill="#0f0d0a"/><rect width="640" height="286" fill="url(#grid)"/>\n' +
    draw().replaceAll('><', '>\n<') +
    '\n</svg>\n';
  return isEnglish
    ? svg.replace(/>([^<>]+)<\/text>/g, (match, label) =>
        captions.has(label) ? '>' + captions.get(label) + '</text>' : match,
      )
    : svg;
}
