import { copy } from '../i18n/strati.js';
import { lab } from './registro.js';
import { bits, softmax } from './decoder.js';
import {
  G,
  C,
  R,
  M,
  frame as f,
  row,
  bars,
  flow,
  fmt,
  pct,
  vec,
  text,
  line,
  dot,
} from './grafica.js';
import { range, logistic, sum } from '../common/numeri.js';

lab({
  id: 'derivata',
  name: copy.derivataTitle,
  control: [copy.distance, 0.05, 1, 0.05, 0.5, ''],
  intro: copy.derivataIntro,
  question: copy.derivataQuestion,
  instructions: copy.derivataInstructions,
  formula: 'L′(w) ≈ [L(w+ε) − L(w−ε)] / (2ε)',
  math: copy.derivataMath,
  quiz: {
    prompt: copy.derivataPrompt,
    answers: copy.derivataAnswers,
    correct: 0,
    reason: copy.derivataExplanation,
  },
  run: (e) => {
    const loss = (w) => (w - 3) ** 2 / 2,
      x = (w) => 47 + w * 112,
      y = (w) => 189 - 36 * loss(w),
      a = 1 - e,
      b = 1 + e;
    const chart =
      line(47, 189, 495, 189) +
      range(80, (j) => line(x(j / 20), y(j / 20), x((j + 1) / 20), y((j + 1) / 20), C, 3)).join(
        '',
      ) +
      text(320, 35, 'L(w) = (w − 3)² / 2') +
      text(x(3), 214, '3');
    return [a, b, 1].map((w, i) =>
      f(
        [copy.testOnTheLeft, copy.testOnTheRight, copy.compareSlopes][i],
        i < 2 ? copy.measureTheLossWithoutUpdatingW : copy.theSecantHasTheSameInclination,
        chart +
          dot(x(3), y(3), C) +
          (i === 2 ? line(x(a), y(a), x(b), y(b), G, 4) : '') +
          [a, b, 1]
            .slice(0, i + 1)
            .map((z) => dot(x(z), y(z), G))
            .join(''),
        i < 2
          ? 'L(' + fmt(w) + ') = ' + fmt(loss(w), 5)
          : 'ΔL / (2ε) = ' + fmt((loss(b) - loss(a)) / (2 * e)) + ' · L′(1) = −2',
      ),
    );
  },
});

const pairs = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ],
  relu = (x) => Math.max(0, x);
lab({
  id: 'xor',
  name: copy.xorTitle,
  control: [copy.rule, [copy.atLeastOne, copy.both, copy.twoRelus]],
  intro: copy.xorIntro,
  question: copy.xorQuestion,
  instructions: copy.xorInstructions,
  formula: 'XOR = ReLU(x−y) + ReLU(y−x)',
  math: copy.xorMath,
  quiz: {
    prompt: copy.xorPrompt,
    answers: copy.xorAnswers,
    correct: 1,
    reason: copy.xorExplanation,
  },
  run: (v) => {
    let errors = 0;
    return pairs.map(([x, y], i) => {
      const pred = v === 2 ? relu(x - y) + relu(y - x) : Number(x + y >= v + 1),
        target = x ^ y;
      errors += Number(pred !== target);
      const pts = pairs
        .map(([a, b], j) => dot(69 + 146 * a, 186 - 146 * b, a !== b ? C : G, j === i ? 15 : 8))
        .join('');
      return f(
        copy.card + (i + 1),
        copy.bluePointsRequire1Amber0 +
          (v === 2 ? copy.theTwoComparisonsTurnOnThe : copy.theLineDividesTheZeroAnd),
        line(69, 186, 215, 186) +
          line(69, 186, 69, 40) +
          (v === 0
            ? line(46, 136, 137, 227)
            : v === 1
              ? line(142, 40, 215, 113)
              : line(69, 186, 215, 40, M)) +
          pts +
          text(376, 59, copy.input2 + vec([x, y])) +
          text(376, 119, copy.prediction + pred, pred === target ? C : R, 24) +
          text(376, 177, copy.target + target),
        copy.errorsSoFar + errors + ' / ' + (i + 1),
      );
    });
  },
});

lab({
  id: 'mlp',
  name: copy.mlpTitle,
  control: [
    copy.cardAndActivation,
    [...pairs, ...pairs].map(
      ([x, y], i) => x + ' · ' + y + (i < 4 ? copy.withRelu : copy.withoutRelu),
    ),
    1,
  ],
  intro: copy.mlpIntro,
  question: copy.mlpQuestion,
  instructions: copy.mlpInstructions,
  formula: 'y = W₂ ReLU(W₁x + b₁) + b₂',
  math: copy.mlpMath,
  quiz: {
    prompt: copy.mlpPrompt,
    answers: copy.mlpAnswers,
    correct: 0,
    reason: copy.mlpExplanation,
  },
  run: (i) => {
    const [x, y] = pairs[i % 4],
      raw = [x - y, y - x],
      h = i < 4 ? raw.map(relu) : raw;
    const values = [vec([x, y]), vec(raw), vec(h), sum(h)];
    return [
      copy.input,
      copy.weightMatrix,
      i < 4 ? copy.rectification : copy.linearStep,
      copy.reading,
    ].map((name, j) =>
      f(
        name,
        [
          copy.twoBinaryCommandsFormTheInitial,
          copy.useTheRows11And,
          i < 4 ? copy.eliminateNegativeContributions : copy.itAlsoRetainsNegativeContributions,
          copy.theFinalTwoWeightsAreWorth,
        ][j],
        flow(
          ['x, y', 'Wx', i < 4 ? 'ReLU' : copy.identity, copy.sum2],
          values.map((z, k) => (k > j ? '?' : z)),
          j,
          copy.value2Inputs2Neurons1Output,
        ),
        copy.currentValue + values[j],
      ),
    );
  },
});

