import { copy } from './i18n/diagrammi.js';
// Su schermi piccoli, conserva il disegno completo o esploralo in scala 1:1.
export function zoom(scope) {
  for (const board of scope.querySelectorAll('.board')) {
    if (board.nextElementSibling?.classList.contains('lens')) continue;
    const lens = document.createElement('button');
    lens.className = 'lens';
    lens.type = 'button';
    lens.textContent = copy.enlargeDiagram;
    lens.setAttribute('aria-pressed', 'false');
    lens.onclick = () => {
      const on = board.classList.toggle('zoom');
      lens.setAttribute('aria-pressed', String(on));
      lens.textContent = on ? copy.reduceDiagram : copy.enlargeDiagram;
      board.tabIndex = on ? 0 : -1;
      board.scrollLeft = 0;
    };
    board.after(lens);
  }
}
