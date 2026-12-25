import { copy } from '../i18n/attenzione.js';
import { lab } from './registro.js';
import { series, bits, softmax, sum, tokens, run, evaluate, test, vocab } from './decoder.js';
import { w, prompt, at } from './modello.js';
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
} from './grafica.js';

const labels = prompt.split(' '),
  X = [
    [1, 0],
    [1, 1],
    [0, 1],
    [1, -1],
  ];
const key = ([a, b]) => [b, a],
  value = ([a, b]) => [a, 2 * b],
  dot = (x, y) => x[0] * y[0] + x[1] * y[1];
export function attention(x = X, mask = true) {
  const raw = x.map((q) => x.map((k, j) => dot(q, key(k)) / Math.SQRT2));
  const weights = raw.map((r, i) => softmax(r.map((z, j) => (mask && j > i ? -Infinity : z))));
  const result = weights.map((p) => [0, 1].map((d) => sum(p.map((a, j) => a * value(x[j])[d]))));
  return { raw, weights, result };
}
lab({
  id: 'qkv',
  name: copy.qkvTitle,
  control: [copy.startingToken, labels, 3],
  intro: copy.qkvIntro,
  question: copy.qkvQuestion,
  instructions: copy.qkvInstructions,
  formula: 'q = xWQ, k = xWK, v = xWV',
  math: copy.qkvMath,
  quiz: {
    prompt: copy.qkvPrompt,
    answers: copy.qkvAnswers,
    correct: 2,
    reason: copy.qkvExplanation,
  },
  run: (i) => {
    const q = X[i],
      k = key(q),
      v = value(q);
    return [
      f(
        copy.selectAToken,
        copy.eachWordHasTwoHandAssigned,
        row(labels, i, 67) + row(X.map(vec), i, 151),
        'x = ' + vec(q),
      ),
      ...['Query', copy.key, copy.value].map((name, j) =>
        f(
          name,
          [
            copy.theFirstProjectionCopiesTheTwo,
            copy.theSecondExchangesTheComponents,
            copy.theThirdDoublesTheSecondCoordinate,
          ][j],
          flow(
            ['Query', 'Key', 'Value'],
            [q, k, v].map((r, z) => (z <= j ? vec(r) : '…')),
            j,
            labels[i] + '   ' + vec(q),
          ),
          name + ' = ' + vec([q, k, v][j]),
        ),
      ),
      f(
        copy.lookUpTheKeys,
        copy.multiplyTheChosenQueryForEach,
        bars(
          labels,
          X.map((x) => dot(q, key(x))),
          1,
          copy.dotProducts,
          (x) => fmt(x),
        ),
        copy.withCane + vec(q) + ' · ' + vec(key(X[1])) + ' = ' + dot(q, key(X[1])),
      ),
    ];
  },
});

lab({
  id: 'attenzione',
  name: copy.attenzioneTitle,
  control: [copy.causalRow, labels, 3],
  intro: copy.attenzioneIntro,
  question: copy.attenzioneQuestion,
  instructions: copy.attenzioneInstructions,
  formula: copy.attenzioneFormula,
  math: copy.attenzioneMath,
  quiz: {
    prompt: copy.attenzionePrompt,
    answers: copy.attenzioneAnswers,
    correct: 1,
    reason: copy.attenzioneExplanation,
  },
  run: (i) => {
    const { raw, weights, result } = attention();
    const masked = weights.map((a, r) => a.map((v, c) => (c > r ? null : v)));
    return [
      f(
        copy.adjustTheScale,
        copy.eachRowIsAQueryEach,
        grid(raw, labels, i, copy.productDividedBy2),
        vec(raw[i]),
      ),
      f(
        copy.hideTheFuture,
        copy.columnsToTheRightOfThe,
        grid(masked, labels, i, copy.causalWeights),
        copy.rowSum + fmt(sum(weights[i])),
      ),
      ...[0, 1].map((d) =>
        f(
          copy.component + (d + 1),
          copy.forEachTokenMultiplyTheWeight,
          bars(
            labels,
            X.map((x, j) => weights[i][j] * value(x)[d]),
            i,
            copy.contributionsToTheAverage,
            (x) => fmt(x),
          ),
          d
            ? copy.finalVector +
                vec(result[i]) +
                ' · ' +
                result[i].map((x) => fmt(x)).join(copy.and)
            : copy.firstCoordinate2 + fmt(result[i][0]),
        ),
      ),
    ];
  },
});

lab({
  id: 'causalita',
  name: copy.causalitaTitle,
  control: [
    copy.readAndEdit,
    [copy.fullSwap, copy.causalSwap, copy.fullReplace, copy.causalReplace],
    3,
  ],
  intro: copy.causalitaIntro,
  question: copy.causalitaQuestion,
  instructions: copy.causalitaInstructions,
  formula: copy.causalitaFormula,
  math: copy.causalitaMath,
  quiz: {
    prompt: copy.causalitaPrompt,
    answers: copy.causalitaAnswers,
    correct: 1,
    reason: copy.causalitaExplanation,
  },
  run: (s) => {
    const mask = s % 2 === 1,
      swap = s < 2;
    const a = attention(X, mask),
      b = attention(swap ? [X[0], X[1], X[3], X[2]] : [...X.slice(0, 3), [-2, 1]], mask);
    return [a, b].map(({ result, weights }, j) => {
      const names = j
        ? swap
          ? ['il', 'cane', 'vicino', 'del']
          : ['il', 'cane', 'del', 'gatto']
        : labels;
      const delta = Math.hypot(...result[1].map((v, k) => v - a.result[1][k]));
      return f(
        j ? copy.changeTheFuture : copy.recordTheSecondRelease,
        j
          ? swap
            ? copy.withoutPositionsPermutingTogetherKeysAnd
            : copy.theNewLastWordHasVector
          : copy.keepTheDogQueryComparisonDoes,
        grid(
          weights.map((r, i) => r.map((v, l) => (mask && l > i ? null : v))),
          names,
          1,
          mask ? copy.causalAccess : copy.fullAccess,
        ),
        copy.output2 + vec(result[1]) + copy.difference + fmt(delta, 5),
      );
    });
  },
});

