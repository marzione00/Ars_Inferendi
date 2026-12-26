import { copy } from '../i18n/assistente.js';
import { lab } from './registro.js';
import { series, bits, softmax, logistic as sig } from './decoder.js';
import {
  C,
  G,
  T,
  R,
  M,
  frame as f,
  row,
  bars,
  graph,
  flow,
  fmt,
  pct,
  vec,
  text,
  rect,
} from './grafica.js';

const hours = [copy.value9Am, copy.value10Am];
lab({
  id: 'sft',
  name: copy.sftTitle,
  control: [copy.answerShown, [copy.tuesday9, copy.wednesday10]],
  intro: copy.sftIntro,
  question: copy.sftQuestion,
  instructions: copy.sftInstructions,
  formula: copy.sftFormula,
  math: copy.sftMath,
  quiz: {
    prompt: copy.sftPrompt,
    answers: copy.sftAnswers,
    correct: 1,
    reason: copy.sftExplanation,
  },
  run: (i) => {
    let b = 0;
    const a = i ? 0 : 1;
    return [
      f(
        copy.maskTheQuestion,
        copy.theThreeTokenOfTheRequest,
        row(
          [copy.when, copy.doesItOpen, i ? copy.onWednesday : copy.onTuesday, i ? '10' : '9'],
          3,
          66,
          G,
        ) + row([0, 0, 0, 1], 3, 158),
        copy.oneActiveTarget,
      ),
      ...series(6, (j) => {
        if (j) b -= (0.5 * (sig(b) - a)) / Math.LN2;
        const q = sig(b);
        return f(
          j ? copy.update + j : copy.initialModel,
          copy.updateOnlyBWithStep0,
          bars(hours, [q, 1 - q], i, copy.probabilityWithGlobalBias),
          'b = ' +
            fmt(b) +
            copy.tuesday2 +
            fmt(bits(q)) +
            copy.bitsWednesday +
            fmt(bits(1 - q)) +
            ' bit',
        );
      }),
    ];
  },
});

lab({
  id: 'lora',
  name: copy.loraTitle,
  control: [copy.strengthS, 0, 2, 0.25, 1, ''],
  intro: copy.loraIntro,
  question: copy.loraQuestion,
  instructions: copy.loraInstructions,
  formula: 'y = Wx + s B(Ax)',
  math: copy.loraMath,
  quiz: {
    prompt: copy.loraPrompt,
    answers: copy.loraAnswers,
    correct: 1,
    reason: copy.loraExplanation,
  },
  run: (s) => {
    const a = [1 + s, -s],
      b = [0, 1];
    return [
      f(
        copy.freezeTheBase,
        copy.theBasicMatrixIsIdentityWe,
        row(['1   0', '0   1'], [], 70) + text(260, 166, copy.w4FrozenParameters, G),
        'W x = x',
      ),
      f(
        copy.reduceToOneNumber,
        copy.aRetainsTheFirstCoordinateB,
        flow(['A', 'Ax', 'B(Ax)'], ['[1  0]', 1, '[1  −1]'], 2, copy.firstInput10),
        copy.aAndB22Parameters,
      ),
      f(
        copy.addTheBranches,
        copy.withTheFirstInputTheAdditional,
        row(['x = [1  0]', 'x = [0  1]'], [], 60) + row([vec(a), vec(b)], 0, 152, G),
        's = ' + fmt(s) + copy.rankOfTheUpdate + Number(s !== 0),
      ),
    ];
  },
});

