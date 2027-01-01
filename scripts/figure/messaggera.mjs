// Figure di «curiosita». Le curve usano le funzioni del laboratorio.
import { chapters } from '../../assets/indice.js';
import {
  belief,
  confidence,
  dates,
  day,
  limit,
  room,
  seep,
  stoves,
  wasted,
} from '../../assets/percorso/curiosita.js';
import {
  ice,
  green,
  paper,
  ink,
  sea,
  moss,
  dim,
  t,
  line,
  oval,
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
} from './tratti.mjs';
import { range } from '../../assets/common/numeri.js';

const bird = (x, y, k = 1, c = ice) =>
  line(
    [
      [x - 26 * k, y - 10 * k],
      [x - 10 * k, y - 2 * k],
      [x, y + 5 * k],
      [x + 10 * k, y - 2 * k],
      [x + 26 * k, y - 10 * k],
    ],
    c,
    2.6,
  ) + oval(x, y + 3 * k, 5 * k, 7 * k, sea, c, 1.8);
const mouse = (x, y, c = green) =>
  oval(x, y, 9, 6, moss, c, 1.8) +
  line(
    [
      [x + 9, y],
      [x + 18, y - 4],
      [x + 24, y + 1],
    ],
    c,
    1.6,
  );
const grass = (x) =>
  line(
    [
      [x - 5, 196],
      [x - 7, 184],
    ],
    faint,
    1.6,
  ) +
  line(
    [
      [x, 196],
      [x, 181],
    ],
    faint,
    1.6,
  ) +
  line(
    [
      [x + 5, 196],
      [x + 8, 185],
    ],
    faint,
    1.6,
  );
function owl() {
  const field = (x) =>
    line(
      [
        [x, 196],
        [x + 290, 196],
      ],
      dim,
      1.6,
    ) + range(9, (i) => grass(x + 20 + 32 * i)).join('');
  return (
    field(46) +
    field(384) +
    bird(84, 104) +
    curve(
      [
        [104, 116],
        [196, 180],
      ],
      rust,
      2,
      dash,
    ) +
    line(
      [
        [189, 169],
        [203, 189],
      ],
      rust,
      2.4,
    ) +
    line(
      [
        [203, 169],
        [189, 189],
      ],
      rust,
      2.4,
    ) +
    mouse(292, 188) +
    label(190, 226, t('Subito sul campo', 'Straight at the field'), rust, 17) +
    bird(424, 104, 0.8, dim) +
    arrow(440, 92, 516, 58, ice) +
    bird(546, 48) +
    curve(
      [
        [546, 62],
        [470, 194],
      ],
      ice,
      1.2,
      dash,
    ) +
    curve(
      [
        [546, 62],
        [664, 194],
      ],
      ice,
      1.2,
      dash,
    ) +
    arrow(558, 66, 618, 176, green) +
    mouse(630, 188) +
    label(528, 226, t('Prima in alto', 'First up high'), ice, 17)
  );
}

function valley() {
  const X = (q) => 110 + 500 * q,
    Y = (c) => 196 - 52 * c;
  return (
    axes(110, 196, 520, 176) +
    line(
      [
        [110, Y(1)],
        [620, Y(1)],
      ],
      dim,
      1.4,
      dash,
    ) +
    curve(
      range(101, (i) => [X(i / 100), Y(belief(i / 100).total)]),
      ice,
    ) +
    [0.5, 0.75, 1]
      .map(
        (q) =>
          node(X(q), Y(belief(q).total), q !== 0.75, 7) +
          label(
            X(q) - (q === 1 ? 6 : 0),
            Y(belief(q).total) - 16,
            decimal(Number(belief(q).total.toFixed(3))),
            q === 0.75 ? green : ice,
            17,
          ),
      )
      .join('') +
    [0, 1, 2, 3].map((c) => label(84, Y(c) + 6, c, paper, 16)).join('') +
    [0, 0.5, 0.75, 1].map((q) => label(X(q), 222, decimal(q), paper, 16)).join('') +
    label(222, Y(1) + 24, t('Sorpresa, 1 bit', 'Surprise, 1 bit'), dim, 17) +
    label(660, 222, 'q', dim, 18) +
    label(136, 34, 'F', dim, 18)
  );
}

