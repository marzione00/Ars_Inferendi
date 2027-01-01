import { closingQuote } from '../i18n/locale.js';
import { copy } from '../i18n/testo.js';
import { lab } from './registro.js';
import { bits } from './decoder.js';
import { G, C, T, frame as f, row, bars, flow, fmt, pct, vec, text, rect } from './grafica.js';
import { range, sum } from '../common/numeri.js';

export const corpus = [
  'il cane del vicino abbaia',
  'i cani del vicino abbaiano',
  'il cane del vicino dorme',
  'i cani del vicino dormono',
].map((s) => s.split(' '));
const verbs = corpus.map((a) => a.at(-1)),
  tail = corpus[0].slice(0, 4);
export function count(docs, ctx, target) {
  const next = docs.flatMap((a) =>
    a.filter((_, i) => i >= ctx.length && ctx.every((x, j) => a[i - ctx.length + j] === x)),
  );
  return [next.filter((x) => x === target).length, next.length];
}
const counts = (a) => a.map((x) => fmt(x, 2)).join(' · ');
lab({
  id: 'ngrammi',
  name: copy.ngrammiTitle,
  control: [copy.contextWords, 0, 3, 1, 2, ''],
  intro: copy.ngrammiIntro,
  question: copy.ngrammiQuestion,
  instructions: copy.ngrammiInstructions,
  formula: 'Q(w ∣ c) = N(c,w) / N(c)',
  math: copy.ngrammiMath,
  quiz: {
    prompt: copy.ngrammiPrompt,
    answers: copy.ngrammiAnswers,
    correct: 2,
    reason: copy.ngrammiExplanation,
  },
  run: (n) => {
    const ctx = tail.slice(4 - n);
    return range(5, (i) => {
      const docs = corpus.slice(0, i),
        nums = verbs.map((t) => count(docs, ctx, t)[0]),
        total = count(docs, ctx, 'abbaia')[1];
      const p = nums.map((x) => (total ? x / total : 0));
      return f(
        i ? copy.sentence + i + copy.of4 : copy.setTheWindow,
        i
          ? docs.at(-1).join(' ') +
              '. ' +
              (n === 0
                ? copy.weCountAllTheWordsThe
                : n === 3
                  ? copy.onlyTheFollowingsOfTheSame
                  : copy.theSubjectIsOutOfContext)
          : copy.weCountTheExactFollowingsWithin,
        i
          ? bars(verbs, p, 0, ctx.join(' ') || copy.noContext)
          : row(
              tail,
              range(n, (j) => 4 - n + j),
              90,
            ) + text(260, 169, copy.whichVerbComesNext, G, 24),
        total ? 'P(abbaia) = ' + nums[0] + ' / ' + total + ' = ' + pct(p[0]) : copy.noObservations,
      );
    });
  },
});

lab({
  id: 'smoothing',
  name: copy.smoothingTitle,
  control: [copy.pseudocount, 0, 2, 0.25, 1, ''],
  intro: copy.smoothingIntro,
  question: copy.smoothingQuestion,
  instructions: copy.smoothingInstructions,
  formula: copy.smoothingFormula,
  math: copy.smoothingMath,
  quiz: {
    prompt: copy.smoothingPrompt,
    answers: copy.smoothingAnswers,
    correct: 1,
    reason: copy.smoothingExplanation,
  },
  run: (a) =>
    [0, a, a].map((k, i) => {
      const c = [1, 1, 1, 1, 0].map((x) => x + k),
        z = sum(c);
      return f(
        [copy.fourObservations, copy.addToEach, copy.normalise][i],
        [
          copy.afterTheNearEachVerbObserved,
          copy.theSameAmountOfMassGoes,
          copy.divideByTheSumSavingA,
        ][i],
        bars(
          [...verbs, 'corre'],
          i === 2 ? c.map((x) => x / z) : c,
          4,
          i === 2 ? copy.probability : copy.counts,
          i === 2 ? pct : (x) => fmt(x),
        ),
        i === 2
          ? 'P(corre) = ' + pct(k / z) + ' · ' + fmt(bits(k / z)) + ' bit'
          : copy.total + z + ' · ' + counts(c),
      );
    }),
});

