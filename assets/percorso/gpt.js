import { closingQuote } from '../i18n/locale.js';
import { copy } from '../i18n/gpt.js';
import { lab } from './registro.js';
import {
  bits,
  tokens,
  run,
  evaluate,
  train,
  test,
  valid,
  vocab,
  V,
  update,
  words,
  init,
} from './decoder.js';
import { inspect, w, rank, best, choices, at, methods } from './modello.js';
import {
  C,
  G,
  T,
  frame as f,
  row,
  bars,
  graph,
  flow,
  fmt,
  pct,
  vec,
  text,
  tile,
} from './grafica.js';
import { count } from './testo.js';
import { range, sum } from '../common/numeri.js';

export function top(p, n = 4, title = copy.topCandidates, chosen = best(p)) {
  const a = rank(p).slice(0, n);
  return bars(
    a.map((x) => vocab[x[1]]),
    a.map((x) => x[0]),
    a.findIndex((x) => x[1] === chosen),
    title,
  );
}
const examples = ['il cane del vicino', 'i cani del vicino', 'il lupo del vicino'];
lab({
  id: 'lessico',
  name: copy.lessicoTitle,
  control: [copy.text, examples],
  intro: copy.lessicoIntro,
  question: copy.lessicoQuestion,
  instructions: copy.lessicoInstructions,
  formula: copy.lessicoFormula,
  math: copy.lessicoMath,
  quiz: {
    prompt: copy.lessicoPrompt,
    answers: copy.lessicoAnswers,
    correct: 1,
    reason: copy.lessicoExplanation,
  },
  run: (s) => {
    const a = examples[s],
      v = words(a),
      ids = tokens(a).slice(1),
      out = ids.map((i) => vocab[i]);
    return [
      f(
        copy.split,
        copy.theLexiconIsBuiltOnlyOn,
        flow(['Training', copy.validation2, 'Test'], [28, 4, 4], 0, copy.separateDocuments),
        V + copy.voicesSpecialSignsIncluded,
      ),
      f(
        copy.lookUpIndices,
        copy.normalizationGoesToTheTinySpace,
        row(v, 1, 65) + row(ids, 1, 159, G),
        copy.withStartToken + tokens(a).join(' '),
      ),
      f(
        copy.readInReverse,
        copy.anUnknownIdentifierDoesNotRetain,
        row(out, out.indexOf(vocab[1]), 110, G),
        out.join(' ') === a ? copy.reconstructedSequence : copy.oneLostWord + out.join(' '),
      ),
    ];
  },
});

lab({
  id: 'bersagli',
  name: copy.bersagliTitle,
  control: [copy.testSentence, test],
  intro: copy.bersagliIntro,
  question: copy.bersagliQuestion,
  instructions: copy.bersagliInstructions,
  formula: copy.bersagliFormula,
  math: copy.bersagliMath,
  quiz: {
    prompt: copy.bersagliPrompt,
    answers: copy.bersagliAnswers,
    correct: 1,
    reason: copy.bersagliExplanation,
  },
  run: (j) => {
    const a = tokens(test[j]),
      r = run(w, a.slice(0, -1));
    return a.slice(1).map((id, i) =>
      f(
        copy.column + (i + 1),
        copy.upTheEntrancesBlueTokenAre,
        row(
          a.slice(0, -1).map((k) => vocab[k]),
          range(i + 1, (t) => t),
          65,
        ) +
          text(260, 121, copy.predictTheWordBelow, T, 18) +
          row(
            a.slice(1).map((k) => vocab[k]),
            i,
            168,
            G,
          ),
        'P(' +
          vocab[id] +
          ') = ' +
          pct(r.probs[i][id]) +
          ' · ' +
          fmt(bits(r.probs[i][id])) +
          ' bit',
      ),
    );
  },
});

lab({
  id: 'forward',
  name: copy.forwardTitle,
  control: [copy.prefix, choices],
  intro: copy.forwardIntro,
  question: copy.forwardQuestion,
  instructions: copy.forwardInstructions,
  formula: 'zⱼ = ∑ᵢ hᵢ Uᵢⱼ',
  math: copy.forwardMath,
  quiz: {
    prompt: copy.forwardPrompt,
    answers: copy.forwardAnswers,
    correct: 2,
    reason: copy.forwardExplanation,
  },
  run: (i) => {
    const a = inspect(choices[i]),
      t = a.ids.length - 1;
    const states = [
      [copy.input, a.blocks[0].input, copy.addTheTokenLineToThe],
      [copy.block1, a.blocks[0].out, copy.theTwoHeadsCanCombineThe],
      [copy.block2, a.blocks[1].out, copy.aSecondPairOfHeadsRead],
      [copy.normalisation, a.final, copy.itHitsTheCoordinatesAndDivides],
    ];
    const j = a.id,
      terms = Array.from(at(a.final), (x, k) => x * w.U[k * V + j]);
    return [
      ...states.map(([s, v, b]) =>
        f(
          s,
          b + copy.intensityRelativeToTheMaximumOf,
          text(260, 34, copy.lastPosition + a.labels[t]) +
            tile(at(v)) +
            text(260, 210, vec(at(v).slice(0, 4)), C),
          copy.value32CoordinatesNorm + fmt(Math.hypot(...at(v))),
        ),
      ),
      f(
        copy.projectOntoVocabulary,
        copy.eachCellIsTheProductOf,
        text(260, 34, copy.contributionsFor + vocab[j] + closingQuote) +
          tile(terms) +
          text(260, 210, copy.sumOfThe32Terms, C),
        'z = ' + fmt(sum(terms), 6),
      ),
      f(
        copy.applySoftmax,
        copy.the26NumbersBecomeADistribution,
        top(a.p),
        'P(' + vocab[j] + ') = ' + pct(a.p[j]) + ' · ' + fmt(bits(a.p[j])) + ' bit',
      ),
    ];
  },
});

