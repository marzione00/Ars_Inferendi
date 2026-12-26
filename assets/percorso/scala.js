import { closingQuote, locale } from '../i18n/locale.js';
import { copy } from '../i18n/scala.js';
import { lab } from './registro.js';
import { series, bits, softmax, sum, tokens, run, evaluate, test, vocab, V, D } from './decoder.js';
import { w, prompt, at, best } from './modello.js';
import {
  G,
  C,
  T,
  M,
  frame as f,
  row,
  bars,
  grid,
  flow,
  fmt,
  pct,
  vec,
  text,
  tile,
  rect,
  line,
  dot,
} from './grafica.js';

export const sizes = [
  [8, 256, 4096, 1e8],
  [8, 512, 4096, 1e8],
  [16, 512, 4096, 1e8],
  [16, 512, 32000, 1e8],
  [16, 512, 32000, 1e9],
  [32, 4096, 32000, 1e11],
];
const int = (x) => x.toLocaleString(locale);
lab({
  id: 'dimensioni',
  name: copy.dimensioniTitle,
  control: [copy.blocksDLexiconToken, sizes.map((a) => a.map(int).join(' · '))],
  intro: copy.dimensioniIntro,
  question: copy.dimensioniQuestion,
  instructions: copy.dimensioniInstructions,
  formula: 'N ≈ Vd + 12Ld²',
  math: copy.dimensioniMath,
  quiz: {
    prompt: copy.dimensioniPrompt,
    answers: copy.dimensioniAnswers,
    correct: 1,
    reason: copy.dimensioniExplanation,
  },
  run: (i) => {
    const [l, d, v, p] = sizes[i],
      m = [v * d, 4 * l * d * d, 8 * l * d * d],
      n = sum(m);
    return [0, 1, 2]
      .map((j) =>
        f(
          [copy.sharedTable, copy.attention, copy.feedForwardNetwork][j],
          [
            copy.oneLineOfDCoordinatesFor,
            copy.fourSquareArraysPerBlockFor,
            copy.eachBlockWidensFromDTo,
          ][j],
          bars(
            [copy.table, copy.attention, copy.network],
            m.map((v, k) => (k <= j ? v / 2 ** 19 : 0)),
            j,
            copy.weightEstimateInMibFp16,
            (t) => fmt(t, 1),
          ),
          int(sum(m.slice(0, j + 1))) + copy.estimatedParameters,
        ),
      )
      .concat(
        f(
          copy.computeEstimate,
          copy.oneProductAndOneSumPer,
          flow(
            [copy.parameters, 'Token', 'FLOP'],
            [n.toExponential(2), p.toExponential(), (6 * n * p).toExponential(2)],
            2,
            copy.approximation6np,
          ),
          fmt(n / 2 ** 19, 2) + copy.mibOfWeights + (6 * n * p).toExponential(3) + ' FLOP',
        ),
      );
  },
});

lab({
  id: 'rope',
  name: copy.ropeTitle,
  control: [copy.relativeDistance, 0, 12, 1, 3, ''],
  intro: copy.ropeIntro,
  question: copy.ropeQuestion,
  instructions: copy.ropeInstructions,
  formula: 'R(iθ)ᵀ R(jθ) = R((j−i)θ)',
  math: copy.ropeMath,
  quiz: {
    prompt: copy.ropePrompt,
    answers: copy.ropeAnswers,
    correct: 1,
    reason: copy.ropeExplanation,
  },
  run: (d) => {
    const angle = Math.PI / 6,
      point = (t) => [260 + 80 * Math.cos(t * angle), 115 - 80 * Math.sin(t * angle)];
    return [0, 1, 3, 6].map((i) => {
      const [x, y] = point(i),
        [u, v] = point(i + d);
      const a =
        Math.cos(i * angle) * Math.cos((i + d) * angle) +
        Math.sin(i * angle) * Math.sin((i + d) * angle);
      return f(
        copy.positions2 + i + copy.and + (i + d),
        copy.inAmberTheQueryAndIn,
        '<circle cx="260" cy="115" r="80" fill="none" stroke="' +
          M +
          '"/>' +
          line(162, 115, 358, 115) +
          line(260, 17, 260, 213) +
          line(260, 115, x, y, G, 6) +
          line(260, 115, u, v, C, 3) +
          dot(x, y, G, 8) +
          dot(u, v, C, 5) +
          text(74, 114, 'Q · ' + i * 30 + '°', G) +
          text(444, 114, 'K · ' + (i + d) * 30 + '°', C),
        copy.dotProductCos + d * 30 + '°) = ' + fmt(a, 5),
      );
    });
  },
});

