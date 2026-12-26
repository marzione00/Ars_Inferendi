import { mountBench, mountReceiver, mountArchive } from './banco.js';
import { agree, locale, minus } from '../assets/i18n/locale.js';
import { copy } from '../assets/i18n/capitolo.js';
import { mountMachine } from './macchina.js';
import { illustrate } from './esempi.js';
import { drawers } from '../assets/solidi.js';
import { reader } from '../assets/lettura.js';
import { entropy } from '../assets/experiments.js';
import { parts, lookup, draws, diary, month, observation } from './calcoli.js';

const $ = (s, node = document) => node.querySelector(s);
const all = (s, node = document) => Array.from(node.querySelectorAll(s));
const set = (s, v) => {
  $(s).textContent = v;
};
const fmt = (x, n = 3) =>
  minus(Number(x.toFixed(n)).toLocaleString(locale, { maximumFractionDigits: n }));
const bits = (x, n) => (Number.isFinite(x) ? agree(fmt(x, n) + ' bit') : copy.impossible);
const terms = [
  copy.iXIsTheBitSurprise,
  copy.theLogarithmOnBaseTwoCounts,
  copy.pXIsTheProbabilityOf,
  copy.hXIsEntropyBeforeReading,
  copy.theSummationRepeatsTheCalculationFor,
];
function compare(rain) {
  for (const b of all('[data-weather]'))
    b.setAttribute('aria-pressed', String((b.dataset.weather === 'rain') === rain));
  for (const [i, grid] of all('.hundred').entries()) {
    const n = i ? 1 : 50;
    grid.replaceChildren(
      ...Array.from({ length: 100 }, (_, j) => {
        const wet = j < n;
        const cell = document.createElement('i');
        cell.classList.add(wet ? 'wet' : 'dry');
        cell.classList.toggle('chosen', wet === rain);
        cell.style.setProperty('--delay', String(j * 4) + 'ms');
        return cell;
      }),
    );
    set(i ? '#rock-cost' : '#port-cost', bits(parts(n / 100)[rain ? 0 : 1].cost, 4));
  }
  set('#atlas-text', rain ? copy.rainAppearsInBlueItFills : copy.sunshineAppearsInAmberItFills);
}
for (const b of all('[data-weather]')) b.onclick = () => compare(b.dataset.weather === 'rain');
compare(true);

