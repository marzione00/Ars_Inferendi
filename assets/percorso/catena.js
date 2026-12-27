// Due stati che nessuno vede e un nastro di segnali. Lo stesso passaggio in avanti e a ritroso
// serve al relè di Vesper-3 e alle portate del Nilo.
import { copy } from '../i18n/catena.js';
import { lab } from './registro.js';
import { nile } from '../common/annali.js';
import { bars, C, fmt, frame as f, G, pct, plot, row } from './grafica.js';

const sum = (a) => a.reduce((x, y) => x + y, 0),
  range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

// Asciutto è lo stato 0, pioggia lo stato 1.
export const change = [
    [0.9, 0.1],
    [0.3, 0.7],
  ],
  start = [0.75, 0.25],
  signals = [0.1, 0.3];
export const read = (tape) => [...tape].map((s) => signals.map((p) => (s === '1' ? p : 1 - p)));

// Le probabilità in avanti, con il costo di ogni osservazione, e il fattore che torna indietro.
export function pass(likelihoods, moves = change, first = start) {
  const expected = [],
    filtered = [],
    chances = [];
  let p = first;
  for (const l of likelihoods) {
    expected.push(p);
    const joint = p.map((v, i) => v * l[i]),
      total = sum(joint),
      now = joint.map((v) => v / total);
    chances.push(total);
    filtered.push(now);
    p = p.map((_, j) => sum(now.map((v, i) => v * moves[i][j])));
  }
  const back = [first.map(() => 1)];
  for (let t = likelihoods.length - 1; t > 0; t--)
    back.unshift(
      first.map(
        (_, i) => sum(back[0].map((b, j) => moves[i][j] * likelihoods[t][j] * b)) / chances[t],
      ),
    );
  return {
    expected,
    filtered,
    chances,
    back,
    smoothed: filtered.map((a, t) => a.map((v, i) => v * back[t][i])),
    bits: -sum(chances.map((c) => Math.log2(c))),
  };
}

// Il cammino meno sorprendente. Ogni casella conserva il costo e la provenienza.
export function path(likelihoods, moves = change, first = start) {
  const costs = [first.map((p, i) => -Math.log2(p * likelihoods[0][i]))],
    origins = [];
  for (const l of likelihoods.slice(1)) {
    const last = costs.at(-1);
    const best = first.map((_, j) => {
      const arrivals = last.map((c, i) => c - Math.log2(moves[i][j])),
        from = arrivals[1] < arrivals[0] ? 1 : 0;
      return [arrivals[from] - Math.log2(l[j]), from];
    });
    costs.push(best.map((b) => b[0]));
    origins.push(best.map((b) => b[1]));
  }
  const cost = Math.min(...costs.at(-1)),
    states = [costs.at(-1).indexOf(cost)];
  for (const from of origins.toReversed()) states.unshift(from[states[0]]);
  return { states, cost, costs, origins };
}
export const weigh = (states, likelihoods, moves = change, first = start) =>
  -sum(
    states.map((s, t) => Math.log2((t ? moves[states[t - 1]][s] : first[s]) * likelihoods[t][s])),
  );
export const tapes = ['0010111000', '0000100000', '0011110000', '1001001001'];
export const alone = (tape) => -sum([...tape].map((s) => Math.log2(s === '1' ? 0.15 : 0.85)));

// Regolazione di Baum e Welch con due livelli e un'ampiezza comune.
const bell = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export const opening = {
  levels: [1000, 700],
  spread: 150,
  moves: [
    [0.9, 0.1],
    [0.1, 0.9],
  ],
  first: [0.5, 0.5],
};
export const weightsOf = (model, series = nile) =>
  series.map((x) => model.levels.map((m) => bell(x, m, model.spread)));
export function retune(model, series = nile) {
  const l = weightsOf(model, series),
    { filtered, back, chances, smoothed } = pass(l, model.moves, model.first);
  const jumps = model.moves.map((r, i) =>
    r.map((p, j) =>
      sum(
        filtered
          .slice(0, -1)
          .map((a, t) => (a[i] * p * l[t + 1][j] * back[t + 1][j]) / chances[t + 1]),
      ),
    ),
  );
  const mass = model.levels.map((_, i) => sum(smoothed.map((g) => g[i]))),
    levels = mass.map((m, i) => sum(smoothed.map((g, t) => g[i] * series[t])) / m);
  const spread = Math.sqrt(
    sum(smoothed.map((g, t) => sum(g.map((p, i) => p * (series[t] - levels[i]) ** 2)))) /
      series.length,
  );
  return {
    levels,
    spread,
    moves: jumps.map((r) => r.map((v) => v / sum(r))),
    first: smoothed[0],
    jumps,
  };
}
const history = [opening];
export function tuned(steps) {
  while (history.length <= steps) history.push(retune(history.at(-1)));
  return history[steps];
}
export const study = (steps) => {
  const model = tuned(steps);
  return { ...model, ...pass(weightsOf(model), model.moves, model.first) };
};
// Durata di una pioggia che ogni notte continua con probabilità 0,7.
export const lasting = (stay, days) => (1 - stay) * stay ** (days - 1);