export function cachedCheck(n) {
  const ids = tokens('il cane del vicino abbaia . i gatti del custode miagolano .').slice(0, n + 1);
  const cache = {};
  run(w, ids.slice(0, n), { cache });
  const next = run(w, ids.slice(n), { cache });
  const full = run(w, ids);
  return {
    cache,
    ids,
    err: Math.max(...at(full.logits, V).map((x, i) => Math.abs(x - next.logits[i]))),
    next,
  };
}
lab({
  id: 'cache',
  name: copy.cacheTitle,
  control: [copy.initialLength, 1, 12, 1, 5, ' token'],
  intro: copy.cacheIntro,
  question: copy.cacheQuestion,
  instructions: copy.cacheInstructions,
  formula: copy.cacheFormula,
  math: copy.cacheMath,
  quiz: {
    prompt: copy.cachePrompt,
    answers: copy.cacheAnswers,
    correct: 1,
    reason: copy.cacheExplanation,
  },
  run: (n) => {
    const { ids, next, err } = cachedCheck(n);
    return series(3, (j) =>
      f(
        [copy.readThePrefix, copy.append + vocab[ids.at(-1)] + closingQuote, copy.numericalCheck][
          j
        ],
        [
          copy.storeKeysAndValuesForEach,
          copy.theDecoderOnlyProjectsTheAdded + n + copy.keyProjectionsAndAsManyValues,
          copy.compareAll26LogitsAgainstA,
        ][j],
        text(
          260,
          34,
          copy.memoryPerBlock + (j ? n + 1 : n) + (j || n > 1 ? copy.positions : copy.onePosition),
        ) +
          ['K', 'V']
            .map(
              (l, k) =>
                text(37, 103 + k * 66, l, C) +
                series(n + Number(j > 0), (p) =>
                  rect(64 + 33 * p, 73 + 66 * k, 26, 44, p === n ? G : C, p === n ? G : C, 0.5),
                ).join(''),
            )
            .join(''),
        j < 2
          ? copy.totalFp16Estimate + (n + Number(j > 0)) * 256 + copy.bytes
          : copy.maximumDifference + err.toExponential(2) + copy.choice + vocab[best(next.next)],
      ),
    );
  },
});

lab({
  id: 'gqa',
  name: copy.gqaTitle,
  control: [copy.architecture, ['MHA · 8', 'GQA · 2', 'MQA · 1']],
  intro: copy.gqaIntro,
  question: copy.gqaQuestion,
  instructions: copy.gqaInstructions,
  formula: copy.gqaFormula,
  math: copy.gqaMath,
  quiz: {
    prompt: copy.gqaPrompt,
    answers: copy.gqaAnswers,
    correct: 1,
    reason: copy.gqaExplanation,
  },
  run: (i) => {
    const h = [8, 2, 1][i],
      m = 2 * 12 * 1024 * h * 64 * 2;
    const x = (j, n) => 30 + (460 * (j + 0.5)) / n;
    return series(8, (t) =>
      f(
        'Query ' + (t + 1),
        copy.eachQueryIsAssignedToA,
        text(260, 27, copy.value8QueryHeads) +
          series(
            8,
            (j) =>
              line(
                x(j, 8),
                70,
                x(Math.floor((j * h) / 8), h),
                152,
                j <= t ? G : M,
                j === t ? 4 : 1.6,
              ) + dot(x(j, 8), 65, j <= t ? G : M, 11),
          ).join('') +
          series(
            h,
            (j) => rect(x(j, h) - 18, 151, 36, 26, C) + text(x(j, h), 170, 'KV', C, 16),
          ).join('') +
          text(
            260,
            211,
            h +
              (h === 1 ? copy.oneGroup : copy.groups) +
              8 / h +
              (h === 8 ? copy.oneQueryPerGroup : copy.queriesPerGroup),
            C,
          ),
        copy.estimatedCache + m / 2 ** 20 + ' MiB · ' + int(m / 2) + copy.numbers,
      ),
    );
  },
});