lab({
  id: 'teste',
  name: copy.testeTitle,
  control: [copy.activeHeads, [copy.both, copy.firstOnly, copy.secondOnly]],
  intro: copy.testeIntro,
  question: copy.testeQuestion,
  instructions: copy.testeInstructions,
  formula: copy.testeFormula,
  math: copy.testeMath,
  quiz: {
    prompt: copy.testePrompt,
    answers: copy.testeAnswers,
    correct: 1,
    reason: copy.testeExplanation,
  },
  run: (i) => {
    const keepHeads = [+(i !== 2), +(i !== 1)],
      r = run(w, tokens(prompt), { keepHeads });
    const a = r.blocks[0].att.map((h, j) => h.at(-1).map((x) => x * keepHeads[j]));
    const totalCost = evaluate(w, test),
      maskedCost = evaluate(w, test, { keepHeads });
    const pair = softmax(
      ['abbaia', 'abbaiano'].map((s) => r.logits.at(vocab.indexOf(s) - vocab.length)),
    );
    return [0, 1]
      .map((j) =>
        f(
          copy.firstReadingHead + (j + 1),
          copy.lastPositionOfBlock1We,
          bars([copy.path, ...labels], a[j], 1, copy.headContributions + (j + 1)),
          copy.sum + sum(a[j]).toFixed(0) + copy.value16Coordinates,
        ),
      )
      .concat(
        f(
          copy.concatenateAndProject,
          copy.theTwoSideBySideOutputs,
          bars(['abbaia', 'abbaiano'], pair, 0, copy.onlyTheTwoVerbs),
          copy.conditionalCost + fmt(bits(pair[0])) + ' bit',
        ),
        f(
          copy.measureOnTheTestSet,
          copy.effectiveMeasurementOfTheSmallGpt,
          bars([copy.both, copy.selection], [totalCost, maskedCost], 1, copy.bitsPerToken, (x) =>
            fmt(x),
          ),
          copy.change + fmt(maskedCost - totalCost) + ' bit/token',
          { verbBits: bits(pair[0]), testDelta: maskedCost - totalCost },
        ),
      );
  },
});

lab({
  id: 'blocco',
  name: copy.bloccoTitle,
  control: [copy.block, [copy.first, copy.second]],
  intro: copy.bloccoIntro,
  question: copy.bloccoQuestion,
  instructions: copy.bloccoInstructions,
  formula: 'u = x + Attn(LN(x))',
  math: copy.bloccoMath,
  quiz: {
    prompt: copy.bloccoPrompt,
    answers: copy.bloccoAnswers,
    correct: 1,
    reason: copy.bloccoExplanation,
  },
  run: (j) => {
    const a = run(w, tokens(prompt)).blocks[j];
    return [
      ['input', copy.input, copy.keepACopyOfTheInput],
      ['n', 'LayerNorm', copy.centreAndNormalizeThe32Coordinates],
      ['mix', copy.attention, copy.concatenateAndProjectTheTwoHeads],
      ['mid', copy.firstResidual, copy.addTheResultToTheInitial],
      ['wide', copy.expansion, copy.normalizeAgainExpandTo64Coordinates],
      ['ff', copy.contraction, copy.back64To32Coordinates],
      ['out', copy.secondResidual, copy.addTheSavedVectorAfterThe],
    ].map(([key, title, desc]) => {
      const v = at(a[key], key === 'wide' ? 64 : 32);
      return f(
        title,
        desc + copy.lastPositionOfIlCaneDel,
        text(260, 34, title + ' · ' + v.length + copy.coordinates) +
          tile(v) +
          text(260, 211, copy.firstFour + vec(v.slice(0, 4)), C, 18),
        copy.norm + fmt(Math.hypot(...v)) + copy.firstCoordinate + fmt(v[0], 5),
      );
    });
  },
});

lab({
  id: 'famiglie',
  name: copy.famiglieTitle,
  control: [copy.type, ['Encoder · BERT', 'Encoder-decoder · T5', 'Decoder · GPT']],
  intro: copy.famiglieIntro,
  question: copy.famiglieQuestion,
  instructions: copy.famiglieInstructions,
  formula: copy.famiglieFormula,
  math: copy.famiglieMath,
  quiz: {
    prompt: copy.famigliePrompt,
    answers: copy.famiglieAnswers,
    correct: 0,
    reason: copy.famiglieExplanation,
  },
  run: (v) => {
    const names = v === 1 ? ['A', 'B', 'C', 'D'] : labels;
    const mask = series(4, (i) =>
      series(4, (j) => (v === 0 || (v === 1 && i < 2 ? j < 2 : j <= i) ? 1 : null)),
    );
    return series(4, (i) =>
      f(
        copy.position + (i + 1),
        [
          copy.aTwoWayEncoderAlsoReads,
          copy.aAndBRepresentTheSource,
          copy.aCausalDecoderSeesThePrefix,
        ][v],
        grid(mask, names, i, copy.allowedConnections, () => '✓'),
        copy.visiblePositions + names.filter((_, k) => mask[i][k]).join(', '),
      ),
    );
  },
});