lab({
  id: 'rlhf',
  name: copy.rlhfTitle,
  control: [copy.penalty, 0.25, 4, 0.25, 1, ''],
  intro: copy.rlhfIntro,
  question: copy.rlhfQuestion,
  instructions: copy.rlhfInstructions,
  formula: 'π ∝ ρ exp(r / β)',
  math: copy.rlhfMath,
  quiz: {
    prompt: copy.rlhfPrompt,
    answers: copy.rlhfAnswers,
    correct: 1,
    reason: copy.rlhfExplanation,
  },
  run: (b) => {
    const r = Math.log(3),
      p = sig(r / b),
      kl = p * Math.log(2 * p) + (1 - p) * Math.log(2 * (1 - p));
    return [
      f(
        copy.collectPreferences,
        copy.inFourIllustrativeComparisonsThreePeople,
        row([9, 9, 10, 9], [0, 1, 3], 104),
        copy.threePreferencesAgainstOne,
      ),
      f(
        copy.estimateAReward,
        copy.inTheLogisticModelOfPreferences,
        bars(hours, [r, 0], 0, copy.rewards, (x) => fmt(x)),
        'r₉ − r₁₀ = ln 3',
      ),
      f(
        copy.balanceTheTwoObjectives,
        copy.letSSolveTheCaseExactly,
        bars(hours, [p, 1 - p], 0, copy.optimalDistribution),
        'KL = ' + fmt(kl) + copy.natsMeanReward + fmt(p * r),
      ),
    ];
  },
});

lab({
  id: 'dpo',
  name: copy.dpoTitle,
  control: [copy.probabilityOf9Am, 5, 95, 5, 75, '%'],
  intro: copy.dpoIntro,
  question: copy.dpoQuestion,
  instructions: copy.dpoInstructions,
  formula: 'u = ln(π₉ / π₁₀) − ln(ρ₉ / ρ₁₀)',
  math: copy.dpoMath,
  quiz: {
    prompt: copy.dpoPrompt,
    answers: copy.dpoAnswers,
    correct: 1,
    reason: copy.dpoExplanation,
  },
  run: (v) => {
    const p = v / 100,
      u = Math.log(p / (1 - p)),
      pred = sig(u);
    return [
      f(
        copy.reference,
        copy.bothResponsesAre05Odds,
        bars(hours, [0.5, 0.5], 0, copy.initialDistribution),
        copy.ratio1,
      ),
      f(
        copy.compareProbabilities,
        copy.compareTheLogarithmOfTheCurrent,
        bars(hours, [p, 1 - p], 0, copy.newModel),
        'ln(' + fmt(p) + ' / ' + fmt(1 - p) + ') − ln 1 = ' + fmt(u),
      ),
      f(
        copy.evaluateTheChoice,
        copy.applyTheSigmoidWith1The,
        flow(
          [copy.advantage, copy.preference, copy.costInBits],
          [fmt(u), pct(pred), fmt(bits(pred))],
          2,
        ),
        copy.dpoLoss + fmt(bits(pred)) + ' bit',
      ),
    ];
  },
});

export const archive = [
  [copy.monday, copy.closed],
  [copy.tuesday, copy.opensAt9],
  [copy.wednesday, copy.opensAt10],
];
export function retrieve(day) {
  return archive.findIndex(([d]) => day.toLowerCase().includes(d.toLowerCase()));
}
lab({
  id: 'rag',
  name: copy.ragTitle,
  control: [copy.context, [copy.searchByDay, copy.noDocument2, copy.wrongDocument]],
  intro: copy.ragIntro,
  question: copy.ragQuestion,
  instructions: copy.ragInstructions,
  formula: copy.ragFormula,
  math: copy.ragMath,
  quiz: {
    prompt: copy.ragPrompt,
    answers: copy.ragAnswers,
    correct: 1,
    reason: copy.ragExplanation,
  },
  run: (i) => {
    const q = copy.whenDoesItOpenOnTuesday,
      hit = i === 0 ? retrieve(q) : i === 1 ? -1 : 2,
      p = hit === 1 ? 0.875 : hit === 2 ? 0.125 : 0.5;
    return [
      f(
        copy.searchTheArchive,
        copy.localRecoveryLooksForTheName,
        text(260, 34, q, G) +
          archive
            .map(([d, s], k) =>
              text(260, 86 + 51 * k, 'F' + (k + 1) + '   ' + d + ' · ' + s, k === hit ? C : T),
            )
            .join(''),
        hit < 0 ? copy.noDocument : copy.documentF + (hit + 1),
      ),
      f(
        copy.buildTheContext,
        copy.theQuestionRemainsTheSameOnly,
        text(260, 76, hit < 0 ? copy.noSource : archive[hit].join(' · '), C, 23) +
          text(260, 160, q, T, 24),
        hit >= 0 ? copy.questionWithAPassage : copy.questionOnly,
      ),
      f(
        copy.checkTheSource,
        copy.illustrativeRuleTheNumberOfThe +
          [
            copy.theDayIsRelevant,
            copy.youHaveToAbstainInThe,
            copy.thePassageIsAboutWednesdayReject,
          ][i],
        bars(hours, [p, 1 - p], 0, copy.educationalEstimateForTuesday),
        copy.costOfTheCorrectAnswer + fmt(bits(p)) + ' bit',
        { correctBits: bits(p) },
      ),
    ];
  },
});

