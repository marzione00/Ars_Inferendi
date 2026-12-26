// Plastici delle stazioni di Eidra. Le stesse costruzioni ricorrono nella
// copertina e nei disegni di rete. Le distanze astronomiche sono schematiche.

import {
  plane,
  line,
  oval,
  repeat,
  ice,
  amber,
  ink,
  paper,
  copper,
  sea,
  dim,
  bronze,
} from './incisione.mjs';

export const rim = '#59888b';
export function group(at, body) {
  return `<g transform="${at}">${body}</g>`;
}
export function trace(path, stroke, fill = 'none', width = 1) {
  return `<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
}
export function sky(width, height) {
  return repeat(Math.floor((width * height) / 770), (i) => {
    const x = (29 + i * 167 + 19 * i * i) % width,
      y = (23 + i * 43 + Math.floor(i * i * 1.6)) % height;
    if (i % 19) return oval(x, y, i % 3 ? 0.65 : 1, i % 3 ? 0.65 : 1, i % 5 ? '#695e47' : rim);
    return group(`translate(${x} ${y})`, trace('M-3 0H3M0-3V3', i % 2 ? paper : ice));
  });
}

// Disegno per fasce. Le semiellissi anteriori degli anelli passano sul disco.
export function giant(x, y, r) {
  const ring = (a, b, color, width, front) =>
    trace(`M-${a} 0a${a} ${b} 0 0 ${front ? 0 : 1} ${2 * a} 0`, color, 'none', width);
  const rings = (front) =>
    ring(85, 16, dim, 1, front) +
    ring(92, 19, '#755727', 3.3, front) +
    ring(97, 21, '#b69051', 1, front) +
    ring(103, 23, '#53472c', 2, front) +
    ring(113, 26, copper, 0.7, front);
  return group(
    `translate(${x} ${y}) rotate(-15) scale(${r / 60})`,
    rings(false) +
      oval(0, 0, 60, 60, '#332914', '#bd9754', 1.25) +
      trace('M-53 28A60 60 0 0 1 43-42Q-28-14-26 54A60 60 0 0 1-53 28Z', 'none', '#624521') +
      repeat(15, (i) => {
        const y = 4 * i - 28,
          a = Math.sqrt(60 * 60 - y * y);
        return trace(
          `M${-a} ${y} Q-4 ${y + 15} ${a} ${y}`,
          i % 3 ? '#8b6533' : '#af8a4c',
          'none',
          i % 4 ? 0.7 : 1.75,
        );
      }) +
      oval(0, 0, 60, 60, 'none', '#ceab69', 1.1) +
      rings(true),
  );
}
export function spire(p, x, y, z, h, blue = false) {
  const bright = blue ? 'cyan' : 'brass',
    dark = blue ? 'teal' : 'wood',
    color = blue ? ice : amber;
  let s = p.box(x - 10, y - 10, z, 20, 20, h, dark);
  for (let f = 7; f < h - 6; f += 9) {
    s += p.wire(
      [
        [x - 8, y + 10, z + f],
        [x + 10, y + 10, z + f],
        [x + 10, y - 8, z + f],
      ],
      f % 4 === 0 ? paper : color,
      1.1,
    );
  }
  return (
    s +
    p.box(x - 11, y - 11, z + h, 22, 22, 4, bright) +
    p.disc(x, y, z + h + 4, 7, 5, dark) +
    p.disc(x, y, z + h + 9, 4, 6, bright) +
    p.wire(
      [
        [x, y, z + h + 15],
        [x, y, z + h + 26],
      ],
      color,
      1.3,
    )
  );
}
export function cupola(p, x, y, z, r, blue) {
  const [a, b] = p.at(x, y, z + 4),
    width = p.at(x + r, y - r)[0] - a;
  const c = blue ? ice : amber;
  return (
    p.disc(x, y, z, 1.45 * r, 4, blue ? 'teal' : 'wood') +
    group(
      `translate(${a} ${b}) scale(${width / 20})`,
      trace('M-20 0A20 20 0 0 1 20 0Q0 21-20 0Z', c, blue ? sea : bronze, 1.1) +
        trace('M-20 0Q0-17 20 0M0-20Q-21-3-9 7M0-20Q21-3 9 7M0-20V10', c, 'none', 0.85),
    )
  );
}

function beacon(p) {
  const x = -29,
    y = 32;
  let s = p.disc(x, y, 7, 23, 6, 'teal');
  for (let i = 0; i < 5; i++)
    s += p.disc(x, y, 13 + i * 14, 14 - 1.1 * i, 14, i === 3 ? 'pale' : 'teal');
  s +=
    p.disc(x, y, 83, 20, 5, 'cyan') +
    p.disc(x, y, 88, 10, 15, 'sun') +
    p.disc(x, y, 103, 14, 4, 'teal');
  for (let j = 0; j < 3; j++)
    s += p.wire(
      [
        [x + 5 * j, y - 6 + 5 * j, 91],
        [x + 5 * j, y - 6 + 5 * j, 104],
      ],
      ink,
      1.6,
    );
  return (
    s +
    p.disc(x, y, 107, 6, 10, 'cyan') +
    p.wire(
      [
        [x, y, 117],
        [x, y, 140],
      ],
      ice,
      1.5,
    ) +
    p.ring(x, y, 122, 13, 'none', ice, 1) +
    p.ring(x, y, 126, 7, 'none', ice, 1)
  );
}

function port() {
  const p = plane(160, 188);
  let s =
    p.base(170, 154, 'teal', 0) +
    repeat(44, (i) => {
      const [x, y] = p.at(-79 + ((31 * i) % 155), -72 + ((i * 79) % 140));
      return line(
        [
          [x - 4, y],
          [x + 4 + (i % 7), y],
        ],
        i % 4 ? rim : '#8fafab',
        1,
      );
    });
  s +=
    p.box(-79, -68, 0, 66, 139, 7, 'teal') +
    p.box(-13, -12, 0, 77, 13, 5, 'dark') +
    p.box(-13, -57, 0, 50, 43, 5, 'teal');
  s +=
    spire(p, -61, -50, 7, 50, true) +
    spire(p, -36, -46, 7, 79, true) +
    spire(p, -65, -9, 7, 30, true) +
    cupola(p, 7, -34, 5, 14, true) +
    beacon(p);
  s += repeat(9, (i) =>
    p.wire(
      [
        [-8 + i * 8, -11, 5],
        [-8 + i * 8, 0, 5],
      ],
      copper,
      0.95,
    ),
  );
  // Due aliscafi all’ormeggio, sotto le passerelle della città.
  for (const [x, y] of [
    [145, 226],
    [202, 197],
  ]) {
    s += group(
      `translate(${x} ${y}) rotate(-16)`,
      trace('M-27 4L-8-4 23-3 14 4 2 7Z', ice, '#1b3b40', 1.3) +
        trace('M-17 0L-4-10H11L16-3Z', ice, sea) +
        trace('M-6-4H11M-22 8H19', paper),
    );
  }
  s += repeat(24, (i) => {
    const x = 27 + ((i * 47) % 221),
      y = 23 + ((i * 31) % 82);
    return line(
      [
        [x, y],
        [x - 4, y + 11],
      ],
      rim,
      1,
    );
  });
  return s;
}
function citadel() {
  const p = plane(480, 188);
  let s =
    p.base(170, 154, 'wood', 0) +
    p.box(-70, -64, 0, 126, 120, 12, 'plate') +
    p.box(-60, -55, 12, 100, 95, 11, 'wood') +
    p.disc(-10, -8, 23, 43, 6, 'brass');
  s += spire(p, -43, -34, 24, 73) + spire(p, -14, -32, 26, 103) + spire(p, 16, -32, 24, 70);
  s +=
    p.disc(-15, 0, 29, 26, 40, 'wood') +
    repeat(5, (i) => p.ring(-15, 0, 33 + 7 * i, 26, 'none', amber, 1.1)) +
    cupola(p, -15, 0, 69, 18, false) +
    spire(p, -38, 24, 23, 42) +
    spire(p, 22, 12, 23, 58);
  s +=
    p.box(-18, 37, 12, 33, 27, 11, 'plate') +
    repeat(7, (i) => p.box(-14, 38 + 5 * i, 0, 26, 5, 23 - 3 * i, 'wood'));
  s += cupola(p, 49, -35, 12, 11, false) + cupola(p, 47, 38, 12, 9, false);
  for (const x of [-66, -44, 34]) s += p.box(x, 65, 0, 16, 9, 10, 'brass');
  return s;
}

export function eidraCover() {
  return (
    sky(640, 158) +
    giant(327, 57, 51) +
    oval(576, 57, 15, 15, bronze, amber) +
    oval(580, 55, 11, 11, ink) +
    trace('M18 146Q290-54 622 142', dim) +
    port() +
    citadel()
  );
}
