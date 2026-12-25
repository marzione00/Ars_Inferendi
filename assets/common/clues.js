import { entropy } from '../experiments.js';
import { localize } from '../i18n/locale.js';

// x = 1 e y = 0 sono indizi su una scheda estratta uniformemente.
export function remainingCards(cards, { x, y }) {
  const possible = cards.map(([a, b]) => (!x || a === 1) && (!y || b === 0));
  const kept = cards.filter((_, index) => possible[index]);
  const count = kept.length;
  const on = kept.filter(([a, b]) => a !== b).length / count;
  return { possible, count, on, bits: entropy(on) };
}

export function mountClues(figure) {
  if (!figure) return;
  const controls = Array.from(figure.querySelectorAll('[data-clue]'));
  const clear = figure.querySelector('[data-clear]');
  const rows = Array.from(figure.querySelectorAll('tbody tr'));
  const cards = rows.map(({ cells }) => [
    Number(cells[0].textContent),
    Number(cells[1].textContent),
  ]);
  const clues = { x: false, y: false };
  function render() {
    const { possible, count, on, bits } = remainingCards(cards, clues);
    for (const button of controls)
      button.setAttribute('aria-pressed', String(clues[button.dataset.clue]));
    rows.forEach((row, i) => row.toggleAttribute('data-excluded', !possible[i]));
    const fraction = on === 0.5 ? '½' : String(on);
    const unit = count === 1 ? localize('scheda', 'card') : localize('schede', 'cards');
    const event = localize('accesa', 'on');
    const bit = localize('bit', bits === 1 ? 'bit' : 'bits');
    figure.querySelector('output').textContent =
      `${count} ${unit} · P(${event}) = ${fraction} · ${bits} ${bit}`;
  }
  for (const button of controls) {
    const key = button.dataset.clue;
    button.addEventListener('click', () => {
      clues[key] = !clues[key];
      render();
    });
  }
  clear.addEventListener('click', () => {
    clues.x = false;
    clues.y = false;
    render();
  });
  render();
}
