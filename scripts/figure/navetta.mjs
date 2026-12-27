// Figure del nono capitolo. Stime, incertezze e costi provengono dalle funzioni del laboratorio.
import {
  bell,
  bill,
  echoes,
  exact,
  fault,
  fuse,
  gaps,
  heap,
  heard,
  nileDrift,
  nileError,
  pilot,
  reread,
  settled,
  shares,
  silence,
  swarm,
  track,
  voyage,
} from '../../assets/percorso/rotta.js';
import { nile } from '../../assets/common/annali.js';
import { round, span, upright } from './cisterna.mjs';
import {
  ice,
  amber,
  paper,
  ink,
  sea,
  bronze,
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
  axes,
  curve,
  arrow,
  thousands,
} from './tratti.mjs';

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)),
  root = Math.sqrt;
export const ribbon = (upper, lower, fill, opacity = 0.6) =>
  '<path d="M' +
  [...upper, ...lower.toReversed()].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') +
  'Z" fill="' +
  fill +
  '" fill-opacity="' +
  opacity +
  '"/>';

function cabin() {
  const ship = [352, 88];
  return (
    oval(118, 172, 46, 46, sea, ice, 2) +
    label(118, 178, t('Terra', 'Earth'), ice, 18) +
    oval(604, 74, 26, 26, bronze, amber, 2) +
    label(604, 36, t('Luna', 'Moon'), amber, 18) +
    curve(
      range(41, (i) => {
        const u = i / 40;
        return [118 + 512 * u, 126 - 150 * u * (1 - u) * (1 - 0.4 * u) + 24 * u * u - 28 * u];
      }),
      faint,
      1.6,
      dash,
    ) +
    [
      [142, 134],
      [163, 176],
    ]
      .map((p) => line([ship, p], ice, 1.3))
      .join('') +
    [
      [590, 53],
      [598, 99],
    ]
      .map((p) => line([ship, p], amber, 1.3))
      .join('') +
    line(
      [
        [338, 96],
        [352, 72],
        [366, 96],
        [338, 96],
      ],
      paper,
      2,
    ) +
    label(282, 178, t('Direzione e grandezza', 'Direction and size'), ice, 16) +
    label(506, 128, t('Direzione e grandezza', 'Direction and size'), amber, 16) +
    label(352, 48, t('Posizione? Velocità?', 'Position? Speed?'), paper, 17)
  );
}

export const merged = fuse(100, 4, 103, 1);
function scales() {
  const X = (x) => 70 + (580 * (x - 93)) / 16,
    Y = (p) => 194 - 360 * p,
    at = range(129, (i) => 93 + i / 8),
    draw = (m, v, c) =>
      curve(
        at.map((x) => [X(x), Y(bell(x, m, v))]),
        c,
      );
  return (
    span(62, 660, 194, dim) +
    draw(100, 4, amber) +
    draw(103, 1, paper) +
    draw(merged.value, merged.uncertainty, ice) +
    [
      [100, amber, 4],
      [merged.value, ice, merged.uncertainty],
      [103, paper, 1],
    ]
      .map(([x, c, v]) => upright(X(x), Y(bell(x, x, v)), 194, c, 1.2, dash))
      .join('') +
    label(X(100), 220, 100, amber, 17) +
    label(X(merged.value) - 10, 220, round(merged.value), ice, 17) +
    label(X(103) + 14, 220, 103, paper, 17) +
    label(X(97.2), 100, t('Tabella ± 2', 'Table ± 2'), amber, 17) +
    label(X(105.6), 88, t('Antenna ± 1', 'Antenna ± 1'), paper, 17) +
    label(X(99.4), 52, t('Stima ± 0,894', 'Estimate ± 0.894'), ice, 17)
  );
}