function trainTrace(mode) {
  const model = mode === 2 ? init() : structuredClone(w),
    batch = mode === 1 ? [train[0]] : train.filter((_, i) => i % 7 === 1);
  const records = range(6, (i) => {
    if (i) update(model, batch, 0.035);
    return [evaluate(model, batch), evaluate(model, valid), model.U[4]];
  });
  return records.map(([b, v, u], i) =>
    f(
      copy.sgdStep + i,
      copy.trainingCurves(batch.length),
      graph(
        [records.map((r) => r[0]), records.map((r) => r[1])],
        [copy.batch2, copy.validation2],
        i,
        copy.bitsPerToken0035,
      ),
      copy.batch + fmt(b) + copy.validation + fmt(v) + ' · U[0,4] = ' + fmt(u, 6),
      { batch: b, validation: v },
    ),
  );
}
lab({
  id: 'addestramento',
  name: copy.addestramentoTitle,
  control: [copy.start, [copy.gptBatch, copy.gptOneSentence, copy.initialWeightsBatch]],
  intro: copy.addestramentoIntro,
  question: copy.addestramentoQuestion,
  instructions: copy.addestramentoInstructions,
  formula: copy.addestramentoFormula,
  math: copy.addestramentoMath,
  quiz: {
    prompt: copy.addestramentoPrompt,
    answers: copy.addestramentoAnswers,
    correct: 0,
    reason: copy.addestramentoExplanation,
  },
  run: trainTrace,
});

lab({
  id: 'campionamento',
  name: copy.campionamentoTitle,
  control: [copy.rule, methods],
  intro: copy.campionamentoIntro,
  question: copy.campionamentoQuestion,
  instructions: copy.campionamentoInstructions,
  formula: 'Qᵀ = softmax(z / T)',
  math: copy.campionamentoMath,
  quiz: {
    prompt: copy.campionamentoPrompt,
    answers: copy.campionamentoAnswers,
    correct: 1,
    reason: copy.campionamentoExplanation,
  },
  run: (m) => {
    const a = inspect('il cane', m, 0.42);
    return [
      f(
        copy.readTheInitialWeights,
        copy.severalFollowUpsArePossibleAfter,
        top(a.p, 5),
        copy.contextIlCane,
      ),
      f(
        copy.transformTheDistribution,
        copy.theMaximumEliminatesEveryChoiceThe,
        top(a.dist, 5, methods[m], a.id),
        copy.activeEntries + a.dist.filter((x) => x > 0).length,
      ),
      f(
        copy.draw,
        copy.walkTheEntriesInDescendingProbability,
        top(a.dist, 5, copy.result + a.word + closingQuote, a.id),
        fmt(bits(a.p[a.id])) + copy.bitsAccordingToTheGpt,
      ),
    ];
  },
});

export function compare(prefix, verb) {
  const ids = tokens(prefix),
    target = vocab.indexOf(verb);
  const [a, b] = count(train.map(tokens), ids.slice(-2), target);
  const q = (a + 1) / (b + V),
    p = run(w, ids).next[target];
  return [q, p];
}
lab({
  id: 'completa',
  name: copy.completaTitle,
  control: [copy.prefix, choices],
  intro: copy.completaIntro,
  question: copy.completaQuestion,
  instructions: copy.completaInstructions,
  formula: copy.completaFormula,
  math: copy.completaMath,
  quiz: {
    prompt: copy.completaPrompt,
    answers: copy.completaAnswers,
    correct: 2,
    reason: copy.completaExplanation,
  },
  run: (i) => {
    const verb = ['abbaia', 'abbaiano', 'miagola', 'miagolano', 'abbaia'][i],
      p = compare(choices[i], verb);
    const cost = p.map(bits);
    let s = choices[i];
    const frames = [
      f(
        copy.verbTest,
        copy.comparisonOnTheOnlyExpectedVerb + verb + copy.theTrigramReceivesTheSameDocuments,
        bars([copy.trigram2, 'GPT'], cost, 1, copy.bitsForTheVerb, (x) => fmt(x)),
        copy.trigram + fmt(cost[0]) + copy.bitsGpt + fmt(cost[1]) + ' bit',
      ),
    ];
    for (let k = 0; k < 4; k++) {
      const a = inspect(s);
      frames.push(
        f(
          copy.write + a.word + closingQuote,
          copy.chooseTheMostLikelyTokenAfter +
            s +
            closingQuote +
            '. ' +
            (a.word === '.' ? copy.theFullStopEndsTheSentence : copy.addTheTokenAndRepeatWith),
          top(a.p, 4, copy.step + (k + 1)),
          s + (a.word === '.' ? '' : ' ') + a.word,
        ),
      );
      s += ' ' + a.word;
      if (a.word === '.') break;
    }
    return frames;
  },
});
