// Figure del quaderno sulla visione.
import { random } from '../../assets/percorso/decoder.js';
import {
  ice,
  amber,
  paper,
  dim,
  t,
  line,
  rect,
  label,
  node,
  figure,
  dash,
  rust,
  faint,
  decimal,
  axes,
  curve,
  cell,
  arrow,
  link,
} from './tratti.mjs';

const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const normal = (rand) => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

// Campo recettivo a tre strisce. La risposta è la somma pesata della luce, zero se negativa.
export function answer(degrees) {
  const a = (degrees * Math.PI) / 180;
  let on = 0,
    all = 0;
  for (let i = -150; i <= 150; i++)
    for (let j = -150; j <= 150; j++) {
      const x = i / 150,
        y = j / 150;
      if (x * x + y * y > 1) continue;
      const weight = Math.abs(x) <= 0.2 ? 1 : Math.abs(x) <= 0.6 ? -0.5 : 0;
      if (weight > 0) all += weight;
      if (Math.abs(x * Math.cos(a) - y * Math.sin(a)) <= 0.2) on += weight;
    }
  return Math.max(0, on / all);
}
function tuned() {
  const X = (a) => 330 + 2.55 * a,
    Y = (v) => 196 - 160 * v;
  const field = (tilt) => {
    const [cx, cy, r] = [84, tilt === null ? 80 : 178, 40];
    const wide = (x) => Math.sqrt(r * r - x * x);
    return (
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#161511" stroke="${dim}" stroke-width="1.4"/>` +
      [-16, 0, 16]
        .map(
          (x) =>
            rect(
              cx + x - 8,
              cy - wide(Math.abs(x) + 6),
              16,
              2 * wide(Math.abs(x) + 6),
              x ? '#563f21' : '#214047',
              x ? amber : ice,
            ) + label(cx + x, cy + 6, x ? '−' : '+', x ? amber : ice, 18),
        )
        .join('')
    );
  };
  return (
    field(null) +
    [0, 45, 90]
      .map((a, i) => {
        const cx = 40 + 44 * i,
          cy = 176,
          d = (a * Math.PI) / 180,
          s = 18;
        return (
          `<circle cx="${cx}" cy="${cy}" r="19" fill="none" stroke="${faint}" stroke-width="1.4"/>` +
          line(
            [
              [cx - s * Math.sin(d), cy + s * Math.cos(d)],
              [cx + s * Math.sin(d), cy - s * Math.cos(d)],
            ],
            paper,
            4,
          ) +
          label(cx, 220, a + '°', dim, 15)
        );
      })
      .join('') +
    axes(X(-45), 196, 380, 176) +
    curve(
      series(136, (i) => {
        const a = i - 45;
        return [X(a), Y(answer(a))];
      }),
      ice,
    ) +
    [0, 45, 90].map((a) => node(X(a), Y(answer(a)), a > 0, 7)).join('') +
    [-45, 0, 45, 90].map((a) => label(X(a), 222, decimal(a) + '°', paper, 16)).join('') +
    [0, 1].map((v) => label(X(-45) - 20, Y(v) + 6, v, paper, 16)).join('')
  );
}
export const ship = [
  '................',
  '......##........',
  '......##..#.....',
  '....########....',
  '....########....',
  '.##############.',
  '..############..',
  '...##########...',
  '................',
].map((r) => [...r].map((c) => Number(c === '#')));
export const across = ship.map((r) => r.slice(1).map((v, i) => Math.abs(v - r[i])));
export const down = ship.slice(1).map((r, j) => r.map((v, i) => Math.abs(v - ship[j][i])));
function hull() {
  const draw = (data, x, tone) =>
    data
      .map((r, j) =>
        r
          .map((v, i) =>
            rect(
              x + 12.4 * i,
              48 + 15 * j,
              11,
              13.5,
              v ? tone[0] : '#161511',
              v ? tone[1] : '#2d281c',
            ),
          )
          .join(''),
      )
      .join('');
  return (
    draw(ship, 34, ['#3c3626', paper]) +
    draw(across, 268, ['#214047', ice]) +
    draw(down, 494, ['#563f21', amber]) +
    label(133, 222, t('Lo scafo', 'The hull'), paper, 17) +
    label(361, 222, t('Da una colonna all’altra', 'From column to column'), ice, 17) +
    label(593, 222, t('Da una riga all’altra', 'From row to row'), amber, 17)
  );
}
// Due pesi condivisi da cinque posizioni, corretti sul quadrato dell'errore medio.
export function tune(steps, w = [0.3, 0.2], eta = 0.5) {
  const path = [w];
  for (let s = 0; s < steps; s++) {
    const g = [0, 0];
    for (let e = 1; e <= 5; e++)
      for (let j = 0; j < 5; j++) {
        const x = [Number(j >= e), Number(j + 1 >= e)];
        const error = w[0] * x[0] + w[1] * x[1] - Number(j === e - 1);
        x.forEach((v, i) => (g[i] += (2 * error * v) / 25));
      }
    w = w.map((v, i) => v - eta * g[i]);
    path.push(w);
  }
  return path;
}
function learned() {
  const path = tune(60),
    X = (s) => 110 + 7.6 * s,
    Y = (v) => 116 - 82 * v;
  return (
    axes(110, 206, 470, 188) +
    line(
      [
        [110, Y(0)],
        [570, Y(0)],
      ],
      faint,
      1.4,
    ) +
    [-1, 1]
      .map((v) =>
        line(
          [
            [110, Y(v)],
            [570, Y(v)],
          ],
          faint,
          1.6,
          dash,
        ),
      )
      .join('') +
    [0, 1]
      .map((i) =>
        curve(
          path.map((w, s) => [X(s), Y(w[i])]),
          i ? ice : amber,
        ),
      )
      .join('') +
    label(640, Y(path[60][1]) + 4, t('Destra', 'Right'), ice, 17) +
    label(640, Y(path[60][0]) + 6, t('Sinistra', 'Left'), amber, 17) +
    [0, 20, 40, 60].map((s) => label(X(s), 230, s, paper, 16)).join('') +
    [-1, 0, 1].map((v) => label(80, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
function places() {
  return (
    [1, 3, 5]
      .map((edge, r) => {
        const y = 34 + 62 * r;
        const x = series(6, (i) => Number(i >= edge)),
          u = x.slice(1).map((v, i) => v - x[i]);
        return (
          x.map((v, i) => cell(44 + 36 * i, y, 33, 40, v, v ? 1 : 0, 17)).join('') +
          link(270, 300, y + 20) +
          u.map((v, i) => cell(314 + 36 * i, y, 33, 40, v, v ? 2 : 3, 17)).join('') +
          link(504, 534, y + 20) +
          cell(554, y, 60, 40, Math.max(...u), 2, 19)
        );
      })
      .join('') +
    label(152, 232, t('Fotocellule', 'Photocells'), ice, 16) +
    label(402, 232, t('Risposte', 'Responses'), amber, 16) +
    label(584, 232, t('Massimo', 'Maximum'), amber, 16)
  );
}
function pyramid() {
  const X = (i) => 90 + 30 * i,
    rows = [
      [204, 17, 1],
      [138, 15, 3],
      [72, 13, 5],
      [26, 11, 7],
    ];
  const seen = (r, i) => Math.abs(i - 8) <= 3 - r;
  return (
    rows
      .slice(1)
      .map(([y], r) =>
        series(17, (i) =>
          seen(r + 1, i)
            ? [-1, 0, 1]
                .map((d) =>
                  line(
                    [
                      [X(i), y + 8],
                      [X(i + d), rows[r][0] - 8],
                    ],
                    faint,
                    1.4,
                  ),
                )
                .join('')
            : '',
        ).join(''),
      )
      .join('') +
    rows
      .map(
        ([y, n], r) =>
          series(17, (i) => (i >= r && i < 17 - r ? node(X(i), y, seen(r, i), 7) : '')).join('') +
          label(640, y + 6, [t('Ingressi', 'Inputs'), '3', '5', '7'][r], r ? ice : paper, 18),
      )
      .join('')
  );
}
// Regressione di sin 3x con reti di otto unità. Un vettore piatto per tutti i pesi, passo di Adam.
export function train(layers, skip, seed, { n = 6, m = 16, steps = 200, eta = 0.003 } = {}) {
  const rand = random(seed),
    size = n * n + n;
  const p = new Float64Array(3 * n + layers * size);
  for (let i = 0; i < n; i++) {
    p[i] = 1.5 * normal(rand);
    p[n + i] = normal(rand);
    p[2 * n + i] = normal(rand) / Math.sqrt(n);
  }
  for (let l = 0; l < layers; l++)
    for (let i = 0; i < n * n; i++) p[3 * n + l * size + i] = normal(rand) / Math.sqrt(n);
  const g = new Float64Array(p.length),
    first = new Float64Array(p.length),
    second = new Float64Array(p.length);
  const h = new Float64Array((layers + 1) * n),
    z = new Float64Array(layers * n),
    back = new Float64Array(n),
    q = new Float64Array(n);
  let loss = 0;
  for (let s = 1; s <= steps; s++) {
    g.fill(0);
    loss = 0;
    for (let k = 0; k < m; k++) {
      const x = -1 + (2 * k) / (m - 1);
      for (let i = 0; i < n; i++) h[i] = Math.tanh(p[i] * x + p[n + i]);
      for (let l = 0; l < layers; l++) {
        const o = 3 * n + l * size;
        for (let i = 0; i < n; i++) {
          let a = p[o + n * n + i];
          for (let j = 0; j < n; j++) a += p[o + i * n + j] * h[l * n + j];
          const v = (z[l * n + i] = Math.tanh(a));
          h[(l + 1) * n + i] = skip ? h[l * n + i] + v : v;
        }
      }
      let y = 0;
      for (let i = 0; i < n; i++) y += p[2 * n + i] * h[layers * n + i];
      const e = y - Math.sin(3 * x);
      loss += (e * e) / m;
      for (let i = 0; i < n; i++) {
        q[i] = (2 * e * p[2 * n + i]) / m;
        g[2 * n + i] += (2 * e * h[layers * n + i]) / m;
      }
      for (let l = layers - 1; l >= 0; l--) {
        const o = 3 * n + l * size;
        back.fill(0);
        for (let i = 0; i < n; i++) {
          const d = q[i] * (1 - z[l * n + i] ** 2);
          g[o + n * n + i] += d;
          for (let j = 0; j < n; j++) {
            g[o + i * n + j] += d * h[l * n + j];
            back[j] += d * p[o + i * n + j];
          }
        }
        for (let i = 0; i < n; i++) q[i] = skip ? q[i] + back[i] : back[i];
      }
      for (let i = 0; i < n; i++) {
        const d = q[i] * (1 - h[i] ** 2);
        g[i] += d * x;
        g[n + i] += d;
      }
    }
    const a = 1 - 0.9 ** s,
      b = 1 - 0.999 ** s;
    for (let i = 0; i < p.length; i++) {
      first[i] = 0.9 * first[i] + 0.1 * g[i];
      second[i] = 0.999 * second[i] + 0.001 * g[i] * g[i];
      p[i] -= (eta * (first[i] / a)) / (Math.sqrt(second[i] / b) + 1e-8);
    }
  }
  return loss;
}
export const depths = [2, 5, 10, 20, 40];
let trials;
export const towers = () =>
  (trials ??= [false, true].map((skip) =>
    depths.map((l) => series(15, (s) => train(l, skip, s + 1)).sort((a, b) => a - b)[7]),
  ));
function tower() {
  const X = (i) => 130 + 105 * i,
    Y = (v) => 30 + (170 * (-Math.log10(v) - 0.5)) / 3.4;
  const [plain, short] = towers();
  return (
    axes(104, 206, 470, 190) +
    [plain, short]
      .map(
        (row, k) =>
          curve(
            row.map((v, i) => [X(i), Y(v)]),
            k ? ice : amber,
          ) + row.map((v, i) => node(X(i), Y(v), k === 1, 6)).join(''),
      )
      .join('') +
    label(640, Y(plain[4]) + 6, t('In fila', 'In a row'), amber, 17) +
    label(640, Y(short[4]) + 2, t('Con la via diretta', 'With the direct way'), ice, 15) +
    depths.map((l, i) => label(X(i), 230, l, paper, 16)).join('') +
    [0.1, 0.01, 0.001].map((v) => label(66, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
// Reti casuali larghe trentadue unità. Quanto resta dell'errore risalendo gli strati.
export function climb(skip, { layers = 40, n = 32, runs = 40, seed = 2015 } = {}) {
  const rand = random(seed),
    scale = skip ? 1 / Math.sqrt(layers) : 1;
  const log = new Array(layers + 1).fill(0);
  for (let r = 0; r < runs; r++) {
    let x = series(n, () => normal(rand));
    const nets = [];
    for (let l = 0; l < layers; l++) {
      const w = series(n, () => series(n, () => normal(rand) / Math.sqrt(n)));
      const v = w.map((row) => Math.tanh(row.reduce((s, a, j) => s + a * x[j], 0)));
      nets.push([w, v.map((a) => scale * (1 - a * a))]);
      x = v.map((a, i) => (skip ? x[i] + scale * a : a));
    }
    let g = series(n, () => normal(rand));
    const start = Math.hypot(...g);
    for (let l = layers - 1; l >= 0; l--) {
      const [w, d] = nets[l],
        back = new Array(n).fill(0);
      g.forEach((v, i) => w[i].forEach((a, j) => (back[j] += v * d[i] * a)));
      g = skip ? g.map((v, i) => v + back[i]) : back;
      log[layers - l] += Math.log10(Math.hypot(...g) / start) / runs;
    }
  }
  return log.map((v) => 10 ** v);
}
function way() {
  const box = (x, y, s, tone) => cell(x, y, 76, 44, s, tone, 18);
  return (
    box(60, 103, 'x', 1) +
    box(286, 150, 'F(x)', 2) +
    box(560, 103, 'x + F', 1) +
    line(
      [
        [136, 125],
        [200, 125],
        [200, 58],
        [450, 58],
        [450, 112],
      ],
      ice,
      2.6,
    ) +
    line(
      [
        [200, 125],
        [200, 172],
        [286, 172],
      ],
      amber,
      2,
    ) +
    line(
      [
        [362, 172],
        [450, 172],
        [450, 138],
      ],
      amber,
      2,
    ) +
    `<circle cx="450" cy="125" r="13" fill="#214047" stroke="${ice}" stroke-width="1.8"/>` +
    label(450, 132, '+', ice, 20) +
    arrow(463, 125, 556, 125, ice, 2.4) +
    label(325, 46, t('La copia passa intatta', 'The copy passes intact'), ice, 17) +
    label(
      325,
      226,
      t('Il ramo calcola la correzione', 'The branch calculates the correction'),
      amber,
      17,
    )
  );
}
// Diciassette posizioni possibili dello scafo su sedici fotocellule.
export const poses = series(17, (k) => series(16, (i) => Number(i >= k)));
export const spectrum = (() => {
  const n = 16,
    mean = series(n, (i) => poses.reduce((s, r) => s + r[i], 0) / poses.length);
  let C = series(n, (i) =>
    series(
      n,
      (j) => poses.reduce((s, r) => s + (r[i] - mean[i]) * (r[j] - mean[j]), 0) / poses.length,
    ),
  );
  const total = C.reduce((s, r, i) => s + r[i], 0),
    left = [1];
  for (let k = 0; k < 8; k++) {
    let v = series(n, (i) => Math.sin(1 + i * (k + 1))),
      size = 0;
    for (let s = 0; s < 2000; s++) {
      const w = C.map((r) => r.reduce((a, c, j) => a + c * v[j], 0));
      size = Math.hypot(...w);
      v = w.map((a) => a / size);
    }
    C = C.map((r, i) => r.map((c, j) => c - size * v[i] * v[j]));
    left.push(left.at(-1) - size / total);
  }
  return left;
})();
function berth() {
  const X = (k) => 330 + 34 * k,
    Y = (v) => 200 - 170 * v;
  return (
    [3, 8, 13]
      .map((k, r) =>
        poses[k]
          .map((v, i) =>
            rect(36 + 13.5 * i, 46 + 54 * r, 12, 32, v ? '#214047' : '#161511', v ? ice : faint),
          )
          .join(''),
      )
      .join('') +
    axes(312, 200, 320, 184) +
    spectrum.map((v, k) => rect(X(k) - 11, Y(v), 22, 200 - Y(v), '#563f21', amber)).join('') +
    line(
      [
        [312, Y(0) - 1.5],
        [632, Y(0) - 1.5],
      ],
      ice,
      3,
    ) +
    spectrum.map((_, k) => label(X(k), 226, k, paper, 16)).join('') +
    [0, 0.5, 1].map((v) => label(282, Y(v) + 6, 100 * v + '%', paper, 15)).join('') +
    label(676, 226, t('Numeri', 'Numbers'), dim, 14) +
    label(144, 226, t('Tre posizioni', 'Three positions'), dim, 16)
  );
}
function bottleneck() {
  const X = (x) => 60 + 26 * x + 60,
    Y = (y) => 208 - 22 * y;
  return (
    axes(X(0), Y(0), 230, 186) +
    line(
      [
        [X(0), Y(0)],
        [X(8), Y(8)],
      ],
      amber,
      2.6,
    ) +
    [
      [2, 6],
      [6, 2],
      [2, 2],
      [7, 6],
    ]
      .map(([a, b]) => {
        const m = (a + b) / 2;
        return (
          line(
            [
              [X(a), Y(b)],
              [X(m), Y(m)],
            ],
            rust,
            2,
            dash,
          ) +
          node(X(m), Y(m), false, 6) +
          node(X(a), Y(b), true, 7)
        );
      })
      .join('') +
    label(X(2) - 34, Y(6) - 8, '2, 6', ice, 16) +
    label(X(6) + 34, Y(2) + 6, '6, 2', ice, 16) +
    cell(420, 52, 70, 42, '2, 6', 1, 18) +
    cell(420, 132, 70, 42, '6, 2', 1, 18) +
    line(
      [
        [490, 73],
        [540, 108],
      ],
      dim,
      2,
    ) +
    line(
      [
        [490, 153],
        [540, 118],
      ],
      dim,
      2,
    ) +
    cell(542, 92, 46, 42, '4', 2, 20) +
    link(592, 622, 113) +
    cell(626, 92, 66, 42, '4, 4', 1, 18) +
    label(565, 226, t('Un numero solo', 'A single number'), amber, 16)
  );
}

export const gazes = {
  fessura: figure(
    t(
      'La risposta di un campo recettivo a una barra è massima quando è verticale ed è quasi nulla quando è obliqua od orizzontale.',
      'The response of a receptive field to a bar is largest when it is vertical and almost zero when it is oblique or horizontal.',
    ),
    t(
      'Un campo con una striscia che eccita fra due che inibiscono, e la risposta calcolata per una barra che ruota attorno al centro. Quando la barra attraversa anche le strisce laterali la somma quasi si annulla.',
      'A field with one exciting strip between two inhibiting ones, and the response calculated for a bar turning around the centre. When the bar crosses the side strips too the sum almost vanishes.',
    ),
    tuned,
  ),
  carena: figure(
    t(
      'Una nave su una griglia, i suoi bordi verticali e i suoi bordi orizzontali.',
      'A ship on a grid, its vertical edges and its horizontal edges.',
    ),
    t(
      'Una nave su nove righe di sedici fotocellule, e le celle nelle quali un filtro di due soli pesi trova una differenza. In azzurro i bordi verticali, in ambra quelli orizzontali.',
      'A ship on nine rows of sixteen photocells, and the cells in which a filter with only two weights finds a difference. In blue the vertical edges, in amber the horizontal ones.',
    ),
    hull,
  ),
  apprendista: figure(
    t(
      'I due pesi condivisi partono da 0,3 e 0,2 e arrivano vicino a −1 e a +1.',
      'The two shared weights start from 0.3 and 0.2 and arrive close to −1 and +1.',
    ),
    t(
      'I due pesi del filtro durante sessanta correzioni. Gli esempi indicano soltanto dove si trovi il bordo. Il filtro delle differenze si forma da solo.',
      'The two weights of the filter during sixty corrections. The examples state only where the edge lies. The difference filter forms by itself.',
    ),
    learned,
  ),
  posti: figure(
    t(
      'Tre posizioni del bordo accendono tre risposte diverse, e il massimo vale sempre uno.',
      'Three positions of the edge light three different responses, and the maximum is always one.',
    ),
    t(
      'Il bordo si sposta e la risposta lo segue. Il massimo delle cinque risposte vale uno in tutti i casi, e dice che un bordo c’è senza dire dove.',
      'The edge moves and the response follows it. The maximum of the five responses is one in every case, and says that there is an edge without saying where.',
    ),
    places,
  ),
  vista: figure(
    t(
      'Un’unità del terzo strato dipende da sette ingressi vicini.',
      'A unit in the third layer depends on seven neighbouring inputs.',
    ),
    t(
      'Con filtri larghi tre celle, un’unità del primo strato vede tre ingressi, una del secondo cinque, una del terzo sette. In azzurro tutto ciò da cui dipende quella in alto al centro.',
      'With filters three cells wide, a unit of the first layer sees three inputs, one of the second five, one of the third seven. In blue everything on which the top central one depends.',
    ),
    pyramid,
  ),
  torre: figure(
    t(
      'Il costo delle reti in fila è minimo a cinque strati e poi cresce. Con la via diretta diminuisce sempre.',
      'The cost of the networks in a row is least at five layers and then grows. With the direct way it always decreases.',
    ),
    t(
      'Il costo sugli esempi dopo duecento correzioni, mediana di quindici partenze, secondo il numero degli strati. Le reti devono riprodurre una curva su sedici punti. La scala verticale è logaritmica.',
      'The cost on the examples after two hundred corrections, median of fifteen starts, by the number of layers. The networks must reproduce a curve on sixteen points. The vertical scale is logarithmic.',
    ),
    tower,
  ),
  scorciatoia: figure(
    t(
      'L’ingresso si divide in una copia e in un ramo che calcola la correzione. Le due parti si sommano.',
      'The input is divided into a copy and a branch that calculates the correction. The two parts are added.',
    ),
    t(
      'Un blocco residuo. Se la correzione è nulla l’uscita è uguale all’ingresso, e uno strato in più non può fare danno.',
      'A residual block. If the correction is zero the output equals the input, and one more layer can do no harm.',
    ),
    way,
  ),
  strozzatura: figure(
    t(
      'Le coppie (2, 6) e (6, 2) ricevono lo stesso codice 4 e sono ricostruite come (4, 4).',
      'The pairs (2, 6) and (6, 2) receive the same code 4 and are rebuilt as (4, 4).',
    ),
    t(
      'Due letture riassunte dalla loro media cadono sulla diagonale. Le coppie (2, 6) e (6, 2) hanno la stessa ombra, e nessun decodificatore le può distinguere.',
      'Two readings summed up by their mean fall on the diagonal. The pairs (2, 6) and (6, 2) have the same shadow, and no decoder can tell them apart.',
    ),
    bottleneck,
  ),
  attracco: figure(
    t(
      'Con le componenti principali un numero lascia perduto quasi il 40% della varianza. La posizione da sola non perde nulla.',
      'With the principal components one number leaves almost 40% of the variance lost. The position alone loses nothing.',
    ),
    t(
      'La parte di varianza perduta ricostruendo le diciassette immagini possibili con le prime componenti principali. In azzurro ciò che perde un codice formato dal solo numero di celle in ombra, cioè nulla.',
      'The share of variance lost when the seventeen possible images are rebuilt with the first principal components. In blue what is lost by a code made of the number of shaded cells alone, that is nothing.',
    ),
    berth,
  ),
};