export function sawtooth(steps, begin = 3) {
  let after = begin;
  return range(steps, () => {
    const before = after + 1;
    after = before / (before + 1);
    return [before, after];
  });
}
function cycles() {
  const list = sawtooth(6),
    X = (i) => 130 + 90 * i,
    Y = (v) => 190 - 37 * v,
    points = [
      [X(0) - 60, Y(3)],
      ...list.flatMap(([a, b], i) => [
        [X(i), Y(a)],
        [X(i), Y(b)],
      ]),
    ];
  return (
    axes(62, 190, 600, 156) +
    curve(points, dim, 1.6) +
    list
      .map(
        ([a, b], i) =>
          arrow(X(i), Y(a), X(i), Y(b) - 4, ice, 2.2) +
          node(X(i), Y(a), false, 4) +
          node(X(i), Y(b), true, 5) +
          label(X(i) + 28, Y(a) - 2, round(a, 2), amber, 16) +
          label(X(i) - 28, Y(b) + 7, round(b, 2), ice, 16) +
          label(X(i), 214, i + 1, paper, 16),
      )
      .join('') +
    label(38, Y(3) + 6, '3', paper, 16) +
    label(462, 48, t('La previsione allarga', 'The prediction widens'), amber, 17) +
    label(462, 74, t('La lettura restringe', 'The reading narrows'), ice, 17) +
    label(360, 238, t('Letture, con q = r = 1', 'Readings, with q = r = 1'), dim, 15)
  );
}

export const beginnings = [100, 1, 0];
export function gains(begin, steps = 8) {
  let after = begin;
  return range(steps, () => {
    const before = after + 1,
      gain = before / (before + 1);
    after = (1 - gain) * before;
    return gain;
  });
}
function settling() {
  const X = (i) => 110 + 70 * i,
    Y = (k) => 190 - 270 * (k - 0.45),
    { gain } = settled(1);
  return (
    axes(84, 190, 570, 160) +
    span(84, 654, Y(gain), dim, 1.4, dash) +
    beginnings
      .map(
        (b, j) =>
          curve(
            gains(b).map((k, i) => [X(i), Y(k)]),
            [amber, paper, ice][j],
          ) +
          gains(b)
            .map((k, i) => node(X(i), Y(k), j > 0, 4))
            .join(''),
      )
      .join('') +
    label(684, Y(gain) + 6, round(gain), paper, 17) +
    [0.5, 0.75, 1].map((k) => label(54, Y(k) + 6, round(k, 2), paper, 16)).join('') +
    range(8, (i) => label(X(i), 214, i + 1, paper, 16)).join('') +
    label(250, Y(0.97), t('Nulla di certo all’inizio', 'Nothing certain at the start'), amber, 16) +
    label(236, Y(0.5), t('Tutto certo all’inizio', 'All certain at the start'), ice, 16) +
    label(360, 238, t('Letture', 'Readings'), dim, 15)
  );
}

const readings = heard(4),
  flight = pilot(readings);
function wake() {
  const X = (i) => 74 + 31 * i,
    Y = (v) => 118 - 7.4 * v,
    off = flight.map((s, i) => s.place - voyage[i].place);
  return (
    rect(X(silence) - 15, 34, 31 * 4, 170, ink, faint) +
    ribbon(
      flight.map((s, i) => [X(i), Y(s.doubt)]),
      flight.map((s, i) => [X(i), Y(-s.doubt)]),
      sea,
      0.75,
    ) +
    span(60, X(19) + 14, Y(0), dim, 1.4) +
    readings
      .map((y, i) => (Number.isFinite(y) ? node(X(i), Y(y - voyage[i].place), false, 4) : ''))
      .join('') +
    curve(
      off.map((v, i) => [X(i), Y(v)]),
      ice,
    ) +
    [1, 5, 10, 15, 20].map((m) => label(X(m - 1), 226, m, paper, 16)).join('') +
    [-10, 0, 10].map((v) => label(40, Y(v) + 6, round(v), paper, 15)).join('') +
    label(X(silence + 1.5), 54, t('Senza letture', 'No readings'), dim, 16) +
    label(612, 50, t('Letture', 'Readings'), amber, 16) +
    label(612, 196, t('Stima', 'Estimate'), ice, 16)
  );
}

