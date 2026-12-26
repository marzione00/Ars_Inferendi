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
