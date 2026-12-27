// Una previsione e una misura, pesate secondo la loro incertezza. Le stesse funzioni seguono la
// navetta, il livello del Nilo e il battello nella nebbia.
import { copy } from '../i18n/rotta.js';
import { lab } from './registro.js';
import { nile } from '../common/annali.js';
import { chance, echo, mean, variance } from './serie.js';
import { study } from './catena.js';
import { bars, fmt, frame as f, pct, plot } from './grafica.js';

const sum = (a) => a.reduce((x, y) => x + y, 0),
  range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)),
  root = Math.sqrt,
  log = Math.log2;
const TURN = 2 * Math.PI;
export const bell = (x, m, v) => Math.exp(-((x - m) ** 2) / (2 * v)) / root(TURN * v);
// Costo di una lettura che dista e dalla previsione, quando ci si aspettava la varianza v.
export const toll = (e, v) => 0.5 * log(TURN * v) + (e * e) / (2 * v * Math.LN2);

export function fuse(value, uncertainty, measure, error) {
  const gain = uncertainty / (uncertainty + error);
  return {
    gain,
    value: value + gain * (measure - value),
    uncertainty: (1 - gain) * uncertainty,
    information: -0.5 * log(1 - gain),
  };
}

// Un livello che si sposta a caso, letto con un errore. Dove manca la lettura resta la previsione.
export function track(series, drift, error, first) {
  let { value, uncertainty } = first ?? { value: series[0], uncertainty: error };
  const steps = first ? [] : [{ value, uncertainty, before: value, prior: null, gain: 1 }];
  for (const y of first ? series : series.slice(1)) {
    const prior = uncertainty + drift,
      before = value,
      seen = Number.isFinite(y);
    const next = seen
      ? fuse(value, prior, y, error)
      : { gain: 0, value, uncertainty: prior, information: 0 };
    ({ value, uncertainty } = next);
    steps.push({
      ...next,
      before,
      prior,
      surprise: seen ? y - before : null,
      cost: seen ? toll(y - before, prior + error) : 0,
    });
  }
  return steps;
}
// Il ritorno di Rauch, Tung e Striebel, che corregge ogni valore con quelli venuti dopo.
export function reread(steps, drift) {
  const out = [{ value: steps.at(-1).value, uncertainty: steps.at(-1).uncertainty }];
  for (let t = steps.length - 2; t >= 0; t--) {
    const { value, uncertainty } = steps[t],
      prior = uncertainty + drift,
      k = uncertainty / prior;
    out.unshift({
      value: value + k * (out[0].value - value),
      uncertainty: uncertainty + k * k * (out[0].uncertainty - prior),
    });
  }
  return out;
}
export function settled(drift, error = 1) {
  const prior = (drift + root(drift * drift + 4 * drift * error)) / 2;
  return { prior, gain: prior / (prior + error) };
}
// Le due varianze del Nilo sono quelle che rendono più probabili le cento portate.
export const nileError = 15099,
  nileDrift = 1469;
export const gaps = nile.map((v, i) => {
  const year = 1871 + i;
  return (year > 1890 && year < 1911) || (year > 1930 && year < 1951) ? NaN : v;
});

// Costo delle portate dal secondo anno in poi, per una serie con correlazioni date. La ricorsione
// di Durbin e Levinson aggiunge un anno alla volta.
export function recount(series, level, total, bond) {
  const y = series.map((v) => v - level);
  let weights = [],
    left = total,
    cost = 0;
  for (let t = 1; t < y.length; t++) {
    const known = sum(weights.map((w, j) => w * bond(t - 1 - j))),
      last = (total * (bond(t) - known)) / left;
    weights = [...weights.map((w, j) => w - last * weights[weights.length - 1 - j]), last];
    left *= 1 - last * last;
    cost += toll(y[t] - sum(weights.map((w, j) => w * y[t - 1 - j])), left);
  }
  return cost;
}
// Numeri regolati sulle cento portate con la massima verosimiglianza.
export const valve = { level: 919.56, keep: 0.5063, error: 145.34 };
export const long = { level: 929.93, order: 0.3639, error: 140.45 };
export const line = 0.5 * log(nile.length);
// Varianza di una serie frazionaria, quando lo scarto nuovo vale uno.
export function swell(d) {
  let v = 1;
  for (let k = 1; k <= 100000; k++) v /= 1 - (d / (k - d)) ** 2;
  return v;
}
// Cinque letture dello stesso secolo, dal secondo anno in poi. A ogni numero del modello spetta
// il costo di scriverlo.
export function bill() {
  const flat = variance(nile),
    chain = study(60);
  const rows = {
    costante: [recount(nile, mean(nile), flat, (k) => (k ? 0 : 1)), 2],
    valvola: [
      recount(nile, valve.level, valve.error ** 2 / (1 - valve.keep ** 2), (k) => valve.keep ** k),
      3,
    ],
    memoria: [
      recount(nile, long.level, long.error ** 2 * swell(long.order), (k) => echo(long.order, k)),
      3,
    ],
    livello: [
      sum(
        track(nile, nileDrift, nileError)
          .slice(1)
          .map((s) => s.cost),
      ),
      2,
    ],
    catena: [-sum(chain.chances.slice(1).map(log)), 5],
  };
  return Object.fromEntries(
    Object.entries(rows).map(([name, [data, numbers]]) => [
      name,
      { data, numbers, total: data + numbers * line },
    ]),
  );
}

