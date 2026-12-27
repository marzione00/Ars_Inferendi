// Misure disposte nel tempo. Le stesse funzioni servono al laboratorio, alle figure e ai test.
import { copy } from '../i18n/serie.js';
import { lab } from './registro.js';
import { nile, sunspots } from '../common/annali.js';
import { bars, fmt, frame as f, plot } from './grafica.js';

const sum = (a) => a.reduce((x, y) => x + y, 0);
export const mean = (a) => sum(a) / a.length;
export const variance = (a) => {
  const m = mean(a);
  return mean(a.map((x) => (x - m) ** 2));
};
export const correlation = (a, b) => {
  const p = mean(a),
    q = mean(b);
  return mean(a.map((x, i) => (x - p) * (b[i] - q))) / Math.sqrt(variance(a) * variance(b));
};
export function echoes(a, lags) {
  const m = mean(a),
    y = a.map((x) => x - m),
    total = sum(y.map((v) => v * v));
  return Array.from(
    { length: lags },
    (_, k) => sum(y.slice(k + 1).map((v, i) => v * y[i])) / total,
  );
}
// Un generatore fissato rende uguale per tutti ogni serie simulata.
export function chance(seed) {
  let s = seed;
  const uniform = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const normal = () => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
  return { uniform, normal };
}

// La cisterna. Ogni notte resta la frazione phi dello scarto e i prelievi aggiungono il loro.
export const share = 0.6;
export const spread = (phi) => 1 / (1 - phi * phi);
export const worth = (phi, days = 1) => -0.5 * Math.log2(1 - phi ** (2 * days));
const { normal } = chance(1927);
export const draws = Array.from({ length: 40 }, () => Number(normal().toFixed(1)));
export function follow(phi, shocks = draws, start = 0) {
  let x = start;
  return shocks.map((e) => (x = phi * x + e));
}
// Il registro dei consumi riceve il giorno dopo una parte di ciò che è stato attinto.
export const late = (theta) => theta / (1 + theta * theta);
export const undo = (theta, n) => Array.from({ length: n }, (_, k) => -((-theta) ** (k + 1)));

// Spesa in più, in bit per lettura, di chi prevede con la media, la differenza o la frazione.
export const century = 100;
export function strategies(phi) {
  const still = phi < 1;
  const flat = still ? spread(phi) : (century ** 2 - 1) / (6 * century),
    step = still ? 2 / (1 + phi) : 1;
  return [flat, step, 1].map((v) => Math.max(0, 0.5 * Math.log2(v)));
}

// Due valvole bloccate. I due livelli non hanno nulla in comune.
export const walk = (uniform, n = century) => {
  let x = 0;
  return Array.from({ length: n }, () => (x += uniform() < 0.5 ? -1 : 1));
};
export const differences = (a) => a.slice(1).map((x, i) => x - a[i]);
export function strangers(number) {
  const { uniform } = chance(97 * number + 5);
  for (let i = 0; i < 8; i++) uniform();
  const levels = [walk(uniform), walk(uniform)],
    steps = levels.map(differences);
  return { levels, steps, apparent: correlation(...levels), real: correlation(...steps) };
}
export function census(n = century, pairs = 10000) {
  const { uniform } = chance(1926);
  let levels = 0,
    steps = 0;
  for (let i = 0; i < pairs; i++) {
    const a = walk(uniform, n),
      b = walk(uniform, n);
    levels += Math.abs(correlation(a, b)) > 0.5;
    steps += Math.abs(correlation(differences(a), differences(b))) > 0.5;
  }
  return { levels: levels / pairs, steps: steps / pairs };
}