function bond() {
  const ellipse = (cx, cy, a, b, rho, c, fill) => {
    const p = range(61, (i) => {
      const u = (2 * Math.PI * i) / 60;
      return [
        cx + a * Math.cos(u),
        cy - b * (rho * Math.cos(u) + root(1 - rho * rho) * Math.sin(u)),
      ];
    });
    return ribbon(p, [], fill, 0.55) + curve(p, c, 2.2);
  };
  // Prima e dopo la lettura che torna al tredicesimo minuto.
  const k = silence + 4,
    before = flight[k - 1],
    after = flight[k],
    scale = 26;
  const q = 0.09,
    c = before.bond * before.doubt * before.speedDoubt,
    P = [
      before.doubt ** 2 + 2 * c + before.speedDoubt ** 2 + q / 4,
      c + before.speedDoubt ** 2 + q / 2,
      before.speedDoubt ** 2 + q,
    ],
    wide = root(P[0]),
    tall = root(P[2]),
    rho = P[1] / wide / tall;
  const shift = after.gain.map((g) => g * after.surprise),
    x = 430,
    y = 104,
    u = 74;
  return (
    axes(150, 206, 520, 178) +
    ellipse(x, y, wide * scale, tall * u, rho, amber, bronze) +
    ellipse(
      x + shift[0] * scale,
      y - shift[1] * u,
      after.doubt * scale,
      after.speedDoubt * u,
      after.bond,
      ice,
      sea,
    ) +
    upright(x + after.surprise * scale, 34, 206, paper, 1.4, dash) +
    arrow(x, y, x + shift[0] * scale + 4, y - shift[1] * u - 3, rust, 2.2) +
    label(x + after.surprise * scale, 228, t('Lettura', 'Reading'), paper, 16) +
    label(644, 72, t('Previsione', 'Prediction'), amber, 17) +
    label(190, 140, t('Stima', 'Estimate'), ice, 17) +
    label(600, 228, t('Distanza', 'Distance'), dim, 16) +
    label(94, 60, t('Velocità', 'Speed'), dim, 16)
  );
}

const X = (i) => 70 + (596 * i) / 99,
  flows = (Y, c = dim, r = 2.2) => nile.map((v, i) => node(X(i), Y(v), c === ice, r)).join(''),
  years = (list, y = 222) => list.map((s) => label(X(s - 1871), y, s, paper, 16)).join('');
const steps = track(nile, nileDrift, nileError),
  backwards = reread(steps, nileDrift);
function height() {
  const Y = (v) => 196 - (160 * (v - 400)) / 1000;
  return (
    axes(70, 196, 604, 166) +
    flows(Y) +
    ribbon(
      backwards.map((s, i) => [X(i), Y(s.value + root(s.uncertainty))]),
      backwards.map((s, i) => [X(i), Y(s.value - root(s.uncertainty))]),
      sea,
      0.7,
    ) +
    curve(
      steps.map((s, i) => [X(i), Y(s.value)]),
      amber,
      2.2,
    ) +
    curve(
      backwards.map((s, i) => [X(i), Y(s.value)]),
      ice,
      2.6,
    ) +
    years([1871, 1898, 1930, 1970]) +
    [500, 1000].map((v) => label(42, Y(v) + 6, thousands(v), paper, 15)).join('') +
    label(476, 42, t('Anno per anno', 'Year by year'), amber, 17) +
    label(476, 66, t('Con il ritorno', 'With the return'), ice, 17)
  );
}

export const crossing = track(gaps, nileDrift, nileError),
  filled = reread(crossing, nileDrift);
