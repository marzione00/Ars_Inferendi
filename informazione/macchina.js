import { agree, locale, minus } from '../assets/i18n/locale.js';
import { copy } from '../assets/i18n/macchina.js';
import { examples, machine, logit } from './calcoli.js';
import { instruments, names } from './strumenti.js';

const f = (v, d = 4) =>
  minus(Number(v.toFixed(d)).toLocaleString(locale, { maximumFractionDigits: d }));
const pct = (v) => f(v * 100, 3) + '%';
const bits = (v) => agree(f(v) + ' bit');
const bitsFine = (v) => agree(f(v, 5) + ' bit');
const excess = (v) => (v > 1e-12 && v < 0.00005 ? copy.value00001Bit2 : bits(v));
const signed = (v) => (v < 0 ? '(' + f(v, 5) + ')' : f(v, 5));
const decimal = (v) => f(v, 6);

export function inspection(s, finished = false) {
  const event = s.wet ? copy.rain : copy.sunshine;
  const chance = s.wet ? 'q' : '1 − q';
  const delta = s.future - s.expected;
  const direction = s.grad > 0 ? copy.decreases : copy.increases;
  return [
    [
      copy.whereDoesTheReportComeFrom,
      copy.openTheDiaryYouRead + event + copy.youCanSeeTheTownS,
      copy.pRain + pct(s.p) + copy.pSun + pct(1 - s.p),
    ],
    [
      copy.countObservations,
      copy.inTheDiaryYouCount +
        (s.rain === 1 ? copy.oneDay : f(s.rain) + copy.days) +
        copy.ofRainAnd +
        (s.n - s.rain) +
        copy.ofSunshineTheFrequencyRIs +
        (s.p === s.r
          ? copy.hereItMatchesTheClimateProbability
          : copy.hereItDiffersFromTheClimate + pct(s.p) + ').'),
      'r = ' + s.rain + ' / ' + s.n + ' = ' + pct(s.r),
    ],
    [
      copy.whatProbabilityDidTheModelAssign,
      copy.theModelMakesTheSameForecast + event + copy.beforeSeeingIt,
      'Q(' + event + ') = ' + chance + ' = ' + pct(s.chance),
    ],
    [
      copy.whatDoesThisPageCost,
      copy.theLossIsTheSurpriseCalculated,
      '−log₂(' + decimal(s.chance) + ') ≈ ' + bits(s.cost),
    ],
    [
      copy.whichAverageAreYouMeasuring,
      copy.onTheDiaryTheModelSpends +
        bits(s.loss) +
        copy.perDayInTheActualClimate +
        bits(s.expected) +
        copy.subtractTheClimateEntropyToSee,
      'KL = H(P,Q) − H(P)\n' +
        f(s.expected, 6) +
        ' − ' +
        f(s.h, 6) +
        (s.gap > 1e-12 && s.gap < 0.00005 ? copy.value00001Bit : ' ≈ ' + bitsFine(s.gap)),
    ],
    [
      copy.howWillTheNextPredictionChange,
      Math.abs(s.grad) < 1e-10
        ? copy.theEstimateMatchesTheObservedFrequency
        : finished
          ? copy.theSimulationHasStoppedTheFormula
          : copy.theGradientMeasuresTheSlopeOf +
            direction +
            copy.from +
            pct(s.q) +
            copy.to +
            pct(s.proposed) +
            '. ' +
            (delta > 1e-10 ? copy.theExpectedCostUnderTheTrue : copy.pressApplyToUseTheUpdate),
      'w′ = w − (q − r) / ln 2 ≈ ' + f(s.w, 5) + ' − ' + signed(s.grad) + ' ≈ ' + f(s.next, 5),
    ],
  ];
}

