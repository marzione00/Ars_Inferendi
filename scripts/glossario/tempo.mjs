// Disegni delle voci sulle misure nel tempo. I valori provengono dai laboratori degli stessi capitoli.
import { echo, share, storage, strangers } from '../../assets/percorso/serie.js';
import { pass, path, read, study, tapes } from '../../assets/percorso/catena.js';
import {
  fuse,
  heap,
  heard,
  nileDrift,
  nileError,
  pilot,
  settled,
  swarm,
} from '../../assets/percorso/rotta.js';
import { nile } from '../../assets/common/annali.js';
import {
  arrow,
  ball,
  columns,
  dashed,
  drum,
  dim,
  ice,
  green,
  legend,
  range,
  num,
  paper,
  plane,
  rod,
  rust,
  say,
  slab,
  strip,
  t,
  tag,
  wall,
  comma,
} from './forme.mjs';
import { bell } from '../../assets/common/numeri.js';

const grouped = (v) => Math.round(v).toLocaleString(t('de-DE', 'en-US'));
// Una serie di valori letta come una linea spezzata, per u da 0 a 1.
const broken = (values, lo, hi) => (u) => {
  const x = u * (values.length - 1),
    i = Math.min(values.length - 2, Math.floor(x));
  return (values[i] + (x - i) * (values[i + 1] - values[i]) - lo) / (hi - lo);
};
const eight = nile.slice(24, 32),
  shuffled = [5, 0, 7, 3, 1, 6, 2, 4];
const pair = strangers(7),
  reach = [Math.min(...pair.levels.flat()) - 1, Math.max(...pair.levels.flat()) + 1];