// Minimi quadrati sulle p misure precedenti.
export function solve(matrix, vector) {
  const a = matrix.map((row, i) => [...row, vector[i]]),
    n = a.length;
  for (let i = 0; i < n; i++) {
    const p = a.findIndex(
      (row, j) => j >= i && row.slice(0, n).some(Boolean) && Math.abs(row[i]) > 1e-12,
    );
    [a[i], a[p]] = [a[p], a[i]];
    for (let j = 0; j < n; j++)
      if (j !== i) {
        const k = a[j][i] / a[i][i];
        a[j] = a[j].map((v, c) => v - k * a[i][c]);
      }
  }
  return a.map((row, i) => row[n] / row[i]);
}
export function fit(series, p, skip = p) {
  const m = mean(series),
    y = series.map((v) => v - m),
    rows = y.slice(skip).map((_, i) => Array.from({ length: p }, (_, j) => y[skip + i - 1 - j])),
    target = y.slice(skip);
  const gram = Array.from({ length: p }, (_, i) =>
    Array.from({ length: p }, (_, j) => sum(rows.map((r) => r[i] * r[j]))),
  );
  const weights = p
    ? solve(
        gram,
        gram.map((_, i) => sum(rows.map((r, t) => r[i] * target[t]))),
      )
    : [];
  const errors = target.map((v, t) => v - sum(weights.map((w, j) => w * rows[t][j])));
  return { mean: m, weights, errors, error: Math.sqrt(mean(errors.map((e) => e * e))) };
}
// Dalle macchie solari del 1749–1924 alle ottantaquattro osservazioni successive.
export const past = sunspots.slice(49, 225),
  future = sunspots.slice(225);
export const orders = Array.from({ length: 6 }, (_, p) => {
  const model = fit(past, p, 5),
    n = model.errors.length,
    y = sunspots.map((v) => v - model.mean);
  const data = n * 0.5 * Math.log2(2 * Math.PI * Math.E * model.error ** 2),
    description = ((p + 2) / 2) * Math.log2(n);
  const misses = future.map((_, i) => {
    const t = 225 + i;
    return y[t] - sum(model.weights.map((w, j) => w * y[t - 1 - j]));
  });
  return {
    ...model,
    data,
    description,
    total: data + description,
    trial: Math.sqrt(mean(misses.map((e) => e * e))),
  };
});
export const period = ([a, b]) => (2 * Math.PI) / Math.acos(a / (2 * Math.sqrt(-b)));

// Il serbatoio che avrebbe reso costante la portata di un secolo intero.
export function storage(series) {
  const m = mean(series);
  let level = 0;
  const path = [0, ...series.map((v) => (level += v - m))];
  const size = Math.max(...path) - Math.min(...path);
  return {
    path,
    size,
    exponent: Math.log(size / Math.sqrt(variance(series))) / Math.log(series.length / 2),
  };
}
export const leap = 28;
export const levels = [nile.slice(0, leap), nile.slice(leap)];
export const levelled = levels.flatMap((part) => part.map((v) => v - mean(part)));

// Differenza di ordine d. Con d intero i pesi finiscono, con d frazionario non finiscono mai.
export function fractional(d, n) {
  const w = [1];
  while (w.length < n) w.push((w.at(-1) * (w.length - 1 - d)) / w.length);
  return w.map((v) => v + 0);
}
export function echo(d, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r *= (i - 1 + d) / (i - d);
  return r;
}
export function effective(d, n = century) {
  let r = 1,
    total = 1;
  for (let k = 1; k < n; k++) {
    r *= (k - 1 + d) / (k - d);
    total += 2 * (1 - k / n) * r;
  }
  return n / total;
}

// Previsione a più giorni, con la valvola che funziona e con la valvola bloccata.
export const today = 4;
export function ahead(phi, days) {
  const error = phi < 1 ? (1 - phi ** (2 * days)) / (1 - phi * phi) : days;
  return { value: today * phi ** days, error: Math.sqrt(error) };
}

const bit = (x) => fmt(x),
  range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