function holes() {
  const Y = (v) => 196 - (160 * (v - 400)) / 1000;
  const shade = (a, b) => rect(X(a - 1871) - 3, 32, X(b - 1871) - X(a - 1871) + 6, 164, ink, faint);
  return (
    shade(1891, 1910) +
    shade(1931, 1950) +
    axes(70, 196, 604, 166) +
    gaps.map((v, i) => (Number.isFinite(v) ? node(X(i), Y(v), false, 2.2) : '')).join('') +
    ribbon(
      filled.map((s, i) => [X(i), Y(s.value + root(s.uncertainty))]),
      filled.map((s, i) => [X(i), Y(s.value - root(s.uncertainty))]),
      sea,
      0.7,
    ) +
    curve(
      crossing.map((s, i) => [X(i), Y(s.value)]),
      amber,
      2,
    ) +
    curve(
      filled.map((s, i) => [X(i), Y(s.value)]),
      ice,
      2.6,
    ) +
    years([1871, 1891, 1911, 1931, 1951]) +
    [500, 1000].map((v) => label(42, Y(v) + 6, thousands(v), paper, 15)).join('') +
    label(X(1900.5 - 1871), 184, t('Vent’anni', 'Twenty years'), dim, 16) +
    label(X(1940.5 - 1871), 52, t('Vent’anni', 'Twenty years'), dim, 16)
  );
}

function bills() {
  const rows = bill(),
    names = {
      costante: t('Una costante', 'A constant'),
      valvola: t('Una valvola', 'A valve'),
      memoria: t('Memoria lunga', 'Long memory'),
      livello: t('Livello che si sposta', 'Drifting level'),
      catena: t('Due livelli nascosti', 'Two hidden levels'),
    };
  const W = (v) => 7.6 * (v - 890);
  return (
    Object.entries(rows)
      .map(([id, { data, total }], i) => {
        const y = 40 + 36 * i,
          best = id === 'catena';
        return (
          label(142, y + 19, names[id], best ? ice : paper, 17) +
          rect(246, y, W(data), 26, best ? sea : ink, best ? ice : dim) +
          rect(246 + W(data), y, W(total) - W(data), 26, bronze, amber) +
          label(246 + W(total) + 34, y + 19, round(total, 1), best ? ice : paper, 17)
        );
      })
      .join('') +
    label(
      360,
      236,
      t(
        'In ambra il costo dei numeri del modello',
        'In amber, the cost of the numbers of the model',
      ),
      amber,
      16,
    )
  );
}

export const stubborn = track(nile, 0, nileError);
function deaf() {
  const Y = (v) => 196 - (160 * (v - 400)) / 1000;
  return (
    axes(70, 196, 604, 166) +
    flows(Y) +
    curve(
      steps.map((s, i) => [X(i), Y(s.value)]),
      ice,
      2.4,
    ) +
    curve(
      stubborn.map((s, i) => [X(i), Y(s.value)]),
      rust,
      3,
    ) +
    years([1871, 1898, 1920, 1970]) +
    [500, 1000].map((v) => label(42, Y(v) + 6, thousands(v), paper, 15)).join('') +
    label(500, 44, t('Il livello non cambia mai', 'The level never changes'), rust, 17) +
    label(500, 68, t('Il livello può spostarsi', 'The level may drift'), ice, 17)
  );
}

function sides() {
  const [{ at, p, mean }] = exact(),
    v = p.reduce((s, q, i) => s + q * (at[i] - mean) ** 2, 0),
    Z = (x) => 360 + 29 * x,
    Y = (q) => 178 - 900 * q;
  const seen = at.map((x, i) => [x, p[i] * 10]).filter(([x]) => Math.abs(x) <= 10);
  return (
    span(70, 650, 178, dim) +
    ribbon(
      seen.map(([x, q]) => [Z(x), Y(q)]),
      [
        [Z(-10), 178],
        [Z(10), 178],
      ],
      sea,
      0.7,
    ) +
    curve(
      seen.map(([x, q]) => [Z(x), Y(q)]),
      ice,
    ) +
    curve(
      seen.map(([x]) => [Z(x), Y(bell(x, mean, v))]),
      amber,
      2.2,
      dash,
    ) +
    line(
      [
        [352, 178],
        [355, 150],
        [365, 150],
        [368, 178],
      ],
      paper,
      2,
    ) +
    oval(360, 145, 5, 5, bronze, amber, 1.8) +
    [-10, -5, 0, 5, 10].map((x) => label(Z(x), 202, round(Math.abs(x)), paper, 16)).join('') +
    label(Z(-7.6), 60, t('Ponente', 'West'), ice, 17) +
    label(Z(7.6), 60, t('Levante', 'East'), ice, 17) +
    label(360, 48, t('Una campana sola', 'A single bell'), amber, 17) +
    label(360, 230, t('Chilometri dal faro', 'Kilometres from the lighthouse'), dim, 15)
  );
}