const levels = [3, 4, 3, 4, 5, 4, 5, 6];
const table = pass(read(tapes[0]));
export const cisternWords = {
  'serie-temporale': {
    steps: [
      [
        'Otto portate del Nilo nel loro ordine, dal 1895 al 1902. Dopo quattro anni ricchi il livello scende.',
        'Eight flows of the Nile in their order, from 1895 to 1902. After four rich years the level falls.',
      ],
      [
        'Le stesse portate mescolate. La media e l’ampiezza non cambiano, la discesa è scomparsa.',
        'The same flows shuffled. The mean and the range are unchanged, but the drop has vanished.',
      ],
    ],
    art: (k) => {
      const order = k ? shuffled : range(8, (i) => i);
      return columns(
        order.map((i) => eight[i]),
        {
          values: order.map((i) => grouped(eight[i])),
          labels: order.map((i) => String(1895 + i).slice(2)),
          tones: order.map((i) => (i < 4 ? 'brass' : 'cyan')),
          gap: 42,
          w: 26,
          h: 104,
          size: 14,
          lsize: 15,
        },
      );
    },
  },
  autocorrelazione: {
    art: () => {
      const r = range(5, (k) => share ** (k + 1));
      return (
        columns(r, {
          values: r.map((v) => num(v)),
          labels: range(5, (k) => String(k + 1)),
          gap: 56,
          w: 32,
          h: 104,
          lsize: 18,
        }) + tag(360, 50, comma('ρ = 0,6ᵏ'), green)
      );
    },
  },
  'media-mobile': {
    art: () => {
      const e = [2, 1, 3, 2, 1],
        p = plane(240, 176),
        X = (i) => (i - 2) * 56,
        q = 26;
      let s = slab(p, 292, 80, 'board', 0);
      e.forEach((v, i) => {
        const late = i ? e[i - 1] / 2 : 0;
        if (late) s += p.box(X(i) - 16, -20, 0, 32, 32, late * q, 'brass');
        s += p.box(X(i) - 16, -20, late * q, 32, 32, v * q, 'cyan');
        const [x, y] = p.at(X(i), -4, (late + v) * q);
        s += say(x, y - 20, num(v + late), paper, 17);
      });
      return (
        s +
        legend([
          [ice, t('oggi', 'today')],
          [green, t('metà di ieri', 'half of yesterday')],
        ])
      );
    },
  },
  passeggiata: {
    art: () => {
      const w = wall(),
        walk = pair.levels[0];
      return (
        w.s +
        w.segment(
          [0, -reach[0] / (reach[1] - reach[0])],
          [1, -reach[0] / (reach[1] - reach[0])],
          dim,
          1.6,
          dashed,
        ) +
        w.curve(broken(walk, ...reach), ice, 3) +
        w.mark(0.03, '1') +
        w.mark(0.97, '100') +
        tag(348, 48, t('cento passi', 'a hundred steps'), green)
      );
    },
  },
  arima: {
    steps: [
      [
        'Il livello di una cisterna con la valvola bloccata. Ogni giorno sale o scende di uno.',
        'The level of a cistern with its valve stuck. Every day it goes up or down by one.',
      ],
      [
        'Le differenze, con d = 1. Se i passi sono indipendenti ed equiprobabili, la migliore previsione del prossimo passo in errore quadratico è zero.',
        'The differences, with d = 1. If the steps are independent and equally likely in either direction, zero minimises the expected squared error for the next step.',
      ],
    ],
    art: (k) =>
      k
        ? strip(
            levels.slice(1).map((v, i) => (v > levels[i] ? '+1' : '−1')),
            {
              tones: levels.slice(1).map((v, i) => (v > levels[i] ? 'cyan' : 'wood')),
              heights: levels.slice(1).map(() => 12),
              cell: 42,
              size: 19,
            },
          ) + tag(352, 52, 'xₜ − xₜ₋₁', green)
        : columns(levels, {
            gap: 42,
            w: 26,
            h: 104,
            labels: range(8, (i) => String(i + 1)),
            lsize: 16,
          }),
  },
  illusoria: {
    art: () => {
      const w = wall();
      return (
        w.s +
        w.curve(broken(pair.levels[0], ...reach), ice, 3) +
        w.curve(broken(pair.levels[1], ...reach), green, 3) +
        tag(142, 52, 'r = ' + num(pair.apparent, 2), green) +
        tag(342, 52, t('variazioni ', 'changes ') + num(pair.real, 2), ice)
      );
    },
  },
  'memoria-lunga': {
    art: () => {
      const w = wall(),
        k = (u) => 1 + 39 * u;
      const slow = (u) => {
        const a = Math.floor(k(u)),
          b = k(u) - a;
        return (1 - b) * echo(0.4, a) + b * echo(0.4, a + 1);
      };
      return (
        w.s +
        w.curve(slow, green, 3.5) +
        w.curve((u) => (2 / 3) ** k(u), ice, 3.5) +
        w.mark(0.02, '1') +
        w.mark(0.97, '40') +
        legend(
          [
            [green, 'd = ' + num(0.4)],
            [ice, t('valvola', 'valve')],
          ],
          390,
          92,
        )
      );
    },
  },
  hurst: {
    art: () => {
      const { path: water, size } = storage(nile),
        w = wall(),
        top = Math.max(...water) * 1.12;
      return (
        w.s +
        w.curve(broken(water, 0, top), ice, 3.5) +
        w.segment([0.28, 1 / 1.12], [0.97, 1 / 1.12], green, 1.6, dashed) +
        arrow(w.point(0.95, 0.5), w.point(0.95, 0.88), green, 2.4) +
        arrow(w.point(0.95, 0.4), w.point(0.95, 0.02), green, 2.4) +
        say(w.point(0.86, 0.45)[0], w.point(0.86, 0.45)[1] + 5, grouped(size), green, 18) +
        w.mark(0.03, '1870') +
        w.mark(0.28, '1898') +
        w.mark(0.95, '1970')
      );
    },
  },
};

const marks = ['0', '1', '0', '1', '1'],
  weather = [0, 1, 1, 1, 0];