const bit = (x) => fmt(x),
  names = [copy.dry, copy.rain],
  days = (tape) => range(tape.length, (t) => String(t + 1)),
  strip = (tape, y, c = C) =>
    row(
      [...tape],
      range(10, (t) => t).filter((t) => tape[t] === '1'),
      y,
      c,
    ),
  skies = (states, y, c = C) =>
    row(
      states.map((s) => (s ? copy.rainShort : copy.dryShort)),
      range(10, (t) => t).filter((t) => states[t]),
      y,
      c,
    );
const choices = tapes.map((t) => t);

lab({
  id: 'avanti',
  name: copy.avantiTitle,
  control: [copy.avantiControl, choices],
  intro: copy.avantiIntro,
  question: copy.avantiQuestion,
  instructions: copy.avantiInstructions,
  formula: 'aₜ(j) = P(oₜ ∣ j) Σᵢ aₜ₋₁(i) P(j ∣ i)',
  math: copy.avantiMath,
  quiz: {
    prompt: copy.avantiPrompt,
    answers: ['0,100', '0,280', '0,538'].map((s) => s.replace(',', copy.mark)),
    correct: 1,
    reason: copy.avantiExplanation,
  },
  run: (k) => {
    const tape = tapes[k],
      { expected, filtered, chances, bits } = pass(read(tape));
    return [
      ...range(10, (t) =>
        f(
          copy.day + (t + 1) + (tape[t] === '1' ? copy.signal : copy.silence),
          tape[t] === '1' ? copy.signalBody : copy.silenceBody,
          bars(
            [copy.before, copy.afterReading],
            [expected[t][1], filtered[t][1]],
            1,
            copy.probabilityOfRain,
          ),
          copy.costOfReading + bit(-Math.log2(chances[t])) + ' bit',
        ),
      ),
      f(
        copy.wholeTape,
        copy.wholeTapeBody,
        plot([filtered.map((p) => p[1])], [copy.probabilityOfRain], tape.split('').join(' '), {
          range: [0, 1],
          ends: [copy.day + 1, copy.day + 10],
        }),
        copy.tapeCosts + bit(bits) + copy.againstAlone + bit(alone(tape)),
        { last: filtered.at(-1)[1], bits, alone: alone(tape) },
      ),
    ];
  },
});

lab({
  id: 'indietro',
  name: copy.indietroTitle,
  control: [copy.indietroControl, 1, 10, 1, 4, ''],
  intro: copy.indietroIntro,
  question: copy.indietroQuestion,
  instructions: copy.indietroInstructions,
  formula: 'P(sₜ ∣ o₁,…,o₁₀) ∝ aₜ(s) bₜ(s)',
  math: copy.indietroMath,
  quiz: {
    prompt: copy.indietroPrompt,
    answers: copy.indietroAnswers,
    correct: 2,
    reason: copy.indietroExplanation,
  },
  run: (day) => {
    const t = day - 1,
      { filtered, back, smoothed } = pass(read(tapes[0])),
      [now, late] = [filtered[t][1], smoothed[t][1]],
      weight = Math.log2(back[t][1] / back[t][0]);
    return [
      f(
        copy.untilThatEvening,
        copy.untilThatEveningBody,
        strip(tapes[0], 66) + row(days(tapes[0]), t, 128, G),
        copy.rainOnDay + day + ' · ' + pct(now),
      ),
      f(
        copy.whatCameLater,
        copy.whatCameLaterBody,
        bars([copy.dry, copy.rain], back[t], weight > 0 ? 1 : 0, copy.factorFromFuture, bit),
        copy.futureWeighs + bit(weight) + ' bit',
      ),
      f(
        copy.joinTheTwo,
        copy.joinTheTwoBody,
        bars([copy.thatEvening, copy.wholeTapeShort], [now, late], 1, copy.probabilityOfRain),
        copy.rainOnDay + day + ' · ' + pct(late),
      ),
      f(
        copy.allTheDays,
        copy.allTheDaysBody,
        plot(
          [filtered.map((p) => p[1]), smoothed.map((p) => p[1])],
          [copy.thatEvening, copy.wholeTapeShort],
          copy.probabilityOfRain,
          { range: [0, 1], ends: [copy.day + 1, copy.day + 10] },
        ),
        pct(now) + ' → ' + pct(late),
        { now, late, weight },
      ),
    ];
  },
});

