// Convenzione di Ars Programmandi. Assi x e y a 30°, quota z verso l'alto.
// Le funzioni pure servono sia al browser sia al generatore delle tavole.
export const cos30 = Math.sqrt(3) / 2;
const n = (v) => Math.round(v * 10) / 10;
export const repeat = (size, fn) => Array.from({ length: size }, (_, i) => fn(i)).join('');
export const d = (points) =>
  points.map(([x, y], i) => (i ? 'L' : 'M') + n(x) + ' ' + n(y)).join('');
export const line = (p, c = '#8f6b2f', w = 1.3, extra = '') =>
  '<path d="' + d(p) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" ' + extra + '/>';
export const face = (p, fill, edge = '#8f6b2f', w = 1.2) =>
  '<path d="' + d(p) + 'Z" fill="' + fill + '" stroke="' + edge + '" stroke-width="' + w + '"/>';
export const oval = (x, y, rx, ry, c, edge = 'none', w = 1) =>
  '<ellipse cx="' +
  n(x) +
  '" cy="' +
  n(y) +
  '" rx="' +
  n(rx) +
  '" ry="' +
  n(ry) +
  '" fill="' +
  c +
  '" stroke="' +
  edge +
  '" stroke-width="' +
  w +
  '"/>';
export const escape = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export const text = (x, y, str, color = '#ece3cf', size = 18, attr = '') =>
  '<text x="' +
  n(x) +
  '" y="' +
  n(y) +
  '" text-anchor="middle" fill="' +
  color +
  '" font-size="' +
  size +
  '" ' +
  attr +
  '>' +
  escape(str) +
  '</text>';
export function plate(x, y, w, h, edge, fill, cut = 7) {
  return face(
    [
      [x, y],
      [x + w - cut, y],
      [x + w, y + cut],
      [x + w, y + h],
      [x + cut, y + h],
      [x, y + h - cut],
    ],
    fill,
    edge,
    1.35,
  );
}
// Piano superiore, fianco sinistro, fianco destro e bordo. La tavola resta
// scura anche nella versione chiara, come i simboli del laboratorio.
export const copper = '#a37a33',
  amber = '#e0b461',
  ice = '#7ac6cf',
  paper = '#e0d6bc',
  ink = '#100e0b';