export const chainWords = {
  hmm: {
    art: () => {
      const p = plane(240, 142),
        X = (i) => (i - 2) * 56;
      let s = slab(p, 306, 150, 'board', 0);
      for (let i = 0; i < 4; i++)
        s += arrow(p.at(X(i) + 18, -36, 8), p.at(X(i + 1) - 20, -36, 8), rust, 2.4);
      weather.forEach((wet, i) => {
        s += drum(p, X(i), -36, wet ? t('P', 'R') : t('A', 'D'), wet ? 'plum' : 'wood', 17, 14, 17);
      });
      weather.forEach((_, i) => {
        s += arrow(p.at(X(i), -14, 6), p.at(X(i), 22, 6), dim, 2);
      });
      marks.forEach((m, i) => {
        s +=
          p.box(X(i) - 16, 26, 0, 32, 32, 10, m === '1' ? 'cyan' : 'dark') +
          p.mark(X(i), 42, 10, m, paper, 18, 'top');
      });
      return (
        s +
        legend([
          [rust, t('stati nascosti', 'hidden states')],
          [ice, t('segni letti', 'marks read')],
        ])
      );
    },
  },
  'avanti-indietro': {
    steps: [
      [
        'La probabilità di pioggia con i segni letti fino a quel giorno. Il quarto giorno vale il 31%.',
        'The probability of rain with the marks read up to that day. On the fourth day it is 31%.',
      ],
      [
        'La stessa probabilità con tutto il nastro. Il quarto giorno sale al 61%, l’ultimo non cambia.',
        'The same probability with the whole tape. On the fourth day it rises to 61%, on the last it does not change.',
      ],
    ],
    art: (k) =>
      columns(
        (k ? table.smoothed : table.filtered).map((p) => p[1]),
        {
          values: (k ? table.smoothed : table.filtered).map((p) => num(100 * p[1], 0)),
          labels: [...tapes[0]],
          tones: range(10, (i) => (i === 3 ? 'brass' : 'cyan')),
          gap: 34,
          w: 22,
          h: 100,
          max: 0.8,
          size: 15,
          lsize: 17,
        },
      ),
  },
  viterbi: {
    art: () => {
      const tape = tapes[2],
        l = read(tape),
        { states } = path(l),
        p = plane(240, 146),
        X = (i) => (i - 4.5) * 32,
        Y = [-32, 32];
      let s = slab(p, 326, 124, 'board', 0);
      for (let i = 0; i < 9; i++)
        for (const a of [0, 1])
          for (const b of [0, 1])
            s += p.wire(
              [
                [X(i), Y[a], 6],
                [X(i + 1), Y[b], 6],
              ],
              dim,
              1.2,
              'opacity=".7"',
            );
      s += p.wire(
        states.map((q, i) => [X(i), Y[q], 6]),
        green,
        5,
      );
      for (const q of [0, 1])
        for (let i = 0; i < 10; i++)
          s += p.disc(X(i), Y[q], 0, 9, 10, states[i] === q ? 'brass' : 'dark');
      return s + tag(352, 50, tape, ice);
    },
  },
  'baum-welch': {
    steps: [
      [
        'Le portate del Nilo e i due livelli di partenza, 1.000 e 700.',
        'The flows of the Nile and the two starting levels, 1,000 and 700.',
      ],
      [
        'Dopo tre giri i livelli sono 1.061 e 829. Nel calcolo di ciascun livello ogni anno pesa secondo la probabilità di appartenervi.',
        'After three rounds the levels are 1,061 and 829. In estimating each level, each year is weighted by the probability that it belongs to that level.',
      ],
      [
        'Dopo dodici giri i due livelli sono 1.097 e 851.',
        'After twelve rounds the two levels are 1,097 and 851.',
      ],
    ],
    art: (k) => {
      const w = wall(),
        s = study([0, 3, 12][k]),
        V = (v) => (v - 400) / 1000;
      return (
        w.s +
        w.curve(broken(nile, 400, 1400), dim, 1.8) +
        s.levels
          .map(
            (v, i) =>
              w.segment([0, V(v)], [1, V(v)], i ? ice : green, 3.5) +
              say(
                w.point(0.92, V(v))[0],
                w.point(0, V(v))[1] + (i ? 21 : -9),
                grouped(v),
                i ? ice : green,
                17,
              ),
          )
          .join('') +
        w.mark(0.04, '1871') +
        w.mark(0.95, '1970')
      );
    },
  },
};

const merged = fuse(100, 4, 103, 1),
  flight = pilot(heard(0)).slice(0, 8);