function gauge(x, y, wet) {
  const a = wet ? -0.62 : 0.62;
  return (
    oval(x, y, 46, 46, ink, dim, 1.8) +
    range(9, (i) => {
      const k = Math.PI * (0.85 + (i * 1.3) / 8);
      return line(
        [36, 42].map((r) => [x + r * Math.cos(k), y + r * Math.sin(k)]),
        i < 4 ? ice : green,
        1.6,
      );
    }).join('') +
    line(
      [
        [x, y],
        [x + 34 * Math.sin(a), y - 34 * Math.cos(a)],
      ],
      wet ? ice : green,
      3,
    ) +
    oval(x, y, 4, 4, paper)
  );
}
const flame = (x, y) =>
  line(
    [
      [x, y],
      [x - 9, y - 12],
      [x - 3, y - 20],
      [x, y - 32],
      [x + 9, y - 18],
      [x + 8, y - 8],
      [x, y],
    ],
    green,
    2.2,
  );
function stove() {
  return (
    gauge(150, 96, true) +
    label(150, 172, t('Umido', 'Damp'), ice, 18) +
    label(150, 206, '3 bit'.replace('bit', t('bit', 'bits')), paper, 20) +
    arrow(224, 96, 296, 96) +
    rect(322, 70, 76, 86, moss, green) +
    rect(336, 104, 48, 34, ink, green) +
    flame(360, 137) +
    line(
      [
        [380, 70],
        [380, 34],
        [398, 34],
      ],
      green,
      5,
    ) +
    label(360, 192, t('Stufa', 'Stove'), green, 18) +
    arrow(424, 96, 496, 96) +
    gauge(570, 96, false) +
    label(570, 172, t('Asciutto', 'Dry'), green, 18) +
    label(570, 206, t('0,193 bit', '0.193 bits'), paper, 20)
  );
}

function wall() {
  const box = (x, y, w, h, s, tone, size) => cell(x, y, w, h, s, tone, size);
  return (
    line(
      [
        [268, 34],
        [268, 200],
      ],
      green,
      1.6,
      dash,
    ) +
    line(
      [
        [486, 34],
        [486, 200],
      ],
      green,
      1.6,
      dash,
    ) +
    box(56, 92, 134, 52, t('Aria', 'Air'), 1, 20) +
    box(302, 46, 150, 48, t('Igrometro', 'Hygrometer'), 2, 18) +
    box(302, 142, 150, 48, t('Stufa', 'Stove'), 2, 18) +
    box(536, 92, 134, 52, t('Quaderno', 'Notebook'), 1, 20) +
    arrow(194, 106, 296, 74, ice) +
    arrow(456, 74, 552, 90, ice) +
    arrow(552, 148, 458, 166, green) +
    arrow(298, 166, 194, 134, green) +
    label(123, 226, 'X', dim, 18) +
    label(377, 226, 'S, A', green, 18) +
    label(603, 226, 'M', dim, 18)
  );
}

// Due serie di mattine, una per regola. Il seme è scelto perché le due medie cadano vicino a quelle
// di regime, e la didascalia lo dichiara.
export function diary(dries, length = 56) {
  let seed = 1940,
    damp = false;
  return range(length, () => {
    seed = (seed * 48271) % 2147483647;
    damp = seed / 2147483647 < (damp ? 1 - dries : seep);
    return damp;
  });
}
function vigil() {
  const strip = (y, dries, name, c) => {
    const days = diary(dries);
    return (
      label(360, y - 12, name, c, 17) +
      days
        .map((damp, i) =>
          rect(
            52 + 11 * i,
            damp ? y : y + 24,
            8,
            damp ? 40 : 16,
            damp ? sea : ink,
            damp ? ice : faint,
          ),
        )
        .join('') +
      label(
        360,
        y + 60,
        days.filter(Boolean).length + t(' mattine umide su 56', ' damp mornings out of 56'),
        paper,
        16,
      )
    );
  };
  return (
    strip(44, stoves[0], t('Stufa spenta', 'Stove unlit'), ice) +
    strip(152, stoves[2], t('Stufa sempre pronta', 'Stove always ready'), green)
  );
}

