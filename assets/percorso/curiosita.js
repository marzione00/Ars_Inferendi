// La messaggera e i due depositi. Le stesse funzioni servono al laboratorio, alle figure e ai test.
import { copy } from '../i18n/curiosita.js';
import { lab } from './registro.js';
import { binaryEntropy, kl } from '../common/informazione.js';
import { bars, C, fmt, frame as f, G, graph, pct, row } from './grafica.js';

// La lampada accesa rende tre volte più probabile l'aria umida.
export const posterior = [0.75, 0.25];
export function belief(q) {
  const distance = kl([q, 1 - q], posterior);
  return { surprise: 1, distance, total: 1 + distance };
}

// Copie successive della stessa aria. Due errori insieme si annullano.
export const slip = 0.1;
export const chain = (...errors) => errors.reduce((p, e) => p * (1 - e) + (1 - p) * e, 0);
export const carried = (...errors) => 1 - binaryEntropy(chain(...errors));

// La stanza passa da asciutta a umida una notte su sette. La stufa decide il ritorno.
export const seep = 1 / 7,
  expected = [1 / 8, 7 / 8];
export const stoves = [1 / 7, 4 / 7, 1];
export function room(dries) {
  const damp = seep / (seep + dries),
    frequencies = [damp, 1 - damp];
  const variety = binaryEntropy(damp),
    distance = kl(frequencies, expected);
  return { damp, variety, distance, mean: variety + distance };
}
export function weeks(dries, length = 22) {
  const path = [0];
  while (path.length < length) {
    const p = path.at(-1);
    path.push(p * (1 - dries) + (1 - p) * seep);
  }
  return path;
}

export const dates = Math.log2(30);
// Una giornata ha due tappe e i depositi trattengono chi vi entra. Dopo il registro la seconda
// tappa è sicura, dopo l'almanacco o il dado si sceglie il deposito più probabile.
export function day(first, b = 0.5, page = 3) {
  const doubt = binaryEntropy(b),
    lean = 2 * b - 1;
  const [information, preference] = {
    levante: [doubt, 2 * page * lean],
    ponente: [doubt, -2 * page * lean],
    registro: [doubt, page],
    almanacco: [dates + doubt, page * Math.abs(lean)],
    dado: [doubt, page * Math.abs(lean)],
  }[first];
  return { information, preference, total: information + preference };
}
export const start = 8,
  limit = 0.75;
export const confidence = (east, west = 0) => (start + east) / (2 * start + east + west);
export function wasted(mornings) {
  let k = 0;
  while (confidence(mornings, k) > limit) k++;
  return k;
}

const bit = (x) => fmt(x);
lab({
  id: 'credenza',
  name: copy.credenzaTitle,
  control: [copy.credenzaControl, 0, 100, 5, 50, '%'],
  intro: copy.credenzaIntro,
  question: copy.credenzaQuestion,
  instructions: copy.credenzaInstructions,
  formula: 'F = −log₂ P(o) + KL(Q ∥ P(s ∣ o))',
  math: copy.credenzaMath,
  quiz: {
    prompt: copy.credenzaPrompt,
    answers: copy.credenzaAnswers,
    correct: 1,
    reason: copy.credenzaExplanation,
  },
  run: (v) => {
    const q = v / 100,
      states = [copy.damp, copy.dry],
      { surprise, distance, total } = belief(q);
    return [
      f(
        copy.readTheLamp,
        copy.readTheLampBody,
        bars(states, posterior, 0, copy.afterBayes),
        copy.surpriseOneBit,
      ),
      f(
        copy.chooseABelief,
        copy.chooseABeliefBody,
        bars(states, [q, 1 - q], 0, copy.keepersBelief),
        copy.distanceIs + bit(distance) + ' bit',
      ),
      f(
        copy.addTheTwoCosts,
        copy.addTheTwoCostsBody,
        bars(
          [copy.surprise, copy.distance, copy.sum],
          [surprise, distance, total],
          2,
          copy.costsInBits,
          bit,
        ),
        'F = 1 + ' + bit(distance) + ' = ' + bit(total) + ' bit',
        { distance, total },
      ),
      f(
        copy.changeTheObservation,
        copy.changeTheObservationBody,
        bars(
          states,
          [1 / 8, 7 / 8].map((p) => -Math.log2(p)),
          1,
          copy.surpriseOfReading,
          bit,
        ),
        copy.savedByTheStove,
      ),
    ];
  },
});