export const courseWords = {
  kalman: {
    steps: [
      [
        'La previsione colloca la navetta a 100 km, con 2 di incertezza.',
        'The prediction places the shuttle at 100 km, with an uncertainty of 2.',
      ],
      [
        'La lettura dice 103, con un errore tipico di 1.',
        'The reading says 103, with a typical error of 1.',
      ],
      [
        'La stima è 102,4 km, con 0,894 di incertezza. Sarà la base della previsione seguente.',
        'The estimate is 102.4 km, with an uncertainty of 0.894. It will be the base of the next prediction.',
      ],
    ],
    art: (k) => {
      const w = wall(),
        X = (u) => 94 + 14 * u,
        U = (x) => (x - 94) / 14,
        draw = (m, v, c, width) => w.curve((u) => bell(X(u), m, Math.sqrt(v)) / 0.5, c, width);
      return (
        w.s +
        draw(100, 4, green, k ? 2.2 : 4) +
        (k ? draw(103, 1, paper, k === 1 ? 4 : 2.2) : '') +
        (k === 2 ? draw(merged.value, merged.uncertainty, ice, 4) : '') +
        w.mark(U(100), '100') +
        (k ? w.mark(U(103) + 0.02, '103', paper) : '') +
        tag(130, 52, ['100 ± 2', '103 ± 1', comma('102,4 ± 0,894')][k], [green, paper, ice][k])
      );
    },
  },
  'guadagno-kalman': {
    art: () =>
      rod(
        [
          [merged.gain, 'cyan', comma('0,8'), paper],
          [1 - merged.gain, 'wood', comma('0,2'), paper],
        ],
        { length: 270, h: 36, l: 44, size: 20 },
      ) +
      legend([
        [ice, t('lettura', 'reading')],
        [green, t('previsione', 'prediction')],
      ]) +
      say(140, 258, 'K = P / (P + R)', green, 20),
  },
  innovazione: {
    art: () => {
      const w = wall(),
        V = (v) => 0.5 + v / 24;
      return (
        w.s +
        w.segment([0, 0.5], [1, 0.5], dim, 2) +
        flight
          .map(({ surprise }, i) => {
            const u = 0.07 + 0.123 * i;
            return (
              w.segment([u, 0.5], [u, V(surprise)], surprise > 0 ? ice : green, 4) +
              ball(w.point(u, V(surprise)), 7, surprise > 0 ? ice : green) +
              w.mark(u, String(i + 1), paper)
            );
          })
          .join('') +
        tag(368, 46, 'y − x', green)
      );
    },
  },
  esponenziale: {
    art: () => {
      const { gain } = settled(nileDrift, nileError),
        weights = range(6, (k) => gain * (1 - gain) ** k);
      return (
        columns(weights, {
          values: weights.map((v) => num(v)),
          labels: range(6, (k) => String(k)),
          gap: 50,
          w: 30,
          h: 104,
          lsize: 18,
        }) + tag(352, 50, 'K (1 − K)ᵏ', green)
      );
    },
  },
  particelle: {
    steps: [
      [
        'Dopo la prima eco, 3,4 km. Duecento particelle si dividono fra i due lati del faro.',
        'After the first echo, 3.4 km. Two hundred particles are divided between the two sides of the lighthouse.',
      ],
      [
        'Dopo la terza eco, 5,3 km. Il gruppo di ponente si è assottigliato.',
        'After the third echo, 5.3 km. The western group has thinned out.',
      ],
      [
        'Dopo la quarta, 5,6 km. Quasi tutte le particelle sono a levante.',
        'After the fourth, 5.6 km. Almost all the particles are on the east side.',
      ],
    ],
    art: (k) => {
      const { cloud } = swarm(200)[[0, 2, 3][k]],
        share2 = heap(cloud, 2);
      return (
        columns(share2, {
          values: share2.map((v) => (v ? num(200 * v, 0) : '')),
          tones: range(12, (i) => (i < 6 ? 'brass' : 'cyan')),
          gap: 26,
          w: 18,
          h: 104,
          max: 0.6,
          size: 14,
        }) +
        legend([
          [green, t('ponente', 'west')],
          [ice, t('levante', 'east')],
        ])
      );
    },
  },
};