// La navetta. Si misura la sola distanza, e la velocità viene ricavata.
export const fault = 4,
  push = 0.3,
  minutes = 20;
const { normal } = chance(1960);
export const voyage = (() => {
  let place = 0,
    speed = 10;
  return range(minutes, () => {
    const a = push * normal();
    place += speed + a / 2;
    speed += a;
    return { place, speed, reading: Number((place + fault * normal()).toFixed(1)) };
  });
})();
export function pilot(readings) {
  let x = [0, 10],
    P = [
      [1, 0],
      [0, 4],
    ];
  return readings.map((y) => {
    const q = push * push;
    const forecast = [x[0] + x[1], x[1]],
      a = P[0][0] + 2 * P[0][1] + P[1][1] + q / 4,
      b = P[0][1] + P[1][1] + q / 2,
      c = P[1][1] + q;
    const total = a + fault * fault,
      gain = Number.isFinite(y) ? [a / total, b / total] : [0, 0],
      surprise = Number.isFinite(y) ? y - forecast[0] : 0;
    x = [forecast[0] + gain[0] * surprise, forecast[1] + gain[1] * surprise];
    P = [
      [a * (1 - gain[0]), b * (1 - gain[0])],
      [b * (1 - gain[0]), c - gain[1] * b],
    ];
    return {
      place: x[0],
      speed: x[1],
      forecast: forecast[0],
      gain,
      surprise,
      doubt: root(P[0][0]),
      speedDoubt: root(P[1][1]),
      bond: P[0][1] / root(P[0][0] * P[1][1]),
    };
  });
}
export const silence = 8;
export const heard = (missing) =>
  voyage.map((v, i) => (i >= silence && i < silence + missing ? NaN : v.reading));

// Il battello nella nebbia. Il corno del faro restituisce la distanza e non il lato.
export const echoes = [3.4, 3.6, 5.3, 5.6],
  hush = 1.5,
  stride = 1,
  sway = 0.3;
export function exact(readings = echoes, step = 0.1) {
  const at = range(Math.round(30 / step) + 1, (i) => -15 + step * i);
  let p = at.map((x) => (Math.abs(x) <= 10 ? 1 : 0));
  const out = [];
  readings.forEach((d, t) => {
    if (t) {
      const reach = Math.round((stride + 5 * sway) / step),
        kernel = range(2 * reach + 1, (j) => bell((j - reach) * step, stride, sway * sway));
      p = at.map((_, i) => sum(kernel.map((k, j) => k * (p[i - j + reach] ?? 0))));
    }
    p = p.map((v, i) => v * bell(d, Math.abs(at[i]), hush * hush));
    const total = sum(p);
    p = p.map((v) => v / total);
    out.push({
      at,
      p,
      east: sum(p.filter((_, i) => at[i] > 0)),
      mean: sum(p.map((v, i) => v * at[i])),
    });
  });
  return out;
}
export function swarm(count, readings = echoes, seed = 1993) {
  const { uniform, normal: sway1 } = chance(seed + count);
  let cloud = range(count, () => 20 * uniform() - 10);
  return readings.map((d, t) => {
    if (t) cloud = cloud.map((x) => x + stride + sway * sway1());
    const weights = cloud.map((x) => bell(d, Math.abs(x), hush * hush)),
      total = sum(weights);
    // Le estrazioni a distanza regolare conservano ogni particella in proporzione al peso.
    const drawn = [];
    let level = weights[0] / total,
      i = 0;
    const offset = uniform();
    for (let k = 0; k < count; k++) {
      while (level < (k + offset) / count && i < count - 1) level += weights[++i] / total;
      drawn.push(cloud[i]);
    }
    cloud = drawn;
    return {
      cloud,
      east: cloud.filter((x) => x > 0).length / count,
      mean: sum(cloud) / count,
      distinct: new Set(cloud).size,
    };
  });
}
export const heap = (cloud, wide = 1) =>
  range(Math.round(24 / wide), (i) => {
    const from = -12 + i * wide;
    return cloud.filter((x) => x >= from && x < from + wide).length / cloud.length;
  });