function regimes() {
  const names = [t('Spenta', 'Unlit'), t('4 volte su 7', '4 times in 7'), t('Sempre', 'Always')];
  return (
    stoves
      .map((dries, i) => {
        const { variety, distance, mean } = room(dries),
          y = 34 + 54 * i,
          k = 250;
        return (
          label(108, y + 25, names[i], paper, 17) +
          rect(190, y, k * variety, 36, sea, ice) +
          (distance > 1e-9 ? rect(190 + k * variety, y, k * distance, 36, moss, green) : '') +
          label(190 + k * mean + 40, y + 25, decimal(Number(mean.toFixed(3))), paper, 18)
        );
      })
      .join('') +
    rect(232, 206, 16, 16, sea, ice) +
    label(294, 220, t('Entropia', 'Entropy'), ice, 16) +
    rect(400, 206, 16, 16, moss, green) +
    label(464, 220, t('Distanza', 'Distance'), green, 16)
  );
}

const hut = (x, y, w, h, on) =>
  rect(x - w / 2, y - h, w, h, on ? sea : ink, on ? ice : dim) +
  line(
    [
      [x - w / 2 - 8, y - h],
      [x, y - h - 26],
      [x + w / 2 + 8, y - h],
    ],
    on ? ice : dim,
    2,
  ) +
  rect(x - 9, y - 28, 18, 28, moss, green);
function quays() {
  return (
    line(
      [
        [170, 92],
        [550, 92],
      ],
      dim,
      7,
    ) +
    line(
      [
        [360, 92],
        [360, 178],
      ],
      dim,
      7,
    ) +
    hut(128, 112, 86, 48, true) +
    hut(592, 112, 86, 48, true) +
    rect(320, 176, 80, 44, moss, green) +
    range(3, (i) =>
      line(
        [
          [334, 188 + 10 * i],
          [386, 188 + 10 * i],
        ],
        green,
        1.6,
      ),
    ).join('') +
    node(360, 92, true, 11) +
    label(128, 146, t('Ponente', 'West'), ice, 18) +
    label(592, 146, t('Levante', 'East'), ice, 18) +
    label(474, 206, t('Registro', 'Register'), green, 18) +
    label(360, 62, t('Partenza', 'Start'), paper, 17) +
    range(5, (i) =>
      line(
        range(9, (j) => [60 + 26 * i + 6 * j, 206 + (j % 2 ? 4 : 0) + 7 * (i % 2)]),
        faint,
        1.2,
      ),
    ).join('')
  );
}

function stages() {
  const names = [t('Levante', 'East'), t('Registro', 'Register')],
    keys = ['levante', 'registro'];
  const block = (x, b, title) =>
    label(x + 150, 34, title, paper, 18) +
    keys
      .map((key, i) => {
        const { information, preference } = day(key, b),
          y = 62 + 66 * i,
          k = 32;
        return (
          label(x + 34, y + 27, names[i], i ? green : ice, 16) +
          rect(x + 84, y, k * information, 40, sea, ice) +
          (preference ? rect(x + 84 + k * information, y, k * preference, 40, moss, green) : '') +
          label(
            x + 84 + k * (information + preference) + 34,
            y + 27,
            decimal(Number((information + preference).toFixed(3))),
            paper,
            18,
          )
        );
      })
      .join('');
  return (
    block(30, 0.5, 'b = 1/2') +
    block(376, 0.9, 'b = ' + decimal(0.9)) +
    rect(196, 206, 16, 16, sea, ice) +
    label(278, 220, t('Informazione', 'Information'), ice, 16) +
    rect(400, 206, 16, 16, moss, green) +
    label(474, 220, t('Preferenza', 'Preference'), green, 16)
  );
}

function threeQuarters() {
  const X = (b) => 110 + 1000 * (b - 0.5),
    Y = (v) => 196 - 27 * v;
  return (
    axes(110, 196, 520, 176) +
    curve(
      [
        [X(0.5), Y(0)],
        [X(1), Y(6)],
      ],
      ice,
    ) +
    curve(
      [
        [X(0.5), Y(3)],
        [X(1), Y(3)],
      ],
      green,
    ) +
    line(
      [
        [X(limit), Y(3)],
        [X(limit), 196],
      ],
      dim,
      1.4,
      dash,
    ) +
    node(X(limit), Y(3), false, 7) +
    [0, 3, 6].map((v) => label(82, Y(v) + 6, v, paper, 16)).join('') +
    [0.5, 0.75, 1].map((b) => label(X(b), 222, decimal(b), paper, 16)).join('') +
    label(230, Y(3) - 12, t('Prima il registro', 'Register first'), green, 17) +
    label(452, 60, t('Dritti a levante', 'Straight east'), ice, 17) +
    label(660, 222, 'b', dim, 18)
  );
}