export function merge(tokens) {
  const pairs = new Map();
  for (let i = 1; i < tokens.length; i++) {
    const s = JSON.stringify(tokens.slice(i - 1, i + 1));
    pairs.set(s, (pairs.get(s) || 0) + 1);
  }
  const [key, n] = [...pairs].sort((a, b) => b[1] - a[1])[0],
    pair = JSON.parse(key),
    out = [];
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] === pair[0] && tokens[i + 1] === pair[1]) {
      out.push(pair.join(''));
      i++;
    } else out.push(tokens[i]);
  }
  return { pair, n, out };
}
lab({
  id: 'bpe',
  name: copy.bpeTitle,
  control: [copy.numberOfMerges, 0, 5, 1, 3, ''],
  intro: copy.bpeIntro,
  question: copy.bpeQuestion,
  instructions: copy.bpeInstructions,
  formula: copy.bpeFormula,
  math: copy.bpeMath,
  quiz: {
    prompt: copy.bpePrompt,
    answers: copy.bpeAnswers,
    correct: 2,
    reason: copy.bpeExplanation,
  },
  run: (n) => {
    const src = 'cane cani cane',
      display = (s) => s.replaceAll(' ', '␣');
    let a = [...src],
      events = [
        f(
          copy.sameSentence,
          copy.theSymbolPreservesTheSpaceBetween,
          row(['cane', 'cani', 'cane'], [], 70) + row(a.map(display), [], 154),
          copy.value3Words + a.length + copy.characters,
        ),
      ];
    for (let i = 0; i < n; i++) {
      const { pair, out, n: freq } = merge(a);
      events.push(
        f(
          copy.merge + (i + 1),
          copy.countAdjacentCouplesChooseTheFirst,
          row(
            a.map(display),
            a.flatMap((v, j) => (v === pair[0] && a[j + 1] === pair[1] ? [j, j + 1] : [])),
            49,
          ) +
            text(260, 120, pair.map(display).join(' + ') + '   × ' + freq, G, 24) +
            row(
              out.map(display),
              out.flatMap((t, j) => (t === pair.join('') ? [j] : [])),
              180,
              G,
            ),
          out.length + copy.tokens + ' · ' + display(pair.join('')) + copy.joinsTheVocabulary,
        ),
      );
      a = out;
    }
    events.push(
      f(
        copy.reconstruct,
        copy.reconnectTheSymbolsWhileMaintainingThe,
        row(a.map(display), [], 65) + text(260, 162, a.join(''), C, 28),
        a.join('') === src ? copy.identicalText + a.length + copy.tokens : copy.difference,
      ),
    );
    return events;
  },
});

lab({
  id: 'matrici',
  name: copy.matriciTitle,
  control: [copy.word, ['cane', 'cani', 'vicino']],
  intro: copy.matriciIntro,
  question: copy.matriciQuestion,
  instructions: copy.matriciInstructions,
  formula: 'eᵢ E = Eᵢ',
  math: copy.matriciMath,
  quiz: {
    prompt: copy.matriciPrompt,
    answers: copy.matriciAnswers,
    correct: 1,
    reason: copy.matriciExplanation,
  },
  run: (s) => {
    const m = [
        [1, 0],
        [1, 1],
        [0, 1],
      ],
      a = m.map((_, j) => Number(j === s));
    return range(4, (i) => {
      const v = [0, 1].map((k) => sum(a.slice(0, i).map((b, j) => b * m[j][k])));
      return f(
        i ? copy.addTheRow + i : copy.activateASingleIndex,
        i ? copy.multiplyTheLineByTheSelector : copy.onlyOneOfTheThreeCoefficients,
        m
          .map(
            (r, j) =>
              text(90, 60 + j * 55, ['cane', 'cani', 'vicino'][j], j === s ? C : T) +
              text(230, 60 + j * 55, a[j] + '  ×  ' + vec(r), i === j + 1 ? G : T, 22),
          )
          .join('') +
          rect(330, 76, 151, 64, C) +
          text(405, 116, vec(v), C, 26),
        copy.partialSum + vec(v),
      );
    });
  },
});