lab({
  id: 'esperti',
  name: copy.espertiTitle,
  control: [copy.selection, ['Top 1', 'Top 2']],
  intro: copy.espertiIntro,
  question: copy.espertiQuestion,
  instructions: copy.espertiInstructions,
  formula: copy.espertiFormula,
  math: copy.espertiMath,
  quiz: {
    prompt: copy.espertiPrompt,
    answers: copy.espertiAnswers,
    correct: 1,
    reason: copy.espertiExplanation,
  },
  run: (m) => {
    const n = m + 1,
      load = [0, 0, 0],
      scores = [
        [3, 1, 0],
        [2, 1, 0],
        [1, 2, 0],
        [3, 0, 1],
        [2, 1, 0],
        [1, 0, 3],
      ];
    return scores.map((s, i) => {
      const which = [0, 1, 2].sort((a, b) => s[b] - s[a]).slice(0, n);
      which.forEach((j) => load[j]++);
      const mix = softmax(which.map((j) => s[j]));
      return f(
        'Token ' + (i + 1) + ' · ' + ['il', 'cane', 'del', 'vicino', 'abbaia', '.'][i],
        copy.exampleScores +
          vec(s) +
          copy.theRouterSelects +
          which.map((j) => 'E' + (j + 1)).join(copy.and) +
          copy.andNormalizesAmongTheSelectedWeights +
          vec(mix) +
          '.',
        bars(['E1', 'E2', 'E3'], load, which[0], copy.tokensReceivedSoFar, (v) => v),
        copy.value4MTotal + (n + 1) + copy.mActivePerToken,
      );
    });
  },
});

export function quantize(u, b) {
  const max = 2 ** (b - 1) - 1,
    scale = Math.max(...u.map(Math.abs)) / max || 1;
  const codes = u.map((x) => Math.round(x / scale));
  return {
    scale,
    codes,
    values: codes.map((x) => x * scale),
    bytes: 4 + Math.ceil((u.length * b) / 8),
  };
}
lab({
  id: 'quantizzazione',
  name: copy.quantizzazioneTitle,
  control: [copy.precision, [copy.value8Bits, copy.value4Bits, copy.value2Bits], 1],
  intro: copy.quantizzazioneIntro,
  question: copy.quantizzazioneQuestion,
  instructions: copy.quantizzazioneInstructions,
  formula: copy.quantizzazioneFormula,
  math: copy.quantizzazioneMath,
  quiz: {
    prompt: copy.quantizzazionePrompt,
    answers: copy.quantizzazioneAnswers,
    correct: 1,
    reason: copy.quantizzazioneExplanation,
  },
  run: (i) => {
    const b = [8, 4, 2][i],
      a = quantize(w.U, b),
      base = evaluate(w, test),
      loss = evaluate({ ...w, U: a.values }, test);
    return [w.U, a.codes, a.values]
      .map((x, j) =>
        f(
          [copy.originalWeights, copy.integers, copy.reconstruction][j],
          copy.first32CellsOfTheFinal + fmt(a.scale, 6) + '.',
          text(260, 30, ['Float32', copy.codesUsing + b + ' bit', copy.restoredValues][j]) +
            tile(x.slice(0, 32)) +
            text(260, 209, vec(x.slice(0, 5)), C),
          copy.firstCell +
            fmt(x[0], 6) +
            ' · ' +
            (j ? a.bytes : w.U.length * 4) +
            copy.theoreticalBytes,
        ),
      )
      .concat(
        f(
          copy.measureOnTheTestSet,
          copy.itOnlyReplacesUFourBytes,
          bars([copy.original, copy.reduced], [base, loss], 1, copy.testBitsPerToken, (x) =>
            fmt(x, 4),
          ),
          copy.change + fmt(loss - base, 5) + ' bit/token',
          { bytes: a.bytes, testDelta: loss - base },
        ),
      );
  },
});