export const shares = ({ at, p }, wide = 1) =>
  range(Math.round(24 / wide), (i) => {
    const from = -12 + i * wide;
    return sum(p.filter((_, j) => at[j] >= from - 1e-9 && at[j] < from + wide - 1e-9));
  });

const bit = (x) => fmt(x);
lab({
  id: 'fusione',
  name: copy.fusioneTitle,
  control: [copy.fusioneControl, 0.5, 4, 0.5, 1, 'km'],
  intro: copy.fusioneIntro,
  question: copy.fusioneQuestion,
  instructions: copy.fusioneInstructions,
  formula: 'm = x + K (y − x)     K = P / (P + R)',
  math: copy.fusioneMath,
  quiz: {
    prompt: copy.fusionePrompt,
    answers: ['0,5 km', '1,414 km', '2 km'].map((s) => s.replace(',', copy.mark)),
    correct: 1,
    reason: copy.fusioneExplanation,
  },
  run: (s) => {
    const r = s * s,
      { gain, value, uncertainty, information } = fuse(100, 4, 103, r),
      at = range(97, (i) => 92 + i / 6),
      shape = (m, v) => at.map((x) => bell(x, m, v));
    return [
      f(
        copy.twoClaims,
        copy.twoClaimsBody,
        plot(
          [shape(100, 4), shape(103, r)],
          [copy.forecast, copy.reading],
          copy.distanceFromMneme,
          {
            range: [0, 0.9],
            ends: ['92 km', '108 km'],
          },
        ),
        '100 ± 2 · 103 ± ' + bit(s),
      ),
      f(
        copy.weighThem,
        copy.weighThemBody,
        bars([copy.forecast, copy.reading], [1 - gain, gain], 1, copy.weightOfEach),
        'K = 4 / (4 + ' + bit(r) + ') = ' + bit(gain),
      ),
      f(
        copy.joinThem,
        copy.joinThemBody,
        plot(
          [shape(100, 4), shape(103, r), shape(value, uncertainty)],
          [copy.forecast, copy.reading, copy.estimate],
          copy.distanceFromMneme,
          { range: [0, 0.9], ends: ['92 km', '108 km'] },
        ),
        bit(value) + ' ± ' + bit(root(uncertainty)) + ' km',
      ),
      f(
        copy.countTheGain,
        copy.countTheGainBody,
        bars([copy.before, copy.afterwards], [2, root(uncertainty)], 1, copy.uncertaintyInKm, bit),
        '½ log₂ (4 / ' + bit(uncertainty) + ') = ' + bit(information) + ' bit',
        { gain, value, uncertainty, information },
      ),
    ];
  },
});

export const drifts = [1 / 90, 1 / 12, 1 / 2, 1, 9 / 4];
const { normal: shake } = chance(618);
const shakes = range(40, () => [shake(), shake()]);
export function wander(drift) {
  let x = 0;
  const truth = shakes.map(([a]) => (x += root(drift) * a));
  return { truth, readings: truth.map((v, t) => v + shakes[t][1]) };
}
lab({
  id: 'guadagno',
  name: copy.guadagnoTitle,
  control: [copy.guadagnoControl, ['1/90', '1/12', '1/2', '1', '9/4']],
  intro: copy.guadagnoIntro,
  question: copy.guadagnoQuestion,
  instructions: copy.guadagnoInstructions,
  formula: 'P = (q + √(q² + 4qr)) / 2     K = P / (P + r)',
  math: copy.guadagnoMath,
  quiz: {
    prompt: copy.guadagnoPrompt,
    answers: ['0,5', '0,618', '1'].map((s) => s.replace(',', copy.mark)),
    correct: 1,
    reason: copy.guadagnoExplanation,
  },
  run: (i) => {
    const drift = drifts[i],
      { truth, readings } = wander(drift),
      steps = track(readings, drift, 1),
      { prior, gain } = settled(drift);
    const all = [...truth, ...readings],
      limits = [Math.floor(Math.min(...all)), Math.ceil(Math.max(...all))];
    return [
      f(
        copy.noisyReadings,
        copy.noisyReadingsBody,
        plot([truth], [copy.trueLevel, copy.readings], copy.fortySteps, {
          range: limits,
          marks: readings,
          ends: ['1', '40'],
        }),
        'q / r = ' + bit(drift),
      ),
      f(
        copy.gainSettles,
        copy.gainSettlesBody,
        plot(
          [steps.slice(0, 20).map((s) => s.gain), range(20, () => gain)],
          [copy.gain, copy.steadyGain],
          copy.firstTwenty,
          { range: [0, 1], ends: ['1', '20'] },
        ),
        'P = ' + bit(prior) + ' · K = ' + bit(gain),
      ),
      f(
        copy.memoryOfTheFilter,
        copy.memoryOfTheFilterBody,
        bars(
          range(5, (k) => copy.ago[k]),
          range(5, (k) => gain * (1 - gain) ** k),
          0,
          copy.weightOfEachReading,
        ),
        'K (1 − K)ᵏ',
      ),
      f(
        copy.followTheLevel,
        copy.followTheLevelBody,
        plot([truth, steps.map((s) => s.value)], [copy.trueLevel, copy.estimate], copy.fortySteps, {
          range: limits,
          ends: ['1', '40'],
        }),
        copy.typicalError + bit(root(gain)),
        { prior, gain },
      ),
    ];
  },
});