lab({
  id: 'duplicati',
  name: copy.duplicatiTitle,
  control: [copy.training, [copy.separate, copy.withDuplicate]],
  intro: copy.duplicatiIntro,
  question: copy.duplicatiQuestion,
  instructions: copy.duplicatiInstructions,
  formula: 'L = −log₂ Q(abbaia ∣ del vicino)',
  math: copy.duplicatiMath,
  quiz: {
    prompt: copy.duplicatiPrompt,
    answers: copy.duplicatiAnswers,
    correct: 1,
    reason: copy.duplicatiExplanation,
  },
  run: (i) => {
    const docs = corpus.slice(i ? 0 : 1),
      [a, b] = count(docs, ['del', 'vicino'], 'abbaia'),
      p = (a + 1) / (b + 10);
    const chart = bars(
      [copy.separate, copy.duplicate],
      [bits(1 / 13), bits(2 / 14)],
      i,
      copy.costOfAbbaiaInBits,
      (x) => fmt(x),
    );
    return [
      f(
        copy.separateTheDocuments,
        copy.theFirstSentenceIsTheTest,
        row(['Test', 'Doc. 2', 'Doc. 3', 'Doc. 4'], 0, 66) +
          row(['Doc. 1', 'Doc. 2', 'Doc. 3', 'Doc. 4'], i ? [0, 1, 2, 3] : [1, 2, 3], 158, G),
        copy.training + ' · ' + docs.length + copy.documents,
      ),
      f(
        copy.countContinuations,
        copy.afterTheNeighbourWeCountHow,
        flow([copy.occurrences, copy.context, copy.probability], [a, b, pct(p)], 2),
        'Q = ' + (a + 1) + ' / ' + (b + 10),
      ),
      f(
        copy.compareCosts,
        copy.withTheDuplicateTheVerbSeems,
        chart,
        fmt(bits(p)) + copy.bitsForTheVerb,
      ),
    ];
  },
});

lab({
  id: 'perplessita',
  name: copy.perplessitaTitle,
  control: [copy.model, [copy.unigram, copy.trigram], 1],
  intro: copy.perplessitaIntro,
  question: copy.perplessitaQuestion,
  instructions: copy.perplessitaInstructions,
  formula: copy.perplessitaFormula,
  math: copy.perplessitaMath,
  quiz: {
    prompt: copy.perplessitaPrompt,
    answers: copy.perplessitaAnswers,
    correct: 2,
    reason: copy.perplessitaExplanation,
  },
  run: (m) => {
    const doc = corpus[0],
      bytes = new TextEncoder().encode(doc.join(' ')).length;
    let z = 0;
    const out = doc.map((w, i) => {
      const [a, b] = count(corpus, doc.slice(Math.max(0, i - 2 * m), i), w),
        p = (a + 1) / (b + 10);
      z += bits(p);
      return f(
        copy.read + w + closingQuote,
        copy.useOnlyWhatPrecedesThisPosition,
        row(doc, i, 53) +
          '<g transform="translate(0 39)">' +
          flow(
            [copy.count, copy.probability, copy.surprise],
            [a + 1 + ' / ' + (b + 10), pct(p), fmt(bits(p))],
            2,
          ) +
          '</g>',
        copy.cumulativeCost + fmt(z) + ' bit',
      );
    });
    out.push(
      f(
        copy.changeUnits,
        copy.useTheSameTextAndBoundaries,
        flow(
          ['Bit / token', copy.perplexity, 'Bit / byte'],
          [fmt(z / 5), fmt(2 ** (z / 5)), fmt(z / bytes)],
          2,
          copy.value5Words + bytes + copy.bytes,
        ),
        fmt(z) + ' bit · ' + fmt(z / bytes) + ' bit/byte',
      ),
    );
    return out;
  },
});