export const answers = [
  [copy.tuesday, copy.itOpensAt9, 1, true, true, true, true],
  [copy.tuesday, copy.itOpensAt10, 2, true, false, false, true],
  [copy.tuesday, copy.itOpensAt9, -1, true, true, false, true],
  [copy.tuesday, copy.iHaveNoData, -1, true, false, null, false],
  [copy.sunday, copy.itOpensAt10, 2, true, null, false, false],
  [copy.sunday, copy.theDayIsNotIndicated, -1, true, true, null, true],
  [copy.tuesday, copy.value9OpensAtTuesday, 1, false, true, true, true],
];
lab({
  id: 'verifica',
  name: copy.verificaTitle,
  control: [
    copy.case,
    answers.map(([d, s, k], j) => j + 1 + ' · ' + d + ' · ' + s + (k >= 0 ? ' F' + (k + 1) : '')),
  ],
  intro: copy.verificaIntro,
  question: copy.verificaQuestion,
  instructions: copy.verificaInstructions,
  formula: copy.verificaFormula,
  math: copy.verificaMath,
  quiz: {
    prompt: copy.verificaPrompt,
    answers: copy.verificaAnswers,
    correct: 2,
    reason: copy.verificaExplanation,
  },
  run: (i) => {
    const [day, s, k, ...flags] = answers[i],
      criterion = [copy.readability, copy.correctness, copy.source, copy.decision];
    const source = k < 0 ? copy.noCitation : 'F' + (k + 1) + ' · ' + archive[k].join(' · ');
    return [
      f(
        copy.readTheAnswer,
        copy.checkOpeningHoursFor + day.toLowerCase() + copy.inTheLibraryRegisterBeforeJudging,
        text(260, 55, day, G, 24) + text(260, 118, s, T, 23) + text(260, 179, source, C),
        copy.documentForThisDay + (retrieve(day) >= 0 ? copy.present : copy.absent),
      ),
      ...flags.map((ok, j) =>
        f(
          criterion[j],
          [
            copy.isTheSentenceUnderstandableAndWell,
            copy.doesTheAnswerAgreeWithHow,
            copy.doesTheQuoteProvidedSupportThis,
            copy.wasItAppropriateToRespondOr,
          ][j],
          row(criterion, j, 70) +
            row(
              flags.map((v, l) =>
                l > j ? '…' : v === null ? copy.notApplicable : v ? copy.yes : 'No',
              ),
              j,
              155,
              ok === false ? R : G,
            ),
          copy.errorsConfirmedSoFar +
            flags.slice(0, j + 1).filter((x) => x === false).length +
            ' · ' +
            (ok === null
              ? copy.nonDeterminableOrNotApplicable
              : ok
                ? copy.criterionMet
                : copy.criterionFailed),
        ),
      ),
    ];
  },
});