// Un solo esperimento alla volta. Un cambio sezione non lascia una riproduzione nascosta.
let timer, playing, active;
function stop() {
  clearInterval(timer);
  timer = null;
  if (playing) playing.textContent = playing.dataset.idle;
  playing = null;
  active = null;
}
function play(button, tick, ms) {
  if (playing === button) {
    stop();
    return;
  }
  stop();
  playing = button;
  active = button.closest('figure');
  button.dataset.idle = button.textContent;
  button.textContent = copy.pause;
  timer = setInterval(tick, ms);
  tick();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.target === active && !entry.isIntersecting) stop();
  });
  for (const panel of all('figure.panel')) observer.observe(panel);
}
function sequence(id, max, render) {
  const panel = $('#' + id),
    bar = $('.bar', panel);
  bar.innerHTML =
    '<button class="primary">' +
    copy.play +
    '</button><button>' +
    copy.back +
    '</button><button>' +
    copy.step2 +
    '</button><button>' +
    copy.restart +
    '</button>';
  const [auto, back, step, reset] = all('button', bar);
  let frame = 0;
  function show(n) {
    frame = n;
    render(n);
    back.disabled = n === 0;
    step.disabled = n === max;
    if (n === max && playing === auto) stop();
    auto.dataset.idle = n === max ? copy.replay : copy.play;
    if (playing !== auto) auto.textContent = auto.dataset.idle;
  }
  function jump(n) {
    stop();
    show(n);
  }
  auto.onclick = () => play(auto, () => show(frame === max ? 0 : frame + 1), 2500);
  back.onclick = () => jump(frame - 1);
  step.onclick = () => jump(frame + 1);
  reset.onclick = () => jump(0);
  $('select', panel).onchange = () => jump(0);
  show(0);
}
sequence('drawer', 3, (n) => {
  const frames = lookup(+$('#secret').value);
  const { lo, hi, code, mid, right } = frames[n];
  $('.drawer-scene svg').innerHTML = drawers(lo, hi);
  $('.shelves').innerHTML = frames
    .map((s, i) => {
      const cells = Array.from({ length: 8 }, (_, j) => {
        const chosen = j + 1 >= s.lo && j + 1 <= s.hi;
        return '<span class="' + (chosen ? 'keep' : '') + '">' + (j + 1) + '</span>';
      }).join('');
      return (
        '<div class="' +
        (i === n ? 'now' : i > n ? 'future' : '') +
        '"><b>' +
        (i ? agree(i + ' bit') : copy.start) +
        '</b>' +
        cells +
        '</div>'
      );
    })
    .join('');
  set('#drawer-count', hi - lo + 1 + (lo === hi ? copy.drawer : copy.drawers));
  const answered = n
    ? copy.numberGreaterThan + mid + '? ' + (right ? copy.yes : 'No') + copy.code + code + '. '
    : '';
  set(
    '#drawer-note',
    answered +
      (n === 3
        ? copy.theKeyIsInDrawer + lo + '.'
        : copy.nextQuestionTheNumberIsGreater + frames[n + 1].mid + '?'),
  );
});
sequence('weights', 3, (n) => {
  const where = $('#where'),
    pair = parts(+where.value / 100);
  set('#weight-count', copy.step + (n + 1) + copy.of4);
  const h = entropy(+where.value / 100);
  const table = $('#weights table');
  table.dataset.stage = n;
  for (const cell of all('tbody td, tfoot td', table)) {
    const stage = cell.closest('tfoot') ? 3 : cell.cellIndex - 1;
    cell.setAttribute('aria-hidden', String(stage > n));
  }
  pair.forEach(({ probability, cost, contribution }, i) => {
    const fields = all('tbody tr', table)[i].cells;
    fields[1].textContent = fmt(probability, 2);
    fields[2].textContent = fmt(cost, 4);
    fields[3].textContent = fmt(contribution, 4);
    all('.weight-strip div')[i].style.width = (n >= 2 ? (100 * contribution) / h : 0) + '%';
  });
  set('#weights tfoot td', fmt(h, 4));
  set(
    '#weight-note',
    [
      copy.startFromTheProbabilitiesOfThe,
      copy.calculateTheSurpriseOfEachOutcome,
      copy.multiplyAnySurprisesByTheLikelihood,
      copy.addUpTheTwoProductsBefore + bits(h, 4) + copy.ofInformation,
    ][n],
  );
});

function path(values, x, y) {
  return values.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(2) + ' ' + y(v).toFixed(2)).join('');
}
const curveX = (i) => 47 + 4.06 * i,
  curveY = (v) => 172 - 148 * v;
setCurve();
function setCurve() {
  $('#curve').setAttribute(
    'd',
    path(
      Array.from({ length: 101 }, (_, i) => entropy(i / 100)),
      curveX,
      curveY,
    ),
  );
}
const chance = $('#chance');
let seed = 9,
  data,
  day = 10;
const limit = 10000;
function change() {
  stop();
  const v = +chance.value,
    p = v / 100,
    h = entropy(p);
  data = diary(draws(seed, limit), p);
  set('#chance-out', v + '%');
  chance.setAttribute('aria-valuetext', v + '%');
  for (const b of all('[data-p]')) b.setAttribute('aria-pressed', String(+b.dataset.p === v));
  const [wet, dry] = parts(p);
  set('#rain-cost', bits(wet.cost));
  set('#sun-cost', bits(dry.cost));
  set('#h-cost', bits(h));
  set(
    '#chance-note',
    h === 0
      ? copy.theOnlyPossibleMessageIsCertain
      : p === 0.5
        ? copy.atTheTopOfTheCurve
        : copy.theHorizontalAxisIndicatesTheProbability +
          (100 - v) +
          copy.byExchangingTheTwoOutcomesThe +
          bits(h, 4) +
          copy.perDay,
  );
  const x = curveX(v),
    y = curveY(h);
  $('#guides').setAttribute('d', 'M47 ' + y + 'H' + x + 'V172');
  $('#entropy-chart circle').setAttribute('cx', x);
  $('#entropy-chart circle').setAttribute('cy', y);
  showDay(day);
}
chance.oninput = change;
for (const b of all('[data-p]'))
  b.onclick = () => {
    chance.value = b.dataset.p;
    change();
  };