lab({
  id: 'navetta',
  name: copy.navettaTitle,
  control: [copy.navettaControl, 0, 8, 1, 4, ''],
  intro: copy.navettaIntro,
  question: copy.navettaQuestion,
  instructions: copy.navettaInstructions,
  formula: 'x′ = x + v     v′ = v',
  math: copy.navettaMath,
  quiz: {
    prompt: copy.navettaPrompt,
    answers: copy.navettaAnswers,
    correct: 2,
    reason: copy.navettaExplanation,
  },
  run: (missing) => {
    const readings = heard(missing),
      steps = pilot(readings),
      truth = voyage.map((v) => v.place),
      ends = [copy.minute + 1, copy.minute + 20];
    const widest = Math.max(...steps.slice(4).map((s) => s.doubt)),
      at = silence + missing;
    return [
      f(
        copy.whatIsHeard,
        copy.whatIsHeardBody,
        plot([truth], [copy.trueDistance, copy.readings], copy.kilometres, {
          range: [0, 220],
          marks: readings,
          ends,
        }),
        copy.missingReadings + missing,
      ),
      f(
        copy.speedAppears,
        copy.speedAppearsBody,
        plot(
          [voyage.map((v) => v.speed), steps.map((s) => s.speed)],
          [copy.trueSpeed, copy.estimate],
          copy.kilometresPerMinute,
          {
            range: [6, 14],
            band: [
              steps.map((s) => s.speed - s.speedDoubt),
              steps.map((s) => s.speed + s.speedDoubt),
            ],
            ends,
          },
        ),
        bit(steps.at(-1).speed) + ' ± ' + bit(steps.at(-1).speedDoubt),
      ),
      f(
        copy.doubtGrows,
        copy.doubtGrowsBody,
        plot([steps.map((s) => s.doubt)], [copy.uncertaintyShort], copy.uncertaintyOfPlace, {
          range: [0, Math.max(4, Math.ceil(widest))],
          ends,
        }),
        copy.widest + bit(widest) + ' km',
      ),
      f(
        copy.distanceFromTruth,
        copy.distanceFromTruthBody,
        plot(
          [steps.map((s, i) => s.place - truth[i]), truth.map(() => 0)],
          [copy.estimate, copy.trueDistance, copy.readings],
          copy.errorInKm,
          {
            range: [-12, 12],
            band: [steps.map((s) => -s.doubt), steps.map((s) => s.doubt)],
            marks: readings.map((y, i) => y - truth[i]),
            ends,
          },
        ),
        copy.firstAfter + bit(steps[at].surprise) + ' km',
        { widest, speed: steps.at(-1).speed, surprise: steps[at].surprise },
      ),
    ];
  },
});

const sizes = [50, 200, 1000, 5000];
lab({
  id: 'particelle',
  name: copy.particelleTitle,
  control: [copy.particelleControl, copy.particelleSizes],
  intro: copy.particelleIntro,
  question: copy.particelleQuestion,
  instructions: copy.particelleInstructions,
  formula: 'wᵢ ∝ P(d ∣ xᵢ)',
  math: copy.particelleMath,
  quiz: {
    prompt: copy.particellePrompt,
    answers: copy.particelleAnswers,
    correct: 1,
    reason: copy.particelleExplanation,
  },
  run: (i) => {
    const clouds = swarm(sizes[i]),
      grids = exact();
    return [
      ...clouds.map(({ cloud, east, mean }, t) =>
        f(
          copy.echo + (t + 1) + ' · ' + bit(echoes[t]) + ' km',
          copy.echoBodies[t],
          plot([heap(cloud), shares(grids[t])], [copy.particles, copy.exact], copy.shareByPlace, {
            range: [0, 0.6],
            ends: [copy.westEnd, copy.eastEnd],
          }),
          copy.onTheEast + pct(east) + ' · ' + copy.meanPlace + fmt(mean, 1),
        ),
      ),
      f(
        copy.compareTheSides,
        copy.compareTheSidesBody,
        bars(
          clouds.map((_, t) => copy.echo + (t + 1)),
          clouds.map((c) => c.east),
          3,
          copy.probabilityOfEast,
        ),
        copy.exact + ' ' + grids.map((g) => pct(g.east)).join(' · '),
        { east: clouds.map((c) => c.east), exact: grids.map((g) => g.east) },
      ),
    ];
  },
});
