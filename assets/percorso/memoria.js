import { copy } from '../i18n/memoria.js';
import { lab } from './registro.js';
import { bits, softmax } from './decoder.js';
import { frame as f, bars, graph, flow, fmt, pct, vec } from './grafica.js';
import { range, logistic, sum } from '../common/numeri.js';

const read = (h) => logistic(3 * h);
const cost = (h) => fmt(bits(read(h))) + ' bit';
lab({
  id: 'rnn',
  name: copy.rnnTitle,
  control: [copy.stepsAfterTheSubject, 1, 12, 1, 4, ''],
  intro: copy.rnnIntro,
  question: copy.rnnQuestion,
  instructions: copy.rnnInstructions,
  formula: copy.rnnFormula,
  math: copy.rnnMath,
  quiz: {
    prompt: copy.rnnPrompt,
    answers: copy.rnnAnswers,
    correct: 2,
    reason: copy.rnnExplanation,
  },
  run: (n) => {
    const states = [1];
    for (let i = 0; i < n; i++) states.push(Math.tanh(0.8 * states[i]));
    const plots = [
      states.map((h) => bits(read(h))),
      states.map((_, i) => (i >= 2 ? 1 : 0)),
      states.map((_, i) => bits(read(0.9 * Math.tanh(0.95 ** i)))),
    ];
    return states.map((h, i) =>
      f(
        i ? copy.step + i : copy.readCani,
        copy.costOfThePluralTheIdeal,
        graph(plots, ['RNN', copy.window, 'LSTM'], i, copy.verbCostInBitsDistance + i),
        'h = ' +
          fmt(h) +
          copy.plural +
          pct(read(h)) +
          ' · ' +
          cost(h) +
          copy.pluralWithOppositeState +
          pct(read(-h)),
      ),
    );
  },
});

lab({
  id: 'bptt',
  name: copy.bpttTitle,
  control: [copy.localDerivative, [fmt(0.6), fmt(1.6), copy.value16WithClipping]],
  intro: copy.bpttIntro,
  question: copy.bpttQuestion,
  instructions: copy.bpttInstructions,
  formula: copy.bpttFormula,
  math: copy.bpttMath,
  quiz: {
    prompt: copy.bpttPrompt,
    answers: copy.bpttAnswers,
    correct: 1,
    reason: copy.bpttExplanation,
  },
  run: (i) => {
    const a = i ? 1.6 : 0.6,
      g = range(7, (t) => a ** t);
    return range(i === 2 ? 8 : 7, (t) => {
      const j = Math.min(t, 6),
        v = t === 7 ? 1 : g[j];
      return f(
        t === 7
          ? copy.clipTheResult
          : j === 1
            ? copy.backpropagateThroughOne
            : copy.backpropagateThrough + j + copy.steps,
        t === 7 ? copy.theRawSignalRemainsRecordedFor : copy.inThisLinearChainEachStep,
        graph([g], [copy.rawGradient], j, copy.fromTheVerbToTheSubject),
        fmt(a) + '^' + j + ' = ' + fmt(g[j], 5) + copy.valueUsed + fmt(v, 5),
      );
    });
  },
});

lab({
  id: 'lstm',
  name: copy.lstmTitle,
  control: [copy.policy, [copy.keep, copy.forget, copy.closeOutput, copy.oppositeClue]],
  intro: copy.lstmIntro,
  question: copy.lstmQuestion,
  instructions: copy.lstmInstructions,
  formula: 'c′ = f c + i g   ·   h′ = o tanh(c′)',
  math: copy.lstmMath,
  quiz: {
    prompt: copy.lstmPrompt,
    answers: copy.lstmAnswers,
    correct: 0,
    reason: copy.lstmExplanation,
  },
  run: (v) => {
    let c = 1;
    return range(5, (t) => {
      const forget = v === 1 ? 0 : 0.95,
        o = v === 2 ? 0 : 0.9,
        i = v === 3 && t === 2 ? 1 : 0,
        old = c;
      if (t) c = forget * old - i;
      const h = o * Math.tanh(c);
      return f(
        t ? copy.updateTheCell + t : copy.initialMemory,
        t ? copy.memoryMultipliedByFReceivesThe : copy.subjectIsPluralDistinguishMemoryC,
        flow(
          [copy.keepF, copy.addIG, copy.exposeO],
          [fmt(forget), fmt(-i), fmt(o)],
          t ? 2 : 0,
          'c = ' + fmt(c) + '    h = ' + fmt(h),
        ),
        copy.pPlural + pct(read(h)) + ' · ' + cost(h),
      );
    });
  },
});