function crowd() {
  const clouds = swarm(1000),
    grids = exact();
  return (
    clouds
      .map(({ cloud }, k) => {
        const x = 52 + 160 * k,
          bars = heap(cloud, 1),
          Y = (q) => 172 - 300 * q;
        return (
          span(x, x + 144, 172, dim) +
          bars
            .map((q, i) => (q ? rect(x + 6 * i, Y(q), 5, 172 - Y(q), bronze, amber) : ''))
            .join('') +
          curve(
            shares(grids[k], 1).map((q, i) => [x + 6 * i + 2.5, Y(q)]),
            ice,
            1.6,
          ) +
          upright(x + 72, 166, 178, paper, 2) +
          label(x + 72, 40, round(echoes[k]) + ' km', paper, 17) +
          label(x + 34, 200, round(100 * (1 - grids[k].east), 0) + '%', dim, 16) +
          label(x + 110, 200, round(100 * grids[k].east, 0) + '%', ice, 16)
        );
      })
      .join('') +
    label(360, 232, t('A ponente e a levante del faro', 'West and east of the lighthouse'), dim, 15)
  );
}
export const accuracy = fault;

export const flights = {
  lune: figure(
    t(
      'La Terra a sinistra, la Luna a destra e fra le due una nave con le linee di vista verso i bordi dei due corpi.',
      'The Earth on the left, the Moon on the right and between them a ship with the lines of sight to the edges of the two bodies.',
    ),
    t(
      'Il problema studiato ad Ames. Le direzioni e le grandezze apparenti della Terra e della Luna devono rivelare la posizione e la velocità.',
      'The problem studied at Ames. The directions and apparent sizes of the Earth and the Moon must reveal position and speed.',
    ),
    cabin,
  ),
  bilancia: figure(
    t(
      'Tre curve a campana, centrate su 100, 102,4 e 103. Quella centrale è la più alta e stretta.',
      'Three bell curves, centred on 100, 102.4 and 103. The middle one is the tallest and narrowest.',
    ),
    t(
      'La tabella, l’antenna e la stima che le unisce. Il guadagno è quattro quinti, e la stima cade più vicina all’antenna.',
      'The table, the antenna and the estimate that joins them. The gain is four fifths, and the estimate falls nearer the antenna.',
    ),
    scales,
  ),
  cicli: figure(
    t(
      'Una linea a denti di sega. La varianza sale a ogni previsione e scende a ogni lettura, fra 1,62 e 0,62.',
      'A sawtooth line. The variance rises at every prediction and falls at every reading, between 1.62 and 0.62.',
    ),
    t(
      'La varianza della stima, partendo da 3. Dopo poche letture il ciclo si ripete uguale.',
      'The variance of the estimate, starting from 3. After a few readings the cycle repeats itself unchanged.',
    ),
    cycles,
  ),
  assestamento: figure(
    t(
      'Tre curve del guadagno che partono da 0,99, 0,67 e 0,5 e si uniscono a 0,618.',
      'Three curves of the gain that start from 0.99, 0.67 and 0.5 and join at 0.618.',
    ),
    t(
      'Il guadagno con q = r = 1 e tre incertezze iniziali. Alla quarta lettura le curve quasi coincidono.',
      'The gain with q = r = 1 and three initial uncertainties. At the fourth reading the curves almost coincide.',
    ),
    settling,
  ),
  volo: figure(
    t(
      'Lo scarto dalla distanza vera in venti minuti. La fascia si allarga dal nono al dodicesimo minuto, dove mancano le letture.',
      'The deviation from the true distance over twenty minutes. The band widens from the ninth to the twelfth minute, where the readings are missing.',
    ),
    t(
      'Scarti dalla distanza vera, in chilometri. La fascia è l’incertezza calcolata dal filtro, che della distanza vera non sa nulla.',
      'Deviations from the true distance, in kilometres. The band is the uncertainty calculated by the filter, which knows nothing of the true distance.',
    ),
    wake,
  ),
  legame: figure(
    t(
      'Un ovale inclinato grande e uno più piccolo, spostato verso una linea verticale. Gli assi sono distanza e velocità.',
      'A large slanted oval and a smaller one, moved towards a vertical line. The axes are distance and speed.',
    ),
    t(
      'La lettura del tredicesimo minuto. Misura soltanto la distanza, e poiché i due errori sono legati corregge anche la velocità.',
      'The reading of the thirteenth minute. It measures only the distance, and since the two errors are bound together it corrects the speed as well.',
    ),
    bond,
  ),
  livello: figure(
    t(
      'Le portate del Nilo con due linee. La prima scende per alcuni anni dopo il 1898, la seconda è più morbida.',
      'The flows of the Nile with two lines. The first falls for some years after 1898, the second is softer.',
    ),
    t(
      'Il livello del Nilo secondo il filtro e secondo il percorso a ritroso. La fascia comprende un’incertezza per parte.',
      'The level of the Nile according to the filter and to the backward passage. The band covers one uncertainty on each side.',
    ),
    height,
  ),
  vuoti: figure(
    t(
      'Le portate del Nilo con due intervalli vuoti di vent’anni, nei quali la fascia dell’incertezza si allarga.',
      'The flows of the Nile with two empty intervals of twenty years, in which the band of uncertainty widens.',
    ),
    t(
      'Lo stesso secolo senza gli anni 1891–1910 e 1931–1950. Il filtro resta fermo, il ritorno collega le due rive del vuoto.',
      'The same century without the years 1891–1910 and 1931–1950. The filter stands still, the return joins the two banks of the gap.',
    ),
    holes,
  ),
  bilancio: figure(
    t(
      'Cinque barre con il costo in bit di cinque modelli, da 941,2 per la costante a 917 per i due livelli.',
      'Five bars with the cost in bits of five models, from 941.2 for the constant to 917 for the two levels.',
    ),
    t(
      'Costo in bit delle portate dal 1872 al 1970, nota quella del 1871. Le barre partono da 890.',
      'Cost in bits of the flows from 1872 to 1970, that of 1871 being known. The bars start from 890.',
    ),
    bills,
  ),
  sordo: figure(
    t(
      'Le portate del Nilo con due linee. Una segue la discesa, l’altra scende troppo lentamente e resta sopra quasi tutti i punti.',
      'The flows of the Nile with two lines. One follows the descent, the other falls too slowly and stays above almost all the points.',
    ),
    t(
      'Un filtro convinto che il livello non cambi. La sua sicurezza cresce a ogni portata, insieme con lo scarto.',
      'A filter convinced that the level does not change. Its confidence grows with every flow, together with the deviation.',
    ),
    deaf,
  ),
  rive: figure(
    t(
      'Due gruppi simmetrici ai lati del faro e una campana tratteggiata centrata sul faro.',
      'Two symmetrical groups on the sides of the lighthouse and a dashed bell centred on the lighthouse.',
    ),
    t(
      'Dove potrebbe trovarsi il battello dopo la prima eco. La campana con la stessa media e la stessa varianza dà credito agli scogli.',
      'Where the boat might be after the first echo. The bell with the same mean and the same variance gives credit to the rocks.',
    ),
    sides,
  ),
  folla: figure(
    t(
      'Quattro istogrammi. All’inizio due gruppi uguali, alla fine quasi tutte le particelle sono a levante.',
      'Four histograms. At first two equal groups, at the end almost all the particles are on the east side.',
    ),
    t(
      'Mille particelle dopo ciascuna eco, con il conto esatto. In basso la probabilità delle due rive.',
      'A thousand particles after each echo, with the exact calculation. Below, the probability of the two sides.',
    ),
    crowd,
  ),
};