const pip = (x, y) => oval(x, y, 4.5, 4.5, paper);
function dice() {
  const k = 26;
  const bar = (y, name, gain, loss) =>
    label(286, y + 23, name, paper, 17) +
    (gain ? rect(356, y, k * gain, 34, sea, ice) : '') +
    (loss ? rect(356 + k * gain, y, k * loss, 34, ink, rust) : '');
  return (
    rect(74, 62, 92, 92, moss, green) +
    pip(98, 86) +
    pip(142, 86) +
    pip(120, 108) +
    pip(98, 130) +
    pip(142, 130) +
    label(120, 192, t('Sei facce', 'Six faces'), dim, 16) +
    bar(44, t('Dado', 'Die'), 0, Math.log2(6)) +
    bar(98, t('Registro', 'Register'), 1, 0) +
    bar(152, t('Almanacco', 'Almanac'), dates, 0) +
    label(356 + k * Math.log2(6) + 40, 67, t('2,585', '2.585'), rust, 17) +
    label(356 + k + 22, 121, '1', ice, 17) +
    label(356 + k * dates + 40, 175, t('4,907', '4.907'), ice, 17) +
    rect(330, 210, 14, 14, sea, ice) +
    label(400, 223, t('Imparati', 'Learned'), ice, 16) +
    rect(484, 210, 14, 14, ink, rust) +
    label(556, 223, t('Ambiguità', 'Ambiguity'), rust, 16)
  );
}

function detour() {
  const X = (u) => 110 + 78 * u,
    Y = (v) => 196 - 21 * v;
  return (
    axes(110, 196, 520, 176) +
    curve(
      [
        [X(0), Y(1)],
        [X(6.4), Y(7.4)],
      ],
      green,
    ) +
    curve(
      [
        [X(0), Y(dates + 1)],
        [X(6.4), Y(dates + 1)],
      ],
      ice,
    ) +
    line(
      [
        [X(dates), Y(dates + 1)],
        [X(dates), 196],
      ],
      dim,
      1.4,
      dash,
    ) +
    node(X(dates), Y(dates + 1), false, 7) +
    node(X(3), Y(4), false, 6) +
    node(X(3), Y(dates + 1), true, 6) +
    [0, 4].map((v) => label(82, Y(v) + 6, v, paper, 16)).join('') +
    label(72, Y(dates + 1) + 6, t('5,907', '5.907'), ice, 16) +
    [0, 3].map((u) => label(X(u), 222, u, paper, 16)).join('') +
    label(X(dates), 222, t('4,907', '4.907'), paper, 16) +
    label(224, Y(dates + 1) - 14, t('Almanacco', 'Almanac'), ice, 17) +
    label(256, 172, t('Registro', 'Register'), green, 17) +
    label(660, 222, 'u', dim, 18)
  );
}

function mornings() {
  const n = 32,
    k = wasted(n),
    X = (i) => 96 + 11.4 * i,
    Y = (b) => 196 - 380 * (b - 0.45);
  const path = [
    ...range(n + 1, (i) => confidence(i)),
    ...range(k + 8, (i) => confidence(n, i + 1)),
  ];
  return (
    axes(96, 196, 540, 176) +
    line(
      [
        [96, Y(limit)],
        [636, Y(limit)],
      ],
      green,
      1.4,
      dash,
    ) +
    curve(
      path.map((b, i) => [X(i), Y(b)]),
      ice,
    ) +
    line(
      [
        [X(n), Y(confidence(n))],
        [X(n), 196],
      ],
      dim,
      1.4,
      dash,
    ) +
    node(X(16), Y(confidence(16)), false, 6) +
    node(X(n), Y(confidence(n)), true, 6) +
    node(X(n + k), Y(confidence(n, k)), false, 6) +
    [
      [0.5, t('0,5', '0.5')],
      [0.75, t('0,75', '0.75')],
    ]
      .map(([b, s]) => label(68, Y(b) + 6, s, paper, 16))
      .join('') +
    [0, 16, 32, n + k].map((i) => label(X(i), 222, i, paper, 16)).join('') +
    label(188, Y(limit) - 14, t('Va dritta', 'Goes straight'), green, 16) +
    label(330, 172, t('Consulta il registro', 'Consults the register'), ice, 16) +
    label(X(n) + 60, 36, t('I nastri si spostano', 'The tapes move'), dim, 16)
  );
}

