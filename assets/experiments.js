import { bench, camera } from './inferenza/calcoli.js';
import { binaryEntropy as entropy } from './common/informazione.js';
import { escapeText } from './common/diagram.js';
import { agree, locale, minus } from './i18n/locale.js';
import { copy } from './i18n/experiments.js';
import { drawers, tile3, repeat } from './solidi.js';
// Funzioni pure. La traccia si può ricalcolare, riavvolgere e confrontare.
const green = 'var(--accent)',
  cyan = 'var(--cyan)',
  ink = 'var(--ink)',
  soft = 'var(--soft)',
  red = 'var(--red)',
  edge = 'var(--line-2)',
  base = 'var(--surface)';
const fmt = (x, k = 2) =>
  minus(Number(x.toFixed(k)).toLocaleString(locale, { maximumFractionDigits: k }));
const pct = (x) => fmt(x * 100, 1) + '%';
const f = (name, body, diagram, calc, measures) => ({
  name,
  body: agree(body),
  diagram: agree(diagram),
  calc: agree(calc),
  measures,
});
const log = Math.log2;
export { entropy };
const line = (x, y, a, b, c = edge, w = 2, d = '') =>
  `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d || 'none'}" stroke-linecap="round"/>`;
const dot = (x, y, r, c = green, stroke = 'none') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const box = (x, y, w, h, stroke = edge, fill = base) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${stroke}" fill="${fill}" stroke-width="1.6"/>`;
const txt = (x, y, v, color = ink, size = 18, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-family="var(--sans)" font-size="${size}" font-weight="600">${escapeText(v)}</text>`;
const curve = (d, c = cyan, w = 3) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
function link(x, y, X, Y, c = green) {
  const a = Math.atan2(Y - y, X - x);
  return (
    line(x, y, X, Y, c, 2.4) +
    [-0.52, 0.52]
      .map((d) => line(X, Y, X - 10 * Math.cos(a + d), Y - 10 * Math.sin(a + d), c, 2.4))
      .join('')
  );
}
function signal(x, y, X, Y, c) {
  return `<g class="signal" data-dx="${X - x}" data-dy="${Y - y}">${dot(x, y, 5, c, base)}</g>`;
}
function node(x, y, title, value, c = green, w = 132) {
  return (
    tile3(x - w / 2, y - 35, w, 70, c, base, 6) +
    txt(x, y - 8, title, soft, 17) +
    txt(x, y + 21, value, c, 23)
  );
}
function row(values, active = -1, y = 55) {
  const step = 474 / values.length;
  return repeat(
    values.length,
    (i) =>
      tile3(
        24 + i * step,
        y - 22,
        step - 7,
        43,
        i === active ? green : edge,
        i === active ? 'var(--accent-bg)' : base,
      ) + txt(21 + i * step + step / 2, y + 7, values[i], i === active ? green : ink, 21),
  );
}
function meter(y, title, p, val, c = cyan) {
  return (
    txt(23, y, title, soft, 18, 'start') +
    txt(494, y, val, c, 20, 'end') +
    box(24, y + 12, 469, 14, edge, 'var(--line)') +
    box(24, y + 12, 469 * Math.min(1, Math.max(0, p)), 14, 'none', c)
  );
}
function arcChart(p, fn, name) {
  const X = (t) => 58 + 425 * t,
    Y = (h) => 182 - 140 * h;
  return (
    line(58, 42, 58, 182) +
    line(58, 182, 485, 182) +
    line(58, 42, 483, 42, edge, 1, '4 6') +
    txt(38, 48, '1', soft) +
    txt(38, 187, '0', soft) +
    txt(57, 208, '0%', soft) +
    txt(270, 208, '50%', soft) +
    txt(472, 208, '100%', soft) +
    curve(repeat(101, (i) => (i ? 'L' : 'M') + X(i / 100) + ' ' + Y(fn(i / 100)))) +
    line(X(p), 182, X(p), Y(fn(p)), green, 2, '4 5') +
    dot(X(p), Y(fn(p)), 7, green, base) +
    txt(260, 24, name + ' = ' + fmt(fn(p), 3) + ' bit', green, 20)
  );
}
// Il primo simbolo è equiprobabile. Ogni contesto ha prior Beta(1,1).
function stream(text, code) {
  const decoding = code !== undefined,
    n = decoding ? text : text.length;
  const point = decoding ? (parseInt(code, 2) + 0.5) / 2 ** code.length : 0;
  const count = [
      [1, 1],
      [1, 1],
    ],
    result = [];
  let low = 0,
    high = 1,
    last = null,
    sequence = '',
    total = 0;
  for (let i = 0; i < n; i++) {
    const pair = last === null ? [1, 1] : count[last];
    const p = pair[0] / (pair[0] + pair[1]),
      split = low + p * (high - low);
    const v = decoding ? Number(point >= split) : Number(text[i]);
    if (v) low = split;
    else high = split;
    const cost = -log(v ? 1 - p : p);
    total += cost;
    sequence += v;
    result.push({ low, high, p, cost, total, v, last, sequence });
    pair[v]++;
    last = v;
  }
  return result;
}
export function binary(low, high) {
  for (let n = 1; n < 40; n++) {
    const a = Math.ceil(low * 2 ** n - 1e-10);
    if (a + 1 <= high * 2 ** n + 1e-10) return a.toString(2).padStart(n, '0');
  }
  throw Error(copy.intervalExceedsAvailablePrecision);
}
export const encode = (s) => stream(s);
export const decode = (n, code) => stream(n, code).at(-1).sequence;

export const settings = {
  bit: [copy.drawerContainingTheKey, 1, 8, 1, 6, ''],
  entropia: [copy.probabilityOfHeads, 0, 100, 5, 80, '%'],
  bayes: [copy.dryTrials, 10, 90, 10, 80, copy.outOf100],
  compressione: [copy.symbolOrder, [copy.alternating2, copy.inBlocks, copy.shuffled]],
  canale: [copy.corruptedCopies, [copy.none, copy.first, copy.firstAndThird, copy.all], 1],
  mutua: [copy.bitFlipProbability, 0, 100, 5, 10, '%'],
  regressione: [copy.learningRate, 0.01, 0.12, 0.01, 0.1, ''],
  classificazione: [copy.initialConfidenceSaved, 1, 99, 1, 50, '%'],
  alberi: [copy.humidityThreshold, 4, 10, 1, 6, ''],
  gruppi: [
    copy.startingValues,
    [copy.value1And4Degrees, copy.value6And10Degrees, copy.value2And9Degrees],
  ],
  grafi: [copy.cameraError, 0, 50, 5, 10, '%'],
  complessita: [copy.lightsOff, 0, 5, 1, 1, ''],
  rete: [copy.lightIntensity, 0, 1, 0.1, 0.8, ''],
  generazione: [copy.startingStrip, [copy.alternating, copy.inBlocks, copy.shuffled]],
};

export const traces = {
  bit(target) {
    const frames = [];
    let lo = 1,
      hi = 8,
      bits = '';
    function draw() {
      return (
        drawers(lo, hi) +
        txt(
          260,
          217,
          bits ? copy.answers + bits.split('').join('  ·  ') : copy.value8InitialPossibilities,
          cyan,
          20,
        )
      );
    }
    frames.push(
      f(
        copy.startWithEightPossibilities,
        copy.theKeyIsInOneOf,
        draw(),
        copy.eachDrawerHasProbability18,
      ),
    );
    while (lo < hi) {
      const mid = (lo + hi) >> 1,
        yes = target > mid;
      if (yes) lo = mid + 1;
      else hi = mid;
      bits += yes ? 1 : 0;
      frames.push(
        f(
          copy.isTheNumberGreaterThan + mid + '?',
          (yes ? copy.yes2 : 'No. ') +
            (lo === hi
              ? copy.youFoundDrawer + target + copy.threeAnswersIdentifyOneChoiceOut
              : copy.theRemainingDrawersRunFrom +
                lo +
                copy.to +
                hi +
                copy.theNextQuestionWillHalveThe),
          draw(),
          bits.length +
            ' bit · ' +
            (hi - lo + 1) +
            (lo === hi ? copy.possibilityLeft : copy.possibilitiesLeft),
        ),
      );
    }
    return frames;
  },
  entropia(v) {
    const p = v / 100,
      info = (r) => (r ? fmt(-log(r), 3) + ' bit' : copy.impossibleOutcome);
    const coins =
      txt(260, 26, copy.onAverageIn20Tosses, soft, 20) +
      repeat(20, (i) => {
        const x = 49 + (i % 10) * 47,
          y = i < 10 ? 78 : 141,
          head = i < Math.round(20 * p);
        return (
          dot(x, y + 5, 19, 'var(--raised)', head ? green : cyan) +
          dot(x, y, 19, base, head ? green : cyan) +
          txt(x, y + 6, head ? copy.h : copy.t, head ? green : cyan)
        );
      }) +
      txt(260, 202, copy.heads2 + pct(p) + copy.tails2 + pct(1 - p), ink, 19);
    return [
      f(copy.beforeTheToss, copy.hStandsForHeadsAndT, coins, copy.pHeads + pct(p)),
      f(
        copy.howSurprisingIsAnOutcome,
        copy.theSurpriseIncreasesWhenTheProbability,
        meter(58, copy.heads, p, info(p), green) +
          meter(128, copy.tails, 1 - p, info(1 - p)) +
          txt(260, 206, copy.theBarsShowProbabilities, soft, 17),
        copy.surpriseLogP,
      ),
      f(
        copy.weightTheTwoSurprises,
        copy.theCurveShowsTheAverageUncertainty,
        arcChart(p, entropy, copy.entropy2),
        'H = ' + fmt(entropy(p), 3) + copy.bitsPerToss,
      ),
    ];
  },
  bayes(a) {
    const { wet: b, falseHits: r, hits: s } = bench(a);
    const total = r + s;
    function draw(stage) {
      return (
        node(261, 41, copy.trials, '100', green) +
        link(210, 77, 142, 99, green) +
        link(310, 77, 378, 99, cyan) +
        node(140, 136, copy.dryGroup, a, green) +
        node(380, 136, copy.rainGroup, b, cyan) +
        (stage
          ? txt(140, 204, r + (r === 1 ? copy.oneSignal : copy.signalSuffix), green, 21) +
            txt(380, 204, s + (s === 1 ? copy.oneSignal : copy.signalSuffix), cyan, 21)
          : '')
      );
    }
    return [
      f(copy.beforeSignal, copy.sampleComposition, draw(0), 'P(A) = ' + pct(a / 100)),
      f(
        copy.keepSignals,
        copy.relayRates,
        draw(1),
        r + ' + ' + s + ' = ' + total + copy.signalSuffix,
      ),
      f(
        copy.recalculateTheShares,
        copy.signalsDenominator,
        meter(60, copy.dryGroup, r / total, pct(r / total), green) +
          meter(137, copy.rainGroup, s / total, pct(s / total)),
        copy.dryGivenSignal + r + '/' + total + ' ≈ ' + pct(r / total),
        { posterior: r / total },
      ),
    ];
  },
  compressione(choice) {
    const text = ['010101010101', '000000111111', '001101100011'][choice];
    return encode(text).map(({ low, high, p, cost, total, v, last, sequence }, i) => {
      const code = binary(low, high),
        width = 452 * p;
      const diagram =
        row([...text], i, 37) +
        txt(260, 94, last === null ? copy.firstPrediction : copy.probabilityAfter + last, soft) +
        box(34, 112, width, 19, 'none', green) +
        box(34 + width, 112, 452 - width, 19, 'none', cyan) +
        txt(34, 159, '0 · ' + pct(p), green, 18, 'start') +
        txt(486, 159, '1 · ' + pct(1 - p), cyan, 18, 'end') +
        txt(260, 203, copy.idealBlockCost + fmt(total) + ' bit', ink, 20);
      return {
        ...f(
          copy.incomingSymbol + v,
          copy.theModelAssignsThisSymbolA +
            pct(v ? 1 - p : p) +
            copy.theIdealCostIs +
            fmt(cost) +
            copy.bitsAFixedPredictionOf50 +
            (i + 1) +
            copy.bitsForTheBlockSoFar,
          diagram,
          code + ' · ' + code.length + (code.length === 1 ? copy.actualBit : copy.actualBits),
        ),
        code,
        sequence,
      };
    });
  },
  canale(choice) {
    const bits = [
        [1, 1, 1],
        [0, 1, 1],
        [0, 1, 0],
        [0, 0, 0],
      ][choice],
      vote = Number(bits.reduce((a, b) => a + b) >= 2);
    function draw(step) {
      return (
        node(80, 110, copy.signal, 1, green, 112) +
        repeat(3, (i) => {
          const y = 38 + 72 * i,
            b = step > 0 ? bits[i] : 1,
            c = b ? cyan : red;
          return (
            link(136, 110, 224, y, c) +
            (step === 1
              ? signal(136, 110, 224, y, c)
              : step === 2
                ? signal(287, y, 387, 110, c)
                : '') +
            dot(260, y, 26, base, c) +
            txt(260, y + 7, b, c, 23) +
            (step === 2 ? link(287, y, 387, 110, c) : '')
          );
        }) +
        (step === 2 ? node(446, 110, copy.vote, vote, vote ? cyan : red, 110) : '')
      );
    }
    return [
      f(copy.repeatTheSignal, copy.threeCopiesOfTheSameBit, draw(0), copy.value1Becomes111),
      f(
        copy.crossTheChannel,
        copy.eachCorruptedCopyFlipsTheOther,
        draw(1),
        copy.received + bits.join(''),
      ),
      f(
        copy.takeAMajorityVote,
        vote ? copy.theDoorIsCorrectlyIdentifiedAs : copy.theMajorityIsWrongTheRecipient,
        draw(2),
        vote ? copy.signalRecovered : copy.decodingError,
      ),
    ];
  },
  mutua(v) {
    const p = v / 100,
      h = entropy(p);
    const a = 20 * (1 - p),
      b = 20 * p;
    return [
      f(
        copy.twoPossibleStates,
        copy.consider40RepresentativeMomentsWithThe,
        meter(59, copy.on, 0.5, copy.value20OutOf40, green) +
          meter(139, copy.off, 0.5, copy.value20OutOf40),
        copy.beforeReading1Bit,
      ),
      f(
        copy.considerOnlyLitIndicators,
        copy.inTheRightColumnYouWill,
        txt(260, 30, copy.indicatorLit20Cases, ink, 20) +
          meter(
            79,
            copy.engineOn,
            1 - p,
            fmt(a) === '1' ? copy.oneCase : fmt(a) + copy.cases,
            green,
          ) +
          meter(149, copy.engineOff, p, fmt(b) === '1' ? copy.oneCase : fmt(b) + copy.cases),
        copy.remainingUncertainty + fmt(h, 3) + ' bit',
      ),
      f(
        copy.subtractRemainingUncertainty,
        copy.theCurveShowsHowMuchInformation,
        arcChart(p, (r) => 1 - entropy(r), copy.mutualInformation),
        '1 − ' + fmt(h, 3) + ' = ' + fmt(1 - h, 3) + ' bit',
        { mutualInformation: 1 - h },
      ),
    ];
  },
  regressione(rate) {
    let w = 1;
    const frames = [],
      data = [
        [2, 6],
        [4, 8],
        [3, 5],
        [1, 3],
      ];
    data.forEach(([x, y], i) => {
      const pred = x * w,
        e = pred - y,
        g = e * x,
        after = w - rate * g;
      const steps = [
        [
          copy.readTheMeasurement,
          copy.forWind + x + copy.theAlteredDigitsAre + y + copy.theLineShowsTheEstimate,
          'x = ' + x + '   y = ' + y + '   w = ' + fmt(w, 4),
        ],
        [
          copy.makeAPrediction,
          copy.multiplyTheForceBy,
          fmt(w, 4) + ' × ' + x + ' = ' + fmt(pred, 4),
        ],
        [
          copy.compareWithTheCount,
          copy.theVerticalSegmentSeparatesThePrediction,
          copy.residual + fmt(e, 4),
        ],
        [copy.computeTheLoss, copy.squareTheResidualAndDivideBy, 'L ≈ ' + fmt((e * e) / 2, 4)],
        [copy.findTheGradient, copy.multiplyTheResidualByXThe, copy.gradient2 + fmt(g, 4)],
        [
          copy.updateTheWeight,
          copy.subtractTheGradientMultipliedByThe + fmt(after * x, 4) + copy.digits,
          copy.wFrom + fmt(w, 4) + copy.to + fmt(after, 4),
        ],
      ];
      steps.forEach(([title, body, calc], k) => {
        const m = k === 5 ? after : w,
          X = (t) => 54 + 104 * t,
          Y = (t) => 183 - 15 * t;
        const chart =
          repeat(
            6,
            (j) =>
              line(54, Y(2 * j), 475, Y(2 * j), edge, 1) + txt(34, Y(2 * j) + 5, 2 * j, soft, 16),
          ) +
          txt(55, 20, copy.alteredDigits, ink, 17, 'start') +
          txt(261, 20, copy.evening + (i + 1) + copy.of4, soft, 17) +
          txt(480, 20, 'w = ' + fmt(m, 4), green, 18, 'end') +
          repeat(4, (j) => txt(X(j + 1), 206, j + 1, soft, 16)) +
          txt(59, 206, copy.windForce, ink, 16, 'start') +
          (k === 5 ? line(X(0), Y(0), X(4), Y(4 * w), soft, 2, '5 6') : '') +
          `<g class="slope" data-delta="${k === 5 ? (15 * (after - w)) / 104 : 0}">` +
          line(X(0), Y(0), X(4), Y(4 * m), cyan, 3) +
          '</g>' +
          (k >= 2 ? line(X(x), Y(y), X(x), Y(x * m), red, 4) : '') +
          (k === 5 ? signal(X(x), Y(pred), X(x), Y(after * x), cyan) : '') +
          data
            .map(([a, b], j) => dot(X(a), Y(b), j === i ? 8 : 5, j === i ? green : soft, base))
            .join('') +
          (k ? dot(X(x), Y(x * m), 6, base, cyan) : '');
        frames.push(f(title, body, chart, calc));
      });
      w = after;
    });
    return frames;
  },
  classificazione(v) {
    let z = Math.log(v / (100 - v));
    const p = 0.8,
      h = entropy(p),
      frames = [];
    for (let i = 0; i < 10; i++) {
      const q = logistic(z),
        cost = -p * log(q) - (1 - p) * log(1 - q),
        kl = cost - h,
        gradient = (q - p) / Math.LN2;
      const max = 5.5;
      const view =
        repeat(
          10,
          (j) =>
            dot(50 + j * 46, 30, 15, j < 8 ? cyan : green) +
            txt(50 + j * 46, 36, j < 8 ? copy.savedInitial : copy.lostInitial, 'var(--bg)', 16),
        ) +
        meter(91, copy.predictedSaved, q, pct(q), cyan) +
        txt(24, 156, copy.entropy + fmt(h, 3), green, 17, 'start') +
        txt(494, 156, 'KL ' + fmt(kl, 3), cyan, 17, 'end') +
        box(24, 168, 470, 18, edge, 'var(--line)') +
        box(24, 168, (470 * h) / max, 18, 'none', green) +
        box(24 + (470 * h) / max, 168, (470 * kl) / max, 18, 'none', cyan) +
        txt(260, 213, copy.meanCost + fmt(cost, 3) + ' bit', ink, 18);
      frames.push(
        f(
          i ? copy.after + i + (i === 1 ? copy.update : copy.updates) : copy.theInitialPrediction,
          copy.theGoldPartIsTheInevitable +
            (Math.abs(q - p) < 0.001
              ? copy.theTwoDistributionsAlmostCoincide
              : copy.theNextStepAdjustsConfidenceIn + (q < p ? copy.upwards : copy.downwards)),
          view,
          'z = ' + fmt(z, 3) + copy.gradient + fmt(gradient, 3),
        ),
      );
      z -= 1.7 * gradient;
    }
    return frames;
  },
  alberi(t) {
    const cards = [1, 1, 1, 0, 1, 0, 0, 0],
      n = t - 3,
      a = cards.slice(0, n).reduce((x, y) => x + y),
      b = 4 - a;
    const h1 = entropy(a / n),
      h2 = entropy(b / (8 - n)),
      mean = (n * h1 + (8 - n) * h2) / 8;
    function plot(k) {
      return (
        txt(260, 26, copy.humidityInNotches, soft) +
        repeat(8, (i) => {
          const x = 43 + i * 62;
          return (
            (cards[i] ? dot(x, 73, 14, green) : curve('M' + x + ' 57l16 30h-32z', cyan, 4)) +
            txt(x, 115, i + 4, ink)
          );
        }) +
        (k
          ? line(12 + 62 * n, 45, 12 + 62 * n, 126, red, 3) +
            node(129, 175, copy.upTo + t, a + ' H · ' + (n - a) + ' N', green, 183) +
            node(388, 175, copy.over + t, b + ' H · ' + (8 - n - b) + ' N', cyan, 183)
          : txt(260, 176, copy.value4HelionAnd4Nereide, ink, 21))
      );
    }
    return [
      f(copy.countTheCards, copy.theStationsAreLevel, plot(0), 'H = 1 bit'),
      f(
        copy.splitTheBundle,
        copy.eachCardFollowsOneBranch,
        plot(1),
        copy.hOnTheLeft + fmt(h1, 3) + copy.onTheRight + fmt(h2, 3),
      ),
      f(
        copy.measureTheGain,
        copy.theThresholdReducesAverageUncertaintyBy +
          fmt(1 - mean, 3) +
          copy.bitsMoveTheSliderToCompare,
        plot(2),
        copy.gain1 + fmt(mean, 3) + ' = ' + fmt(1 - mean, 3) + ' bit',
      ),
    ];
  },
  gruppi(choice) {
    const points = [1, 2, 3, 6, 9, 10];
    let centers = [
        [1, 4],
        [6, 10],
        [2, 9],
      ][choice],
      groups = [];
    const frames = [],
      X = (x) => 25 + 43 * x;
    function plot() {
      return (
        txt(260, 28, copy.temperaturesAtDawn, soft) +
        line(25, 92, 495, 92) +
        repeat(11, (i) => txt(X(i), 75, i, soft, 16)) +
        points
          .map((p, i) => {
            const g = groups[i],
              c = g === 0 ? green : g === 1 ? cyan : ink;
            return (
              (g === undefined ? '' : line(X(p), 100, X(centers[g]), 164, c, 2)) +
              dot(X(p), 92, 9, c, base)
            );
          })
          .join('') +
        centers
          .map(
            (p, i) =>
              box(X(p) - 8, 157, 16, 16, i ? cyan : green, i ? cyan : green) +
              txt(X(p), 201, fmt(p), i ? cyan : green, 18),
          )
          .join('')
      );
    }
    const cost = () => points.reduce((s, p, i) => s + (p - centers[groups[i]]) ** 2, 0);
    frames.push(
      f(
        copy.chooseTwoCentres,
        copy.circlesMarkCardsAndSquaresMark,
        plot(),
        copy.centresAt + centers.join(copy.and),
      ),
    );
    for (let i = 0; i < 10; i++) {
      const next = points.map((p) => Number(Math.abs(p - centers[0]) > Math.abs(p - centers[1])));
      if (next.every((x, j) => x === groups[j])) {
        frames.push(
          f(
            copy.theClustersAreStable,
            copy.noCardChangesClusterTheSum,
            plot(),
            copy.cost + fmt(cost()),
          ),
        );
        break;
      }
      groups = next;
      frames.push(
        f(copy.assignTheCards, copy.compareTheTwoDistancesForEach, plot(), copy.cost + fmt(cost())),
      );
      centers = centers.map((c, j) => {
        const a = points.filter((p, k) => groups[k] === j);
        return a.reduce((x, y) => x + y) / a.length;
      });
      frames.push(
        f(copy.moveTheCentres, copy.eachSquareReachesTheAverageOf, plot(), copy.cost + fmt(cost())),
      );
    }
    return frames;
  },
  grafi(v) {
    const p = v / 100;
    const { rain: a, dry: b, posterior: r } = camera(p);
    function plot(k) {
      let s =
        node(77, 102, copy.rain, k === 3 ? pct(r) : '30%', k === 3 ? cyan : green, 130) +
        node(260, 102, copy.umbrella, copy.yesNo, green, 126) +
        node(442, 102, copy.signal, copy.yes, cyan, 128);
      s += link(143, 102, 194, 102) + link(325, 102, 375, 102);
      if (k >= 1) s += link(444, 147, 264, 147, cyan);
      if (k === 1) s += signal(444, 147, 264, 147, cyan);
      if (k === 2) s += signal(260, 147, 77, 147, cyan);
      if (k >= 2) s += link(260, 147, 77, 147, cyan);
      return (
        s +
        txt(260, 31, copy.fromCauseToSignal, soft) +
        txt(260, 191, k ? copy.fromSignalToCause : copy.beforeObserving, k ? cyan : soft)
      );
    }
    return [
      f(copy.startWithTheCause, copy.rainAffectsTheUseOfThe, plot(0), copy.pRain30),
      f(
        copy.observeAPositiveSignal,
        copy.withAnUmbrellaTheCameraSays +
          pct(1 - p) +
          copy.ofCasesWithoutAnUmbrellaIt +
          pct(p) +
          copy.ofCases,
        plot(1),
        copy.symmetricError + pct(p),
      ),
      f(
        copy.sumTheTwoPossibilities,
        copy.calculateTheProbabilityOfTheSignal,
        plot(2),
        copy.inRain + pct(a) + copy.inSunshine + pct(b),
      ),
      f(copy.updateTheProbability, copy.weightTheTwoResultsByThe, plot(3), copy.pRainYes + pct(r)),
    ];
  },
  complessita(k) {
    const a = Array.from({ length: 12 }, (_, i) => Number(i >= k)),
      b = a.slice().reverse(),
      price = 5 + 4 * k;
    const chart =
      txt(24, 34, copy.training, green, 18, 'start') +
      row(a, -1, 74) +
      txt(24, 140, copy.testOnFreshData, cyan, 18, 'start') +
      row(b, -1, 179);
    return [
      f(
        copy.compareTwoStrategies,
        copy.memoryRetainsAllValuesTheRule,
        chart,
        copy.initialErrorsRule + k + copy.memory0,
      ),
      f(
        copy.includeTheCostOfTheModel,
        copy.theRuleUsesOneBitOf,
        meter(59, copy.ruleAndCorrections, price / 25, price + ' bit', green) +
          meter(140, copy.memory2, 13 / 25, copy.value13Bits, cyan),
        price === 13
          ? copy.sameCost
          : price < 13
            ? copy.theRuleIsShorter
            : copy.theLookupTableIsShorter,
      ),
      f(
        copy.testBothPredictions,
        copy.theExceptionsHavePassedToThe,
        chart,
        copy.testErrorsRule + k + copy.memory + 2 * k,
      ),
    ];
  },
  rete(x) {
    const w = 1,
      v = -1,
      h = logistic(w * x),
      q = logistic(v * h),
      d = (q - 1) / Math.LN2,
      gv = d * h,
      gw = d * v * h * (1 - h) * x;
    const v2 = v - 0.8 * gv,
      w2 = w - 0.8 * gw,
      h2 = logistic(w2 * x),
      q2 = logistic(v2 * h2);
    const items = [
      [copy.readTheLightSensor, copy.theTargetIs1ThatIs, 'w = 1 · v = −1'],
      [copy.activateTheMiddleStage, copy.multiplyXByWAndApply, 'h = ' + fmt(h, 4)],
      [copy.announceTheDay, copy.multiplyHByVAndStill, 'q = ' + pct(q)],
      [copy.measureSurprise, copy.itIsReallyDay, '−log₂ q = ' + fmt(-log(q), 3) + ' bit'],
      [copy.backToTheSecondWeight, copy.theDerivativeOfTheLossWith, copy.gradientOfV + fmt(gv, 4)],
      [copy.backToTheFirstWeight, copy.theSignalGoesBackThroughV, copy.gradientOfW + fmt(gw, 4)],
      [
        copy.adjustAndTryAgain,
        copy.updateBothWeightsWithStep0 + pct(q2) + copy.compareSurpriseBeforeAndAfter,
        copy.from + fmt(-log(q), 3) + copy.to + fmt(-log(q2), 3) + ' bit',
      ],
    ];
    return items.map(([name, body, calc], k) => {
      const end = k === 6;
      let svg =
        node(69, 100, copy.lightX, fmt(x), green, 110) +
        node(260, 100, copy.middle, k ? fmt(end ? h2 : h, 3) : '?', k ? cyan : soft, 123) +
        node(450, 100, copy.day, k > 1 ? pct(end ? q2 : q) : '?', k > 1 ? cyan : soft, 115) +
        link(125, 100, 196, 100, k ? cyan : edge) +
        link(323, 100, 390, 100, k > 1 ? cyan : edge) +
        txt(160, 47, 'w = ' + fmt(end ? w2 : w, 3), green) +
        txt(360, 47, 'v = ' + fmt(end ? v2 : v, 3), green);
      if (k >= 4 && !end) svg += link(450, 157, 260, 157, red) + txt(355, 189, fmt(gv, 3), red);
      if (k === 5) svg += link(255, 157, 69, 157, red) + txt(161, 189, fmt(gw, 3), red);
      if (k === 1 || end) svg += signal(125, 100, 196, 100, cyan);
      if (k === 2 || end) svg += signal(323, 100, 390, 100, cyan);
      if (k === 4) svg += signal(450, 157, 260, 157, red);
      if (k === 5) svg += signal(255, 157, 69, 157, red);
      if (k === 3 || end)
        svg += txt(260, 189, copy.loss + fmt(-log(end ? q2 : q), 3) + ' bit', green, 20);
      return f(name, body, svg, calc);
    });
  },
  generazione(choice, seed = 1) {
    const src = ['010101010101', '000000111111', '001101100011'][choice],
      counts = [
        [1, 1],
        [1, 1],
      ];
    for (let i = 1; i < src.length; i++) counts[src[i - 1]][src[i]]++;
    let state = seed * 13007,
      out = '0';
    const frames = [];
    const draw = () =>
      txt(24, 24, copy.archiveStrip, soft, 18, 'start') +
      row([...src], -1, 65) +
      txt(24, 145, copy.practiceStrip, cyan, 18, 'start') +
      row([...out.padEnd(12, '·')], out.length - 1, 183);
    frames.push(
      f(
        copy.fillInTheNotebooks,
        copy.alwaysStartWithZero,
        draw(),
        copy.afterZeroTallies + counts[0].join(copy.and),
      ),
    );
    for (let i = 1; i < 12; i++) {
      const last = out.at(-1),
        [a, b] = counts[last],
        p = a / (a + b);
      state = (state * 16807) % 2147483647;
      const u = state / 2147483647;
      out += u < p ? '0' : '1';
      frames.push(
        f(
          copy.after + last + copy.isFollowedBy + out.at(-1),
          copy.theProbabilityOfZeroIs + pct(p) + copy.drawANumberBetween0And,
          draw(),
          copy.draw + fmt(u, 4) + copy.threshold + fmt(p, 4),
        ),
      );
    }
    return frames;
  },
};

import { settings as controls, traces as simulations } from './percorso/indice.js';
import { logistic } from './common/numeri.js';
Object.assign(settings, controls);
Object.assign(traces, simulations);