lab({
  id: 'parete',
  name: copy.pareteTitle,
  control: [copy.pareteControl, 0, 50, 5, 10, '%'],
  intro: copy.pareteIntro,
  question: copy.pareteQuestion,
  instructions: copy.pareteInstructions,
  formula: 'I(X; M ∣ S, A) = 0',
  math: copy.pareteMath,
  quiz: {
    prompt: copy.paretePrompt,
    answers: ['0', copy.pareteMiddle, '1'],
    correct: 0,
    reason: copy.pareteExplanation,
  },
  run: (v) => {
    const error = v / 100,
      reading = carried(error),
      notebook = carried(error, slip);
    return [
      f(
        copy.readTheHygrometer,
        copy.readTheHygrometerBody,
        bars([copy.reading], [1 - error], 0, copy.agreesWithAir),
        copy.informationOnAir + bit(reading) + ' bit',
      ),
      f(
        copy.copyTheReading,
        copy.copyTheReadingBody,
        bars(
          [copy.reading, copy.notebook],
          [1 - error, 1 - chain(error, slip)],
          1,
          copy.agreesWithAir,
        ),
        copy.informationOnAir + bit(notebook) + ' bit',
      ),
      f(
        copy.holdTheReading,
        copy.holdTheReadingBody,
        bars([copy.dampAir, copy.dryAir], [1 - slip, 1 - slip], -1, copy.writesDamp),
        copy.nothingLeft,
      ),
      f(
        copy.compareTheThree,
        copy.compareTheThreeBody,
        bars(
          [copy.reading, copy.notebook, copy.beyondReading],
          [reading, notebook, 0],
          2,
          copy.informationInBits,
          bit,
        ),
        bit(reading) + ' ≥ ' + bit(notebook) + ' bit',
        { reading, notebook },
      ),
    ];
  },
});

lab({
  id: 'omeostasi',
  name: copy.omeostasiTitle,
  control: [copy.omeostasiControl, copy.stoveChoices],
  intro: copy.omeostasiIntro,
  question: copy.omeostasiQuestion,
  instructions: copy.omeostasiInstructions,
  formula: 'E[−log₂ P(o)] = H(π) + KL(π ∥ P)',
  math: copy.omeostasiMath,
  quiz: {
    prompt: copy.omeostasiPrompt,
    answers: copy.omeostasiAnswers,
    correct: 1,
    reason: copy.omeostasiExplanation,
  },
  run: (i) => {
    const dries = stoves[i],
      { damp, variety, distance, mean } = room(dries),
      path = weeks(dries);
    return [
      f(
        copy.nightlyChanges,
        copy.nightlyChangesBody,
        bars([copy.becomesDamp, copy.becomesDry], [seep, dries], 1, copy.probabilityPerNight),
        copy.longRunDamp + pct(damp),
      ),
      f(
        copy.threeWeeks,
        copy.threeWeeksBody,
        graph(
          [path, path.map(() => expected[0])],
          [copy.dampMornings, copy.prediction],
          path.length - 1,
          copy.dampMornings,
        ),
        copy.longRunDamp + pct(damp),
      ),
      f(
        copy.meanSurprise,
        copy.meanSurpriseBody,
        bars(
          [copy.entropyShort, copy.distance, copy.meanShort],
          [variety, distance, mean],
          2,
          copy.costsInBits,
          bit,
        ),
        bit(variety) + ' + ' + bit(distance) + ' = ' + bit(mean) + ' bit',
        { damp, variety, distance, mean },
      ),
    ];
  },
});

lab({
  id: 'indizio',
  name: copy.indizioTitle,
  control: [copy.indizioControl, 50, 100, 5, 50, '%'],
  intro: copy.indizioIntro,
  question: copy.indizioQuestion,
  instructions: copy.indizioInstructions,
  formula: '−G = I(S; O) + E[log₂ P(O)]',
  math: copy.indizioMath,
  quiz: {
    prompt: copy.indizioPrompt,
    answers: copy.indizioAnswers,
    correct: 1,
    reason: copy.indizioExplanation,
  },
  run: (v) => {
    const names = [copy.east, copy.register, copy.west],
      plans = ['levante', 'registro', 'ponente'].map((first) => day(first, v / 100));
    const best = v > 75 ? 0 : 1;
    return [
      f(
        copy.whatEachTeaches,
        copy.whatEachTeachesBody,
        bars(
          names,
          plans.map((p) => p.information),
          -1,
          copy.informationInBits,
          bit,
        ),
        copy.doubtLeft + bit(plans[0].information) + ' bit',
      ),
      f(
        copy.whatEachYields,
        copy.whatEachYieldsBody,
        bars(
          names,
          plans.map((p) => p.preference),
          best,
          copy.meanPreference,
          bit,
        ),
        '6 · (2 · ' + bit(v / 100) + ' − 1) = ' + bit(plans[0].preference),
      ),
      f(
        copy.addTheTwo,
        copy.addTheTwoBody,
        bars(
          names,
          plans.map((p) => p.total),
          best,
          copy.informationAndPreference,
          bit,
        ),
        copy.firstStage + (v === 75 ? copy.level : names[best].toLowerCase()),
        { plans, best: v === 75 ? -1 : best },
      ),
    ];
  },
});