function stubborn() {
  const list = [0, 8, 16, 24, 32, 40, 48, 64],
    Y = (v) => 192 - 9 * v;
  return (
    line(
      [
        [92, 192],
        [648, 192],
      ],
      dim,
      1.4,
    ) +
    list
      .map((n, i) => {
        const v = wasted(n),
          x = 112 + 66 * i;
        return (
          (v ? rect(x, Y(v), 40, 9 * v, moss, green) : '') +
          label(x + 20, Y(v) - 10, v, v ? green : dim, 18) +
          label(x + 20, 218, n, paper, 16)
        );
      })
      .join('') +
    label(230, 44, t('Viaggi a vuoto', 'Wasted journeys'), green, 17)
  );
}

function backwards() {
  const scale = (y, name, home, page, pick) =>
    label(104, y + 26, name, paper, 17) +
    cell(188, y, 172, 40, t('Casa ', 'Home ') + home, pick === 0 ? 1 : 0, 18) +
    cell(376, y, 172, 40, t('Pagina ', 'Page ') + page, pick === 1 ? 2 : 0, 18) +
    label(626, y + 26, pick ? t('Esce', 'Goes out') : t('Resta', 'Stays'), pick ? green : ice, 18);
  return (
    label(274, 40, t('Bit per tappa', 'Bits per stage'), dim, 16) +
    label(462, 40, t('Bit per pagina', 'Bits per page'), dim, 16) +
    scale(62, t('Messaggera', 'Messenger'), 0, 3, 1) +
    scale(126, t('Copista', 'Copyist'), 3, 3, 0) +
    label(360, 214, t('2 · 3 = 6 contro 1 + 3 = 4', '2 · 3 = 6 against 1 + 3 = 4'), ice, 18)
  );
}

function ring() {
  const numberOf = (path) => {
    const index = chapters.findIndex((entry) => entry.path === path);
    if (index < 0) throw new Error('Capitolo assente · ' + path);
    return String(index + 1).padStart(2, '0');
  };
  const names = [
      [t('Pioggia', 'Rain'), numberOf('informazione')],
      [t('Codice', 'Code'), numberOf('compressione')],
      [t('Retta', 'Line'), numberOf('apprendimento')],
      [t('Verbo', 'Verb'), numberOf('gpt')],
      [t('Viaggio', 'Journey'), numberOf('curiosita')],
    ],
    X = (i) => 104 + 128 * i;
  return (
    line(
      [
        [X(4), 134],
        [X(4), 206],
        [X(0), 206],
        [X(0), 134],
      ],
      green,
      2,
      dash,
    ) +
    line(
      [
        [X(0) - 6, 148],
        [X(0), 136],
        [X(0) + 6, 148],
      ],
      green,
      2,
    ) +
    names
      .map(
        ([name, n], i) =>
          (i ? arrow(X(i - 1) + 32, 104, X(i) - 34, 104) : '') +
          oval(X(i), 104, 28, 28, i === 4 ? moss : sea, i === 4 ? green : ice, 2) +
          label(X(i), 111, n, i === 4 ? green : ice, 20) +
          label(X(i), 60, name, paper, 17),
      )
      .join('') +
    label(360, 196, '−log₂ p', green, 20)
  );
}