lab({
  id: 'ieri',
  name: copy.ieriTitle,
  control: [copy.ieriControl, 0, 90, 10, 60, '%'],
  intro: copy.ieriIntro,
  question: copy.ieriQuestion,
  instructions: copy.ieriInstructions,
  formula: 'xₜ = φ xₜ₋₁ + eₜ',
  math: copy.ieriMath,
  quiz: {
    prompt: copy.ieriPrompt,
    answers: copy.ieriAnswers,
    correct: 2,
    reason: copy.ieriExplanation,
  },
  run: (v) => {
    const phi = v / 100,
      total = spread(phi),
      saving = worth(phi);
    return [
      f(
        copy.fortyMornings,
        copy.fortyMorningsBody,
        plot([follow(phi)], [copy.level], copy.deviationInCentimetres, {
          range: [-4, 4],
          ends: [copy.dayOne, copy.dayForty],
        }),
        copy.kept + v + '%',
      ),
      f(
        copy.compareTwoMornings,
        copy.compareTwoMorningsBody,
        bars(
          range(4, (k) => copy.lag[k]),
          range(4, (k) => phi ** (k + 1)),
          0,
          copy.correlationWithToday,
          bit,
        ),
        'ρ₁ = ' + bit(phi) + ' · ρ₂ = ' + bit(phi ** 2),
      ),
      f(
        copy.measureTheSpread,
        copy.measureTheSpreadBody,
        bars([copy.withdrawals, copy.level], [1, total], 1, copy.varianceTitle, bit),
        '1 / (1 − ' + bit(phi ** 2) + ') = ' + bit(total),
      ),
      f(
        copy.countTheBits,
        copy.countTheBitsBody,
        bars(
          range(4, (k) => copy.after[k]),
          range(4, (k) => worth(phi, k + 1)),
          0,
          copy.informationInBits,
          bit,
        ),
        '½ log₂ ' + bit(total) + ' = ' + bit(saving) + ' bit',
        { phi, total, saving },
      ),
    ];
  },
});

lab({
  id: 'estranee',
  name: copy.estraneeTitle,
  control: [copy.estraneeControl, 1, 12, 1, 7, ''],
  intro: copy.estraneeIntro,
  question: copy.estraneeQuestion,
  instructions: copy.estraneeInstructions,
  formula: '∇xₜ = xₜ − xₜ₋₁',
  math: copy.estraneeMath,
  quiz: {
    prompt: copy.estraneePrompt,
    answers: copy.estraneeAnswers,
    correct: 1,
    reason: copy.estraneeExplanation,
  },
  run: (number) => {
    const pair = strangers(number),
      two = [copy.helion, copy.vesper],
      ends = [copy.dayOne, copy.dayHundred];
    return [
      f(
        copy.twoLevels,
        copy.twoLevelsBody,
        plot(pair.levels, two, copy.deviationInCentimetres, { ends }),
        copy.apparent + bit(pair.apparent),
      ),
      f(
        copy.takeDifferences,
        copy.takeDifferencesBody,
        plot(
          pair.steps.map((a) => a.slice(0, 30)),
          two,
          copy.dailyChanges,
          { range: [-1.6, 1.6], ends: [copy.dayTwo, copy.dayThirtyOne] },
        ),
        copy.real + bit(pair.real),
      ),
      f(
        copy.compareTheCorrelations,
        copy.compareTheCorrelationsBody,
        bars([copy.levels, copy.changes], [pair.apparent, pair.real], 0, copy.correlation, bit),
        copy.manyPairs,
        { apparent: pair.apparent, real: pair.real },
      ),
    ];
  },
});