lab({
  id: 'gru',
  name: copy.gruTitle,
  control: [copy.setting, [copy.gruInitialGates, 'r = 0', 'z = 0']],
  intro: copy.gruIntro,
  question: copy.gruQuestion,
  instructions: copy.gruInstructions,
  formula: 'h′ = zh + (1−z) tanh(rh)',
  math: copy.gruMath,
  quiz: {
    prompt: copy.gruPrompt,
    answers: copy.gruAnswers,
    correct: 1,
    reason: copy.gruExplanation,
  },
  run: (i) => {
    let h = 1;
    return range(5, (t) => {
      const z = i === 2 ? 0 : 0.8,
        r = i === 1 ? 0 : 0.5,
        u = Math.tanh(r * h),
        old = h;
      if (t) h = z * h + (1 - z) * u;
      return f(
        t ? copy.mixAtStep + t : copy.oneState,
        copy.forAnInputAndAStatus,
        flow(
          [copy.previous, copy.candidate, copy.state],
          [fmt(old), t ? fmt(u) : '—', fmt(h)],
          t ? 2 : 0,
          'z = ' + fmt(z) + '    r = ' + fmt(r),
        ),
        'GRU ' + cost(h) + copy.baselineLstm + cost(0.9 * Math.tanh(0.95 ** t)),
      );
    });
  },
});

lab({
  id: 'encoder',
  name: copy.encoderTitle,
  control: [
    copy.phrase,
    [copy.blackDog, copy.whiteDog, copy.blackDogNoColour, copy.whiteDogWithoutColour],
  ],
  intro: copy.encoderIntro,
  question: copy.encoderQuestion,
  instructions: copy.encoderInstructions,
  formula: copy.encoderFormula,
  math: copy.encoderMath,
  quiz: {
    prompt: copy.encoderPrompt,
    answers: copy.encoderAnswers,
    correct: 0,
    reason: copy.encoderExplanation,
  },
  run: (v) => {
    const en = v % 2 ? 'white' : 'black',
      it = v % 2 ? 'bianco' : 'nero',
      has = v < 2;
    const mid = has ? vec([1, v % 2 ? 1 : -1]) : '[1]';
    return range(4, (j) =>
      f(
        [copy.readTheNoun, copy.encodeTheColour, copy.generateTheAdjective, copy.retrieveTheNoun][
          j
        ],
        [
          copy.weUseAMinimumDictionaryThe,
          copy.theSecondCoordinateRetainsTheColour,
          copy.theDecoderReadsTheColourFirst,
          copy.keepingTheNameIsEnoughTo,
        ][j],
        flow(
          [copy.reading, copy.state, copy.writing],
          [
            'cane' + (j ? ' ' + it : ''),
            j ? mid : '[1]',
            j < 2 ? '…' : (has ? en : '?') + (j === 3 ? ' dog' : ''),
          ],
          Math.min(2, j),
        ),
        copy.colourCost + (has ? '0 bit' : '1 bit'),
      ),
    );
  },
});

lab({
  id: 'additiva',
  name: copy.additivaTitle,
  control: [copy.memory, [copy.threeClues, copy.noSubject]],
  intro: copy.additivaIntro,
  question: copy.additivaQuestion,
  instructions: copy.additivaInstructions,
  formula: 'eᵢ = vᵀ tanh(Wq + Ukᵢ)',
  math: copy.additivaMath,
  quiz: {
    prompt: copy.additivaPrompt,
    answers: copy.additivaAnswers,
    correct: 1,
    reason: copy.additivaExplanation,
  },
  run: (i) => {
    const k = [1, 0, -1].slice(i),
      labels = ['cani', 'del', 'vicino'].slice(i);
    const scores = k.map((x) => Math.tanh(x)),
      p = softmax(scores),
      weighted = k.map((x, j) => x * p[j]),
      h = sum(weighted);
    return [scores, p, weighted].map((v, j) =>
      f(
        [copy.comparison, copy.normalisation, copy.meanOfValues][j],
        [
          copy.withZeroDemandUnitWeightsAnd,
          copy.divideTheAvailableMassAmongThe,
          copy.addUpTheContributionsAndApply,
        ][j],
        bars(
          labels,
          v,
          0,
          [copy.score, copy.weight, copy.weightValue][j],
          j === 1 ? pct : (x) => fmt(x),
        ),
        j < 2 ? vec(v) : 'h = ' + fmt(h) + copy.plural + pct(read(h)) + ' · ' + cost(h),
      ),
    );
  },
});