lab({
  id: 'cammino',
  name: copy.camminoTitle,
  control: [copy.camminoControl, choices],
  intro: copy.camminoIntro,
  question: copy.camminoQuestion,
  instructions: copy.camminoInstructions,
  formula: 'cₜ(j) = minᵢ [cₜ₋₁(i) − log₂ P(j ∣ i)] − log₂ P(oₜ ∣ j)',
  math: copy.camminoMath,
  quiz: {
    prompt: copy.camminoPrompt,
    answers: copy.camminoAnswers,
    correct: 0,
    reason: copy.camminoExplanation,
  },
  run: (k) => {
    const tape = tapes[k],
      l = read(tape),
      best = path(l),
      { smoothed, bits } = pass(l),
      daily = smoothed.map((p) => (p[1] > 0.5 ? 1 : 0)),
      apart = daily.filter((s, t) => s !== best.states[t]).length,
      other = weigh(daily, l);
    return [
      f(
        copy.costOfEachEnd,
        copy.costOfEachEndBody,
        plot(
          [0, 1].map((s) => best.costs.map((c) => c[s])),
          [copy.endsDry, copy.endsInRain],
          copy.lowestCost,
          { ends: [copy.day + 1, copy.day + 10] },
        ),
        names.map((s, i) => s + ' ' + bit(best.costs.at(-1)[i])).join(' · ') + ' bit',
      ),
      f(
        copy.walkBack,
        copy.walkBackBody,
        strip(tape, 66, G) + skies(best.states, 140),
        copy.pathCosts + bit(best.cost) + ' bit',
      ),
      f(
        copy.chooseDayByDay,
        copy.chooseDayByDayBody,
        strip(tape, 66, G) + skies(daily, 140),
        copy.pathCosts + bit(other) + ' bit',
      ),
      f(
        copy.compareTheStories,
        copy.compareTheStoriesBody,
        skies(best.states, 66) + skies(daily, 140, G),
        copy.daysApart + apart + ' · ' + copy.shareOfPath + pct(2 ** (bits - best.cost)),
        { cost: best.cost, other, apart, share: 2 ** (bits - best.cost) },
      ),
    ];
  },
});

lab({
  id: 'regimi',
  name: copy.regimiTitle,
  control: [copy.regimiControl, 0, 12, 1, 3, ''],
  intro: copy.regimiIntro,
  question: copy.regimiQuestion,
  instructions: copy.regimiInstructions,
  formula: 'P(j ∣ i) ← E[n(i → j)] / E[n(i)]',
  math: copy.regimiMath,
  quiz: {
    prompt: copy.regimiPrompt,
    answers: copy.regimiAnswers,
    correct: 1,
    reason: copy.regimiExplanation,
  },
  run: (steps) => {
    const s = study(steps),
      high = s.smoothed.map((p) => p[0]);
    return [
      f(
        copy.twoLevels,
        copy.twoLevelsBody,
        plot(
          [nile, nile.map(() => s.levels[0]), nile.map(() => s.levels[1])],
          [copy.flow, copy.high, copy.low],
          copy.nileTitle,
          {
            range: [400, 1400],
            ends: ['1871', '1970'],
          },
        ),
        fmt(s.levels[0], 1) + ' · ' + fmt(s.levels[1], 1),
      ),
      f(
        copy.assignTheYears,
        copy.assignTheYearsBody,
        plot([high], [copy.high], copy.probabilityOfHigh, {
          range: [0, 1],
          ends: ['1871', '1970'],
        }),
        '1898 ' + pct(high[27]) + ' · 1899 ' + pct(high[28]),
      ),
      f(
        copy.countTheMoves,
        copy.countTheMovesBody,
        bars(
          [copy.highToLow, copy.lowToHigh],
          [s.moves[0][1], s.moves[1][0]],
          0,
          copy.probabilityOfMove,
        ),
        copy.typicalSpread + fmt(s.spread, 1),
      ),
      f(
        copy.payTheBill,
        copy.payTheBillBody,
        plot([range(13, (i) => study(i).bits)], [copy.costOfRegister], copy.bitsForCentury, {
          range: [900, 950],
          ends: ['0', '12'],
        }),
        copy.after + steps + ' · ' + fmt(s.bits, 1) + ' bit',
        { levels: s.levels, bits: s.bits, move: s.moves[0][1] },
      ),
    ];
  },
});
