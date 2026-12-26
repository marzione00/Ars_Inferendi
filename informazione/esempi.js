import { agree, locale, minus } from '../assets/i18n/locale.js';
import { copy } from '../assets/i18n/esempi.js';
import { contest, draws, surprise } from './calcoli.js';
import { inspect, rank } from '../assets/percorso/modello.js';
import { vocab } from '../assets/percorso/decoder.js';

const $ = (s) => document.querySelector(s);
const set = (key, v) => {
  $(key).textContent = v;
};
const f = (v, d = 4) =>
  minus(Number(v.toFixed(d)).toLocaleString(locale, { maximumFractionDigits: d }));
const bit = (v, d = 3) => agree(f(v, d) + ' bit');

export function tokenReading(context, verb) {
  const { p } = inspect(context);
  const [a, b] = ['abbaia', 'abbaiano'].map((v) => p[vocab.indexOf(v)]);
  const q = p[vocab.indexOf(verb)];
  return { q, cost: surprise(q), top: vocab[rank(p)[0][1]], parts: [a, b, 1 - a - b] };
}
function words() {
  const context = $('#phrase').value,
    verb = $('#verb').value;
  const { q, cost, top, parts } = tokenReading(context, verb);
  const tokens = context
    .split(' ')
    .concat(verb)
    .map((word) => {
      const token = document.createElement('span');
      token.textContent = word;
      return token;
    });
  $('#letters').replaceChildren(...tokens);
  ['#singular', '#plural', '#others'].forEach((id, i) => {
    $(id).style.width = 100 * parts[i] + '%';
    $(id)
      .closest('.token-row')
      .classList.toggle('highlight', i === $('#verb').selectedIndex);
    set(['#sg-value', '#pl-value', '#rest-value'][i], f(100 * parts[i], 3) + '%');
  });
  set(
    '#token-explain',
    copy.after +
      context +
      copy.theModelAssignsTheHighestProbability +
      top +
      copy.whenItReads +
      verb +
      copy.itSpends +
      bit(cost, 4) +
      '.',
  );
  set('#token-math', copy.logQ + verb + copy.contextLog + f(q, 7) + ') ≈ ' + bit(cost, 4));
}
function ladder(k) {
  const isHundredth = !Number.isInteger(k);
  const p = isHundredth ? 0.01 : 2 ** -k;
  const fraction = isHundredth ? '1/100' : k ? '1/' + 2 ** k : '1';
  $('#power').value = k;
  $('#power').setAttribute('aria-valuetext', fraction + ' · ' + bit(k));
  set('#halves', bit(k));
  set('#fraction', fraction);
  $('#halves-grid').replaceChildren(
    ...Array.from({ length: 128 }, (_, i) => {
      const fill = Math.min(1, Math.max(0, 128 * p - i));
      const cell = document.createElement('i');
      cell.style.setProperty('--filled', String(fill * 100) + '%');
      return cell;
    }),
  );
  $('#twice').disabled = k === 0;
  $('#half').disabled = k === 7;
  set('#twice', isHundredth ? copy.goTo164 : copy.double);
  set('#half', isHundredth ? copy.goTo1128 : copy.halve);
  $('#hundredth').setAttribute('aria-pressed', String(isHundredth));
  set(
    '#half-note',
    isHundredth
      ? copy.oneCentCoversAWholeBox
      : k === 0
        ? copy.theOutcomeIsCertainYouHave
        : (k === 7 ? copy.oneSquareRemains : copy.remainingSquares + 128 * p + copy.squares) +
          copy.outOf128TheProbabilityIs +
          fraction +
          copy.surpriseIs +
          bit(k) +
          '.',
  );
}
function compare() {
  const n = Number($('#horizon').value);
  const [a, b] = contest(n);
  const lead = a < b ? 'Nyx' : 'Kade';
  $('#horizon').setAttribute('aria-valuetext', n === 1 ? copy.oneDay : n + copy.days);
  set('#contest-label', copy.day2 + n);
  for (const [id, v] of [
    ['a', a],
    ['b', b],
  ]) {
    set('#bill-' + id, bit(v));
    $('#bar-' + id).style.width = (100 * v) / Math.max(a, b) + '%';
  }
  for (const button of document.querySelectorAll('[data-days]')) {
    button.setAttribute('aria-pressed', String(+button.dataset.days === n));
  }
  set(
    '#contest-result',
    (n === 1
      ? copy.itRainsToday
      : copy.oneRainyDayAnd + (n - 1) + (n === 2 ? copy.day : copy.days) + copy.ofSunshine) +
      lead +
      copy.spent +
      bit(Math.abs(a - b)) +
      copy.dailyCostComparison +
      bit(b / n, 4) +
      '.',
  );
}
function contextExample(stop) {
  let seed = 8,
    covered = false;
  function show() {
    const series = draws(seed, 8).map((x) => x < 0.5);
    const alternation = series.map((_, i) => (i % 2 ? !series[0] : series[0]));
    const days = (seq, mask) =>
      seq
        .map((wet, i) =>
          mask && i
            ? '<span>?</span>'
            : '<span class="' + (wet ? 'wet' : 'dry') + '">' + (wet ? copy.r : 'S') + '</span>',
        )
        .join('');
    $('#random-weather').innerHTML = days(series, covered);
    $('#alternate-weather').innerHTML = days(alternation, false);
    $('#first-only').setAttribute('aria-pressed', String(covered));
    set('#first-only', covered ? copy.revealAllDays : copy.revealOnlyTheFirstDay);
    const report = (seq) => seq.map((x) => (x ? copy.r : 'S')).join('');
    set(
      '#sequence-result',
      covered
        ? copy.onTheFirstDayWeHave +
            (series[0] ? copy.rain : copy.sunshine) +
            copy.inTheFirstRow7Bits
        : copy.withIndependentTossesYouRead +
            report(series) +
            copy.withAlternationYouRead +
            report(alternation) +
            copy.theCostDependsOnHowThe,
    );
  }
  $('#first-only').onclick = () => {
    stop();
    covered = !covered;
    show();
  };
  $('#second-sequence').onclick = () => {
    stop();
    seed += 1373;
    show();
  };
  show();
}
export function illustrate(stop) {
  const power = $('#power');
  power.oninput = () => {
    stop();
    ladder(Math.round(+power.value));
  };
  power.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    $('#' + (['ArrowLeft', 'ArrowDown'].includes(e.key) ? 'twice' : 'half')).click();
  };
  $('#twice').onclick = () => {
    stop();
    ladder(Math.ceil(+power.value) - 1);
  };
  $('#half').onclick = () => {
    stop();
    ladder(Math.floor(+power.value) + 1);
  };
  $('#hundredth').onclick = () => {
    stop();
    ladder(surprise(0.01));
  };
  ladder(3);
  $('#horizon').oninput = () => {
    stop();
    compare();
  };
  for (const button of document.querySelectorAll('[data-days]')) {
    button.onclick = () => {
      stop();
      $('#horizon').value = button.dataset.days;
      compare();
    };
  }
  compare();
  contextExample(stop);
  $('#phrase').onchange = $('#verb').onchange = () => {
    stop();
    words();
  };
  words();
}