lab({
  id: 'softmax',
  name: copy.softmaxTitle,
  control: [copy.scoreForAbbaia, -4, 4, 0.1, 1, ''],
  intro: copy.softmaxIntro,
  question: copy.softmaxQuestion,
  instructions: copy.softmaxInstructions,
  formula: 'pᵢ = exp(zᵢ) / Σ exp(zⱼ)',
  math: copy.softmaxMath,
  quiz: {
    prompt: copy.softmaxPrompt,
    answers: copy.softmaxAnswers,
    correct: 1,
    reason: copy.softmaxExplanation,
  },
  run: (z) => {
    const logits = [z, 0, 0],
      weights = logits.map(Math.exp),
      p = softmax(logits),
      names = ['abbaia', 'abbaiano', 'dorme'];
    return [logits, weights, p].map((a, i) =>
      f(
        [copy.scores, copy.exponentials, copy.distribution][i],
        [copy.theScoresHaveNoSumOr, copy.itTurnsEachNumberIntoA, copy.divideAllTheWeightsByTheir][
          i
        ],
        bars(
          names,
          a,
          0,
          ['Logit', copy.weights, copy.probability][i],
          i === 2 ? pct : (x) => fmt(x),
        ),
        [vec(logits), copy.sum + fmt(sum(weights)), copy.costOfAbbaia + fmt(bits(p[0])) + ' bit'][
          i
        ],
      ),
    );
  },
});

lab({
  id: 'ottimizzatori',
  name: copy.ottimizzatoriTitle,
  control: [copy.update2, [copy.sgdOneYes, copy.sgdBatch, copy.adamBatch]],
  intro: copy.ottimizzatoriIntro,
  question: copy.ottimizzatoriQuestion,
  instructions: copy.ottimizzatoriInstructions,
  formula: 'SGD · w′ = w − ηg',
  math: copy.ottimizzatoriMath,
  quiz: {
    prompt: copy.ottimizzatoriPrompt,
    answers: copy.ottimizzatoriAnswers,
    correct: 2,
    reason: copy.ottimizzatoriExplanation,
  },
  run: (i) => {
    const target = i ? 0.75 : 1,
      g = (0.5 - target) / Math.LN2,
      w = (-0.2 * g) / (i === 2 ? Math.abs(g) + 1e-8 : 1),
      q = logistic(w);
    return [
      f(
        copy.readTheTargets,
        copy.theModelStartsAtW0,
        row([copy.yes, copy.yes, copy.yes, 'No'], i ? [0, 1, 2, 3] : [0], 110),
        copy.q05AverageCost1,
      ),
      f(
        copy.backToTheWeight,
        copy.itDerivesFromTheLogitThe,
        flow([copy.initialQ, copy.meanY, copy.gradient], [0.5, fmt(target), fmt(g, 4)], 2),
        'g = (' + fmt(0.5) + ' − ' + fmt(target) + ') / ln 2',
      ),
      f(
        copy.update,
        i === 2 ? copy.onTheFirstStepAdamUses : copy.subtract02TimesTheGradient,
        bars([copy.first, copy.after], [0.5, q], 1, copy.probabilityOfYes),
        'w = ' + fmt(w, 4) + ' · ' + fmt(0.75 * bits(q) + 0.25 * bits(1 - q)) + copy.bitsExample,
      ),
    ];
  },
});

lab({
  id: 'vettori',
  name: copy.vettoriTitle,
  control: [copy.queryWord, ['cane', 'cucciolo', 'gatto']],
  intro: copy.vettoriIntro,
  question: copy.vettoriQuestion,
  instructions: copy.vettoriInstructions,
  formula: copy.vettoriFormula,
  math: copy.vettoriMath,
  quiz: {
    prompt: copy.vettoriPrompt,
    answers: copy.vettoriAnswers,
    correct: 1,
    reason: copy.vettoriExplanation,
  },
  run: (idx) => {
    let words = [
        [0.2, 0.1],
        [-0.2, 0.1],
        [0.1, -0.1],
      ],
      out = [
        [0.3, 0.1],
        [-0.3, -0.1],
      ];
    const names = ['cane', 'cucciolo', 'gatto'];
    return range(11, (step) => {
      const red = words.map((x) => softmax(out.map((w) => w[0] * x[0] + w[1] * x[1])));
      const z = words[idx],
        dist = words.map((a, i) => (i === idx ? Infinity : Math.hypot(a[0] - z[0], a[1] - z[1])));
      const state = f(
        copy.updates + step,
        copy.threeTrainingPairsLinkCaneAnd,
        bars(
          names,
          red.map((x) => x[0]),
          idx,
          copy.probabilityOfAbbaia,
        ),
        names[idx] +
          ' ' +
          vec(z) +
          copy.nearestNeighbour +
          names[dist.indexOf(Math.min(...dist))] +
          copy.cost +
          fmt(bits(red[idx][idx === 2 ? 1 : 0])) +
          ' bit',
      );
      const err = red.map((p, i) => p[0] - Number(i !== 2)),
        rate = 0.75 / 3;
      const next = words.map((a, i) =>
        a.map((v, k) => v - rate * err[i] * (out[0][k] - out[1][k])),
      );
      out = out.map((w, j) =>
        w.map((v, k) => v - rate * (j ? -1 : 1) * sum(err.map((e, i) => e * words[i][k]))),
      );
      words = next;
      return state;
    });
  },
});