lab({
  id: 'almanacco',
  name: copy.almanaccoTitle,
  control: [copy.almanaccoControl, 1, 7, 0.5, 3, ''],
  intro: copy.almanaccoIntro,
  question: copy.almanaccoQuestion,
  instructions: copy.almanaccoInstructions,
  formula: 'I(S; O) = H(O) − H(O ∣ S)',
  math: copy.almanaccoMath,
  quiz: {
    prompt: copy.almanaccoPrompt,
    answers: copy.almanaccoAnswers,
    correct: 0,
    reason: copy.almanaccoExplanation,
  },
  run: (page) => {
    const names = [copy.register, copy.almanac, copy.die],
      plans = ['registro', 'almanacco', 'dado'].map((first) => day(first, 0.5, page));
    const curious = plans[0].total > plans[1].total ? 0 : 1;
    const outcome =
      copy.choosesCurious +
      names[curious].toLowerCase() +
      copy.choosesOther +
      names[0].toLowerCase();
    return [
      f(
        copy.whatOneLearns,
        copy.whatOneLearnsBody,
        bars(names, [1, dates, 0], 1, copy.firstStageInformation, bit),
        copy.noInformation,
      ),
      f(
        copy.whatTheDayYields,
        copy.whatTheDayYieldsBody,
        bars(
          names,
          plans.map((p) => p.preference),
          0,
          copy.meanPreference,
          bit,
        ),
        copy.register + ' ' + bit(page) + ' bit',
      ),
      f(
        copy.theCuriousOne,
        copy.theCuriousOneBody,
        bars(
          names,
          plans.map((p) => p.total),
          curious,
          copy.informationAndPreference,
          bit,
        ),
        bit(plans[0].total) + (curious ? ' < ' : ' > ') + bit(plans[1].total) + ' bit',
      ),
      f(
        copy.theOtherOne,
        copy.theOtherOneBody,
        row([copy.curiousShort, copy.otherShort], -1, 66, G) +
          row([names[curious], names[0]], curious ? 1 : [0, 1], 158, C),
        outcome,
        { curious, totals: plans.map((p) => p.total) },
      ),
    ];
  },
});

lab({
  id: 'abitudine',
  name: copy.abitudineTitle,
  control: [copy.abitudineControl, 0, 48, 4, 32, ''],
  intro: copy.abitudineIntro,
  question: copy.abitudineQuestion,
  instructions: copy.abitudineInstructions,
  formula: 'b = (8 + n) / (16 + n + k)',
  math: copy.abitudineMath,
  quiz: {
    prompt: copy.abitudinePrompt,
    answers: ['4', '8', '40'],
    correct: 1,
    reason: copy.abitudineExplanation,
  },
  run: (n) => {
    const b = confidence(n),
      k = wasted(n),
      names = [copy.east, copy.west];
    const path = [
      ...Array.from({ length: n + 1 }, (_, i) => confidence(i)),
      ...Array.from({ length: k + 4 }, (_, i) => confidence(n, i + 1)),
    ];
    return [
      f(
        copy.startLevel,
        copy.startLevelBody,
        row(names, -1, 66, G) + row([start, start], -1, 158, C),
        copy.confidence + pct(0.5) + copy.readsTheRegister,
      ),
      f(
        copy.countTheMornings,
        copy.countTheMorningsBody,
        row(names, 0, 66, G) + row([start + n, start], 0, 158, C),
        copy.confidence + pct(b) + (b > limit ? copy.goesStraight : copy.readsTheRegister),
      ),
      f(
        copy.tapesMove,
        copy.tapesMoveBody,
        row(names, 1, 66, G) + row([start + n, start + k], 1, 158, C),
        copy.wastedJourneys + k,
      ),
      f(
        copy.followTheConfidence,
        copy.followTheConfidenceBody,
        graph(
          [path, path.map(() => limit)],
          [copy.confidenceShort, copy.threshold],
          path.length - 1,
          copy.confidenceInEast,
        ),
        copy.confidence + pct(confidence(n, k)) + ' · ' + copy.wastedJourneys.toLowerCase() + k,
        { confidence: b, wasted: k },
      ),
    ];
  },
});