export function mountMachine({ stop, play, isPlaying }) {
  const $ = (sel) => document.querySelector(sel);
  const set = (sel, value) => {
    $(sel).textContent = value;
  };
  const source = $('#sample'),
    slider = $('#guess'),
    loop = $('#cycle'),
    fit = $('#fit');
  const board = $('#instruments');
  let sample,
    own = null,
    pos = 0,
    w = 0;
  const weights = [];
  const pictures = [];
  const units = names.map((name, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML =
      '<span class="sequence-no">0' +
      (i + 1) +
      '</span><span class="device"></span><span class="unit-name">' +
      name +
      '</span><b></b>';
    b.onclick = () => jump(i);
    board.append(b);
    return b;
  });

  function show(n) {
    pos = n;
    const s = machine(sample, w);
    const done = Math.abs(s.q - s.r) < 0.00005;
    const limit = weights.length >= 200;
    const finish = done || limit;
    const [title, body, formula] = inspection(s, finish)[pos];
    if ((n === 5 && isPlaying(loop)) || (finish && isPlaying(fit))) stop();
    loop.dataset.idle = n === 5 ? copy.replay : copy.play;
    if (!isPlaying(loop)) loop.textContent = loop.dataset.idle;
    $('#go-back').disabled = n === 0;
    $('#go-next').disabled = n === 5;
    $('#fit-step').disabled = fit.disabled = finish;
    $('#fit-undo').disabled = !weights.length;
    set('#phase', copy.stage + (pos + 1) + copy.of6);
    set('#machine-title', title);
    set('#machine-note', body);
    set('#machine-math', formula);
    set('#guess-out', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '%');
    set('#current-q', pct(s.q));
    set('#pass-count', String(weights.length));
    set('#weather-p', pct(s.p));
    set('#frequency-r', pct(s.r));
    set('#mean-loss', bits(s.loss));
    set('#model-cost', bits(s.expected));
    set('#ideal-cost', bits(s.h));
    set('#extra-cost', excess(s.gap));
    const first = weights.length ? machine(sample, weights[0]) : s;
    const max = Math.max(first.loss, first.expected, 1, s.expected);
    for (const [id, value] of [
      ['#sample-bar', s.loss],
      ['#climate-bar', s.h],
      ['#extra-bar', s.gap],
    ]) {
      $(id).style.width = (100 * value) / max + '%';
    }
    const sign = s.future - s.expected;
    const previous = weights.length ? machine(sample, weights.at(-1)) : null;
    set(
      '#penalty',
      previous && s.p !== s.r
        ? copy.lastUpdateDiary +
            f(previous.loss, 5) +
            ' → ' +
            bitsFine(s.loss) +
            copy.climate +
            f(previous.expected, 5) +
            ' → ' +
            bitsFine(s.expected) +
            '.' +
            (s.expected - previous.expected > 1e-8 ? copy.diaryLossFallsWhileExpectedClimate : '')
        : s.p === s.r
          ? copy.theProportionsInTheDiaryMatch
          : sign > 1e-10 && !finish
            ? copy.watchTheNextUpdateDiaryLoss +
              bits(s.estimated) +
              copy.theClimateCostWillRiseTo +
              bits(s.future) +
              '.'
            : copy.rainyDaysInTheDiary +
              pct(s.r) +
              copy.climateProbability +
              pct(s.p) +
              copy.theProgramLearnsFromTheDiary,
    );
    set(
      '#fit-note',
      (done
        ? copy.theEstimateIsWithin0005
        : limit
          ? copy.reachedTheLimitOf200Updates
          : copy.nextRainPrediction + pct(s.proposed) + '.') +
        copy.weight +
        f(s.w, 5) +
        copy.gradient +
        f(s.grad, 5) +
        '.',
    );
    $('#page-rain').disabled = !s.rain;
    $('#page-sun').disabled = s.n === s.rain;
    $('#page-rain').setAttribute('aria-pressed', String(s.wet));
    $('#page-sun').setAttribute('aria-pressed', String(!s.wet));

    instruments(s).forEach(({ name, image, value }, i) => {
      const b = units[i];
      if (i === n) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
      b.classList.toggle('seen', i < n);
      b.setAttribute('aria-label', i + 1 + ' · ' + name + ' · ' + value);
      b.querySelector('b').textContent = value;
      if (pictures[i] !== image) {
        b.querySelector('.device').innerHTML = image;
        pictures[i] = image;
      }
    });
  }
  function reset() {
    stop();
    w = logit(Number(slider.value) / 100);
    weights.length = 0;
    show(0);
  }
  function jump(n) {
    stop();
    show(n);
  }
  function update() {
    weights.push(w);
    w = machine(sample, w).next;
    show(5);
  }
  function choose() {
    sample = { ...(source.value === 'diario' ? own : examples[source.value]) };
    reset();
  }
  function selectEvent(wet) {
    sample.wet = wet;
    jump(3);
  }
  $('#page-rain').onclick = () => selectEvent(true);
  $('#page-sun').onclick = () => selectEvent(false);
  function openSample() {
    choose();
    $('#predictor').scrollIntoView();
    source.focus({ preventScroll: true });
  }
  $('#anomaly').onclick = () => {
    source.value = 'insolito';
    slider.value = 1;
    openSample();
  };
  source.onchange = choose;
  slider.oninput = reset;
  loop.onclick = () => play(loop, () => show((pos + 1) % 6), Number($('#tempo').value));
  $('#tempo').onchange = stop;
  $('#go-back').onclick = () => jump(pos - 1);
  $('#go-next').onclick = () => jump(pos + 1);
  $('#fit-reset').onclick = reset;
  $('#fit-step').onclick = () => {
    stop();
    update();
  };
  $('#fit-undo').onclick = () => {
    stop();
    w = weights.pop();
    show(5);
  };
  fit.onclick = () => play(fit, update, Math.max(180, Number($('#tempo').value) / 8));
  if (source.value === 'diario' || !source.value) source.value = 'rocca';
  choose();
  return (snapshot) => {
    own = snapshot;
    const opt = source.querySelector('[value="diario"]');
    opt.disabled = false;
    opt.textContent = copy.yourDiary + snapshot.n + (snapshot.n === 1 ? copy.day : copy.days);
    source.value = 'diario';
    openSample();
  };
}