lab({
  id: 'frazione',
  name: copy.frazioneTitle,
  control: [copy.frazioneControl, 0.05, 0.45, 0.05, 0.4, ''],
  intro: copy.frazioneIntro,
  question: copy.frazioneQuestion,
  instructions: copy.frazioneInstructions,
  formula: '(1 − B)ᵈ xₜ = eₜ',
  math: copy.frazioneMath,
  quiz: {
    prompt: copy.frazionePrompt,
    answers: copy.frazioneAnswers,
    correct: 0,
    reason: copy.frazioneExplanation,
  },
  run: (d) => {
    const first = echo(d, 1),
      weights = fractional(d, 5),
      n = effective(d);
    return [
      f(
        copy.weighThePast,
        copy.weighThePastBody,
        bars(['1', 'B', 'B²', 'B³', 'B⁴'], weights, 0, copy.weightsOfDifference, bit),
        '−d = ' + bit(-d),
      ),
      f(
        copy.followTheEcho,
        copy.followTheEchoBody,
        plot(
          [range(40, (k) => echo(d, k + 1)), range(40, (k) => first ** (k + 1))],
          [copy.fractionalShort, copy.valveShort],
          copy.correlationByLag,
          { range: [0, 1], ends: [copy.lagOne, copy.lagForty] },
        ),
        'ρ₁ = d / (1 − d) = ' + bit(first),
      ),
      f(
        copy.lookFarBack,
        copy.lookFarBackBody,
        bars(
          [1, 10, 100].map((k) => copy.lagName + k),
          [1, 10, 100].map((k) => echo(d, k)),
          2,
          copy.correlation,
          bit,
        ),
        'ρ₁₀₀ = ' + bit(echo(d, 100)) + ' · ' + copy.valveWouldLeave + bit(first ** 100),
      ),
      f(
        copy.weighTheMean,
        copy.weighTheMeanBody,
        bars([copy.collected, copy.equivalent], [100, n], 1, copy.valuesInAMean, (x) => fmt(x, 1)),
        copy.hundredAreWorth + fmt(n, 1),
        { d, first, far: echo(d, 100), effective: n },
      ),
    ];
  },
});

lab({
  id: 'orizzonte',
  name: copy.orizzonteTitle,
  control: [copy.orizzonteControl, 1, 12, 1, 3, ''],
  intro: copy.orizzonteIntro,
  question: copy.orizzonteQuestion,
  instructions: copy.orizzonteInstructions,
  formula: 'E[xₜ₊ₕ ∣ xₜ] = φʰ xₜ',
  math: copy.orizzonteMath,
  quiz: {
    prompt: copy.orizzontePrompt,
    answers: copy.orizzonteAnswers,
    correct: 1,
    reason: copy.orizzonteExplanation,
  },
  run: (days) => {
    const both = [copy.working, copy.blocked],
      at = [share, 1].map((phi) => ahead(phi, days)),
      steps = range(13, (h) => h);
    const fan = (phi, side) =>
      steps.map((h) => (h ? ahead(phi, h).value + side * 2 * ahead(phi, h).error : today));
    return [
      f(
        copy.expectedLevel,
        copy.expectedLevelBody,
        bars(
          both,
          at.map((a) => a.value),
          0,
          copy.levelAfter + days,
          bit,
        ),
        '4 · 0,6ʰ'.replace(',', copy.mark) + ' = ' + bit(at[0].value),
      ),
      f(
        copy.expectedError,
        copy.expectedErrorBody,
        bars(
          both,
          at.map((a) => a.error),
          1,
          copy.typicalError,
          bit,
        ),
        '√' + days + ' = ' + bit(at[1].error),
      ),
      f(
        copy.workingFan,
        copy.workingFanBody,
        plot([steps.map((h) => today * share ** h)], [copy.working], copy.twelveDays, {
          range: [-5, 13],
          band: [fan(share, -1), fan(share, 1)],
          ends: [copy.now, copy.afterTwelve],
        }),
        bit(at[0].value) + ' ± ' + bit(2 * at[0].error),
      ),
      f(
        copy.blockedFan,
        copy.blockedFanBody,
        plot([steps.map(() => today)], [copy.blocked], copy.twelveDays, {
          range: [-5, 13],
          band: [fan(1, -1), fan(1, 1)],
          ends: [copy.now, copy.afterTwelve],
        }),
        copy.stillWorth + bit(worth(share, days)) + ' bit',
        { value: at[0].value, errors: at.map((a) => a.error), worth: worth(share, days) },
      ),
    ];
  },
});