export const journeys = {
  civetta: figure(
    t(
      'A sinistra la civetta scende sul campo e manca il topo. A destra sale, vede tutto il campo e poi scende sul topo.',
      'On the left the owl drops onto the field and misses the mouse. On the right it climbs, sees the whole field and then drops onto the mouse.',
    ),
    t(
      'I due voli della civetta. Il tratto in salita allontana dal topo e rende buono il tratto seguente.',
      'The two flights of the owl. The climb leads away from the mouse and makes the next stretch a good one.',
    ),
    owl,
  ),
  conca: figure(
    t(
      'Il costo F è 1,208 bit per q uguale a un mezzo, scende a 1 bit per tre quarti e risale a 1,415 per q uguale a uno.',
      'The cost F is 1.208 bits for q equal to one half, falls to 1 bit at three quarters and rises to 1.415 for q equal to one.',
    ),
    t(
      'Il costo della credenza q sull’aria umida, dopo aver visto la lampada accesa. Il fondo della conca è la sorpresa.',
      'The cost of the belief q in damp air, after seeing the lamp lit. The bottom of the valley is the surprise.',
    ),
    valley,
  ),
  stufa: figure(
    t(
      'La lettura «umido» costa 3 bit. Accesa la stufa, la lettura «asciutto» ne costa 0,193.',
      'The reading “damp” costs 3 bits. Once the stove is lit, the reading “dry” costs 0.193.',
    ),
    t(
      'L’altro modo di abbassare la sorpresa. La previsione resta ferma a 7/8 e cambia ciò che l’igrometro indica.',
      'The other way to lower the surprise. The prediction stays fixed at 7/8 and what the hygrometer shows changes.',
    ),
    stove,
  ),
  parete: figure(
    t(
      'L’aria agisce sull’igrometro e questo sul quaderno. La guardiana agisce sulla stufa e questa sull’aria. Nessuna freccia unisce direttamente aria e quaderno.',
      'The air acts on the hygrometer and this on the notebook. The keeper acts on the stove and this on the air. No arrow joins air and notebook directly.',
    ),
    t(
      'La coperta di Markov della guardiana, fra i due tratteggi. Tutto ciò che passa fra l’aria e il quaderno passa di là.',
      'The Markov blanket of the keeper, between the two dashed lines. Everything that passes between the air and the notebook passes there.',
    ),
    wall,
  ),
  veglia: figure(
    t(
      'Con la stufa spenta 28 mattine umide su 56, spesso di seguito. Con la stufa sempre pronta 7 su 56, mai due di seguito.',
      'With the stove unlit 28 damp mornings out of 56, often in a row. With the stove always ready 7 out of 56, never two in a row.',
    ),
    t(
      'Otto settimane simulate con le due regole, scelte fra quelle che riproducono le frequenze di regime. Le barre alte sono le mattine umide.',
      'Eight weeks simulated with the two rules, chosen among those that reproduce the long-run frequencies. The tall bars are the damp mornings.',
    ),
    vigil,
  ),
  regimi: figure(
    t(
      'La sorpresa media è 1,596 bit con la stufa spenta, 0,754 se la si accende una volta su due e l’aria si asciuga in quattro notti umide su sette, 0,544 se si accende sempre.',
      'The mean surprise is 1.596 bits with the stove unlit, 0.754 if it is lit half the time and the air dries on four damp nights out of seven, 0.544 if it is always lit.',
    ),
    t(
      'La sorpresa media di una mattina nei tre casi, in bit. Quando la previsione è vera resta la sola entropia.',
      'The mean surprise of a morning in the three cases, in bits. When the prediction is true only the entropy is left.',
    ),
    regimes,
  ),
  moli: figure(
    t(
      'Un molo a forma di T. Agli estremi i due depositi, in basso la casa del custode con il registro.',
      'A quay in the shape of a T. The two depots at the ends, the custodian’s house with the register at the bottom.',
    ),
    t(
      'I luoghi della giornata. Chi entra in un deposito vi resta fino a sera, chi legge il registro può ancora ripartire.',
      'The places of the day. Whoever enters a depot stays there until evening, whoever reads the register can still leave.',
    ),
    quays,
  ),
  tappe: figure(
    t(
      'Con b uguale a un mezzo il registro vale 4 e il levante 1. Con b uguale a 0,9 il levante vale 5,269 e il registro 3,469.',
      'With b equal to one half the register is worth 4 and the east 1. With b equal to 0.9 the east is worth 5.269 and the register 3.469.',
    ),
    t(
      'Informazione e preferenza delle due prime tappe, in bit. La parte azzurra è uguale in entrambe, e decide l’altra.',
      'Information and preference of the two first stages, in bits. The blue part is the same in both, and the other decides.',
    ),
    stages,
  ),
  trequarti: figure(
    t(
      'Andare dritti a levante rende da 0 a 6 bit al crescere di b, passare dal registro ne rende sempre 3. Le due rette si incontrano a tre quarti.',
      'Going straight east yields from 0 to 6 bits as b grows, going to the register always yields 3. The two lines meet at three quarters.',
    ),
    t(
      'La preferenza media delle due strade secondo la fiducia b nel levante. Sotto tre quarti conviene passare dal registro.',
      'The mean preference of the two ways according to the confidence b in the east. Below three quarters it is better to go to the register.',
    ),
    threeQuarters,
  ),
  dado: figure(
    t(
      'Il dado ha 2,585 bit di entropia, tutti di ambiguità. Il registro ne insegna 1 e l’almanacco 4,907.',
      'The die has 2.585 bits of entropy, all of ambiguity. The register teaches 1 and the almanac 4.907.',
    ),
    t(
      'Tre esiti imprevedibili. Del lancio di un dado non resta nulla da imparare, benché nessuno possa prevederlo.',
      'Three unpredictable outcomes. The throw of a die leaves nothing to be learned, although nobody can predict it.',
    ),
    dice,
  ),
  distrazione: figure(
    t(
      'Il valore del registro cresce con u, quello dell’almanacco resta 5,907. Si incontrano quando u è 4,907 bit.',
      'The value of the register grows with u, that of the almanac stays at 5.907. They meet when u is 4.907 bits.',
    ),
    t(
      'Il conto della messaggera curiosa al variare del valore u di una pagina, in bit. A tre bit vince l’almanacco.',
      'The account of the curious messenger as the value u of a page varies, in bits. At three bits the almanac wins.',
    ),
    detour,
  ),
  mattine: figure(
    t(
      'La fiducia nel levante sale da 0,5 a 0,833 in trentadue mattine, supera 0,75 dopo la sedicesima e vi ridiscende dopo sei viaggi a vuoto.',
      'Confidence in the east rises from 0.5 to 0.833 in thirty-two mornings, passes 0.75 after the sixteenth and comes back below it after six wasted journeys.',
    ),
    t(
      'La fiducia della messaggera mattina dopo mattina. Sopra il tratteggio ella non consulta più il registro.',
      'The messenger’s confidence morning after morning. Above the dashes she no longer consults the register.',
    ),
    mornings,
  ),
  ritardo: figure(
    t(
      'Fino a sedici mattine uguali nessun viaggio a vuoto. Con 24 sono 3, con 32 sono 6, con 40 sono 8, con 48 sono 11, con 64 sono 16.',
      'Up to sixteen equal mornings no wasted journeys. With 24 there are 3, with 32 there are 6, with 40 there are 8, with 48 there are 11, with 64 there are 16.',
    ),
    t(
      'I viaggi a vuoto dopo il cambiamento, secondo il numero di mattine uguali che lo hanno preceduto.',
      'The wasted journeys after the change, according to the number of equal mornings that preceded it.',
    ),
    stubborn,
  ),
  rovescio: figure(
    t(
      'La messaggera dà zero bit alla casa e tre alla pagina, ed esce. Il copista dà tre bit a entrambe e resta.',
      'The messenger gives zero bits to home and three to the page, and goes out. The copyist gives three bits to both and stays.',
    ),
    t(
      'Due condotte opposte, ciascuna ottimale secondo le proprie preferenze. L’almanacco è lasciato da parte.',
      'Two opposite kinds of conduct, each optimal according to its own preferences. The almanac is left aside.',
    ),
    backwards,
  ),
  impieghi: figure(
    t(
      'La stessa formula, meno logaritmo di p, passa dalla pioggia del primo capitolo al viaggio del diciottesimo e ritorna.',
      'The same formula, minus the logarithm of p, passes from the rain of the first chapter to the journey of the eighteenth and returns.',
    ),
    t(
      'Alcuni impieghi della sorpresa nel libro, con il numero del capitolo.',
      'Some uses of surprise in the book, with the number of the chapter.',
    ),
    ring,
  ),
};
