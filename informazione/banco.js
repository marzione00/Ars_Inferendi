import { readArchive, archiveDay } from './archivio.js';
import { locale, localize as t } from '../assets/i18n/locale.js';
import { magnetReading, portChannel } from './calcoli.js';

const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
const bits = (value) => number.format(value) + t(' bit', value === 1 ? ' bit' : ' bits');

export function mountBench({ play, stop }) {
  const count = document.querySelector('#up-count');
  const next = document.querySelector('#spin-next');
  const auto = document.querySelector('#spin-play');
  const magnets = document.querySelectorAll('.spin-bank button');
  const display = document.querySelector('#spin-state');
  const probability = document.querySelector('#spin-probability');
  const cost = document.querySelector('#spin-cost');
  let position = 0;
  let reading = magnetReading(Number(count.value));
  for (const [site, button] of magnets.entries()) {
    button.disabled = false;
    button.onclick = () => {
      stop();
      const digits = Array.from(reading.states[position], Number);
      digits[site] = 1 - digits[site];
      const k = digits.reduce((a, b) => a + b, 0);
      count.value = String(k);
      reading = magnetReading(k);
      position = reading.states.indexOf(digits.join(''));
      render();
    };
  }
  function render() {
    const { states, information, remaining } = reading;
    const photo = states[position];
    magnets.forEach((element, i) => {
      const up = photo[i] === '1';
      element.setAttribute('aria-pressed', String(up));
    });
    next.disabled = auto.disabled = states.length === 1;
    display.textContent = `${photo} · ${position + 1} / ${states.length} · K = ${count.value}`;
    probability.textContent = `P(K = ${count.value}) = ${states.length}/16`;
    cost.textContent = `${bits(information)} + ${bits(remaining)} = ${bits(4)}`;
  }
  function advance() {
    position = (position + 1) % reading.states.length;
    render();
  }
  count.onchange = () => {
    stop();
    reading = magnetReading(Number(count.value));
    position = 0;
    render();
  };
  next.onclick = () => {
    stop();
    advance();
  };
  auto.onclick = () => play(auto, advance, 1650);
  render();
}

export function mountReceiver() {
  const slider = document.querySelector('#noise');
  const presets = document.querySelectorAll('button[data-flip]');
  function read() {
    const error = slider.valueAsNumber / 100;
    const { posterior, shared, residual } = portChannel(error);
    document.querySelector('#flip-rate').textContent = slider.value + '%';
    document.querySelector('#posterior').textContent = number.format(100 * posterior) + '%';
    document.querySelector('#received-bit').style.width = 100 * shared + '%';
    document.querySelector('#shared-bit').textContent = bits(shared);
    document.querySelector('#lost-bit').textContent = bits(residual);
    for (const button of presets)
      button.setAttribute('aria-pressed', String(button.dataset.flip === slider.value));
  }
  slider.oninput = read;
  for (const button of presets)
    button.onclick = () => {
      slider.value = button.dataset.flip;
      read();
    };
  read();
}

// Avanza da sinistra a destra senza dedurre la data dalle cifre ancora coperte.
export function mountArchive(stop) {
  const panel = document.querySelector('#datario');
  const sample = panel.querySelector('#archive-sample');
  const next = panel.querySelector('#archive-next');
  const previous = panel.querySelector('#archive-back');
  const reset = panel.querySelector('#archive-reset');
  const grid = panel.querySelector('.archive-month');
  const cells = readArchive(archiveDay, 0).candidates.map((day) => {
    const cell = document.createElement('span');
    cell.textContent = String(day);
    return cell;
  });
  grid.replaceChildren(...cells);
  let length = 0;
  function show(n) {
    length = n;
    const { digits, candidates, allowed, uncertainty } = readArchive(Number(sample.value), length);
    const count = candidates.length;
    previous.disabled = reset.disabled = length === 0;
    next.disabled = length === digits.length;
    cells.forEach((cell, i) => cell.classList.toggle('excluded', !candidates.includes(i + 1)));
    panel.querySelector('#archive-prefix').textContent = digits;
    const range =
      count === 1
        ? t('Giorno ', 'Day ') + candidates[0]
        : t(
            `Date possibili dal giorno ${candidates[0]} al giorno ${candidates.at(-1)}`,
            `Possible days range from ${candidates[0]} to ${candidates.at(-1)}`,
          );
    panel.querySelector('#archive-candidates').textContent =
      range +
      t('. Incertezza residua di ', '. The remaining uncertainty is ') +
      bits(uncertainty) +
      '.';
    const result = panel.querySelector('#archive-verdict');
    if (allowed === count)
      result.textContent = t(
        'La pioggia precede il giorno 13. Il custode poteva aprire la chiusa.',
        'It rained before day 13. The keeper was entitled to open the gate.',
      );
    else if (allowed === 0)
      result.textContent = t(
        'Prima del giorno 13 non era piovuto. Il custode doveva attendere.',
        'There had been no rain before day 13. The keeper had to wait.',
      );
    else
      result.textContent = t(
        `In ${allowed} casi su ${count} la pioggia precede il giorno 13.`,
        `In ${allowed} cases out of ${count} the rain falls before day 13.`,
      );
  }
  function move(n) {
    stop();
    show(n);
  }
  sample.onchange = reset.onclick = () => move(0);
  next.onclick = () => move(length + 1);
  previous.onclick = () => move(length - 1);
  show(0);
}