const faces = {
  board: ['#17150f', '#0b0a07', '#100e09', '#96733b'],
  dark: ['#231e14', '#100e08', '#18150f', '#715a31'],
  wood: ['#453820', '#211b10', '#332913', '#b38b45'],
  brass: ['#805f29', '#392b17', '#56401e', '#d2a653'],
  sun: ['#c69c53', '#654a1e', '#90703b', '#e0ba72'],
  plate: ['#30281a', '#17130c', '#211c12', '#a37a33'],
  teal: ['#1d3a40', '#0f2024', '#142a2f', '#50848b'],
  cyan: ['#39666b', '#152c2e', '#254749', '#76c5cc'],
  pale: ['#c6b995', '#796444', '#9c8966', '#e1cea2'],
  plum: ['#543449', '#28141f', '#3b2334', '#a86b81'],
};
export function plane(ox, oy, k = 1) {
  const at = (x, y, z = 0) => [ox + (x - y) * cos30 * k, oy + ((x + y) * 0.5 - z) * k];
  const points = (p) => p.map((a) => at(...a));
  const flat = (p, ...args) => face(points(p), ...args);
  const wire = (p, ...args) => line(points(p), ...args);
  function box(x, y, z, w, l, h, tone = 'plate', sw = 1.2) {
    const [top, left, right, edge] = faces[tone] || tone;
    const a = x + w,
      b = y + l,
      H = z + h;
    return (
      flat(
        [
          [x, b, H],
          [a, b, H],
          [a, b, z],
          [x, b, z],
        ],
        left,
        edge,
        sw,
      ) +
      flat(
        [
          [a, y, H],
          [a, b, H],
          [a, b, z],
          [a, y, z],
        ],
        right,
        edge,
        sw,
      ) +
      flat(
        [
          [x, y, H],
          [a, y, H],
          [a, b, H],
          [x, b, H],
        ],
        top,
        edge,
        sw,
      )
    );
  }
  const ring = (x, y, z, r, fill, edge = copper, w = 1.2) =>
    oval(...at(x, y, z), r * 1.225 * k, r * 0.707 * k, fill, edge, w);
  function disc(x, y, z, r, h, tone = 'wood') {
    const [top, left, , edge] = faces[tone];
    const [X, Y] = at(x, y, z + h),
      a = r * 1.225 * k,
      b = r * 0.707 * k;
    return (
      '<path fill="' +
      left +
      '" stroke="' +
      edge +
      '" stroke-width="1.2" d="M' +
      n(X - a) +
      ' ' +
      n(Y) +
      'v' +
      n(h * k) +
      'a' +
      n(a) +
      ' ' +
      n(b) +
      ' 0 0 0 ' +
      n(2 * a) +
      ' 0v-' +
      n(h * k) +
      'Z"/>' +
      ring(x, y, z + h, r, top, edge)
    );
  }
  // Incisioni sulle facce. I valori da confrontare restano orizzontali.
  function mark(x, y, z, str, color = paper, size = 15, side = 'left') {
    const [px, py] = at(x, y, z);
    const m =
      side === 'top' ? '.866 .5 -.866 .5' : side === 'right' ? '.866 -.5 0 1' : '.866 .5 0 1';
    return text(
      0,
      size * 0.32,
      str,
      color,
      size,
      'transform="matrix(' + m + ' ' + n(px) + ' ' + n(py) + ')"',
    );
  }
  function base(w, l, tone = 'board', step = 20) {
    let s = box(-w / 2, -l / 2, -9, w, l, 9, tone, 1.4);
    if (step) {
      for (let x = step - w / 2; x < w / 2; x += step)
        s += wire(
          [
            [x, -l / 2],
            [x, l / 2],
          ],
          '#b6904b',
          0.65,
          'opacity=".21"',
        );
      for (let y = step - l / 2; y < l / 2; y += step)
        s += wire(
          [
            [-w / 2, y],
            [w / 2, y],
          ],
          '#b6904b',
          0.65,
          'opacity=".21"',
        );
    }
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        s += ring((w / 2 - 9) * i, (l / 2 - 9) * j, 0, 3.2, ink, '#705a32', 1);
    return s;
  }
  return { at, flat, wire, box, ring, disc, mark, base };
}
// Rilievo obliquo sottile per gli indicatori numerici. La faccia utile
// resta sul piano dello schermo, senza deformare le quantità.
export function tile3(x, y, w, h, edge, fill, r = 5) {
  const v = r * 0.58;
  return (
    face(
      [
        [x, y],
        [x + r, y - v],
        [x + w + r, y - v],
        [x + w, y],
      ],
      'var(--raised)',
      edge,
      1.15,
    ) +
    face(
      [
        [x + w, y],
        [x + w + r, y - v],
        [x + w + r, y + h - v],
        [x + w, y + h],
      ],
      'var(--deep)',
      edge,
      1.15,
    ) +
    face(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
      fill,
      edge,
      1.45,
    )
  );
}

// Fronte degli otto cassetti in proiezione obliqua. L'apertura trasla
// il frontalino e scopre il ripiano solo alla fine della ricerca.
export function drawers(lo, hi) {
  let s = tile3(48, 29, 422, 132, 'var(--line-2)', 'var(--deep)', 27);
  let open = '';
  for (let i = 1; i <= 8; i++) {
    const x = 55 + ((i - 1) % 4) * 103,
      y = i <= 4 ? 36 : 97,
      visible = lo <= i && i <= hi;
    const c = visible ? 'var(--gold)' : 'var(--line-3)';
    const selected = visible && lo === hi;
    const front = (X, Y) =>
      tile3(X, Y, 97, 56, c, visible ? 'var(--gold-bg)' : 'var(--surface)', 3) +
      line(
        [
          [X + 33, Y + 12],
          [X + 63, Y + 12],
        ],
        c,
        4,
      ) +
      text(X + 48, Y + 44, i, visible ? 'var(--ink)' : 'var(--muted)', 24);
    if (!selected) {
      s += front(x, y);
      continue;
    }
    const edge = 'var(--cyan)';
    open +=
      face(
        [
          [x, y],
          [x + 97, y],
          [x + 59, y + 28],
          [x - 38, y + 28],
        ],
        'var(--cyan-bg)',
        edge,
        1.5,
      ) +
      face(
        [
          [x + 59, y + 28],
          [x + 97, y],
          [x + 97, y + 56],
          [x + 59, y + 84],
        ],
        'var(--cyan-bg)',
        edge,
        1.5,
      ) +
      oval(x + 10, y + 13, 8, 6, 'none', edge, 3) +
      line(
        [
          [x + 18, y + 13],
          [x + 52, y + 13],
          [x + 49, y + 18],
        ],
        edge,
        3,
      ) +
      line(
        [
          [x + 42, y + 13],
          [x + 39, y + 18],
        ],
        edge,
        3,
      ) +
      front(x - 38, y + 28);
  }
  return s + open;
}