function showDay(n) {
  day = Math.max(0, Math.min(n, limit));
  const { news, rain, sums, h } = data;
  const last = news[day - 1];
  set('#n-day', copy.day + day + copy.rain2 + Math.round(+chance.value) + '%');
  $('#days').innerHTML = news
    .slice(Math.max(day - 30, 0), day)
    .map(
      ({ wet }) =>
        '<span class="' + (wet ? 'wet' : 'dry') + '">' + (wet ? copy.r : 'S') + '</span>',
    )
    .join('');
  $('#take-diary').disabled = !day;
  set(
    '#copy-label',
    day
      ? copy.copy + (day === 1 ? copy.theFirstReport : copy.theFirst + fmt(day) + copy.reports)
      : copy.aDayGoesForwardToFilling,
  );
  const p = +chance.value / 100;
  const report = last
    ? copy.draw +
      fmt(Math.floor(last.u * 1e6) / 1e6, 6) +
      (last.wet ? ' < ' : ' ≥ ') +
      fmt(p, 2) +
      '. ' +
      (last.wet ? copy.rain : copy.sunshine) +
      ', ' +
      bits(last.cost) +
      '. '
    : '';
  set(
    '#today',
    day
      ? (day === limit ? copy.limitOf10000Days : '') +
          report +
          copy.rainyDays +
          rain[day] +
          copy.outOf +
          day +
          copy.total +
          bits(sums[day]) +
          '.'
      : copy.noCommentsAnAdvanceOfA,
  );
  set('#average', day ? bits(sums[day] / day) : '—');
  set('#target-h', bits(h));
  const means = sums.slice(1, day + 1).map((sum, i) => sum / (i + 1));
  const maxY = Math.max(1, Math.ceil(Math.max(0, ...means) * 2) / 2);
  const maxX = Math.max(30, day);
  const x = (i) => 51 + (i * 399) / (maxX - 1),
    y = (val) => 164 - (140 * val) / maxY;
  set('#max-bit', fmt(maxY));
  set('#max-day', maxX);
  $('#target').setAttribute('d', 'M51 ' + y(h) + 'H450');
  $('#observed').setAttribute('d', path(means, x, y));
  $('#last').style.display = day ? '' : 'none';
  $('#last').setAttribute('cx', x(Math.max(0, day - 1)));
  $('#last').setAttribute('cy', y(means.at(-1) || 0));
  $('#prev').disabled = !day;
  $('#many').disabled = $('#next').disabled = day === limit;
  if (day === limit) {
    stop();
    set('#run', copy.replay);
  } else if (playing !== $('#run')) set('#run', copy.play);
}
for (const [id, delta] of [
  ['#prev', -1],
  ['#next', 1],
  ['#many', 100],
  ['#rewind', 0],
]) {
  $(id).onclick = () => {
    stop();
    showDay(delta ? day + delta : 0);
  };
}
$('#run').onclick = () => play($('#run'), () => showDay(day === limit ? 1 : day + 1), 540);
$('#draw').onclick = () => {
  seed += 101;
  change();
};
change();
let wetDay = false;
function encode() {
  const { raw, code } = month(wetDay);
  for (const [cls, word] of [
    ['.plain', raw],
    ['.encoded', code],
  ]) {
    $(cls).innerHTML = [...word]
      .map(
        (x, i) =>
          '<span class="' +
          (cls === '.encoded' && i === 0 ? 'prefix' : x === '1' ? 'wet' : 'dry') +
          '">' +
          x +
          '</span>',
      )
      .join('');
  }
  set('#length', agree(code.length + ' bit'));
  set('#rainy-day', (wetDay ? copy.remove : copy.add) + copy.rainOnDay12);
  $('#rainy-day').setAttribute('aria-pressed', String(wetDay));
  set('#sent', wetDay ? copy.thePrefix1SignalsThatThirty : copy.aSingleZeroStandsForThirty);
}
$('#rainy-day').onclick = () => {
  wetDay = !wetDay;
  encode();
};
encode();
const loadDiary = mountMachine({ stop, play, isPlaying: (b) => playing === b });
$('#take-diary').onclick = () => {
  if (day) loadDiary(observation(data, +chance.value / 100, day));
};
illustrate(stop);

mountBench({ play, stop });
mountReceiver();
mountArchive(stop);
reader(stop, terms);
