import { agree } from '../i18n/locale.js';
import { copy } from '../i18n/misura.js';
import { evaluate, test } from './decoder.js';
import { w } from './modello.js';
import { quantize } from './scala.js';
import { fmt } from './grafica.js';

export function cronometro(root, field, stop) {
  const area = document.createElement('div');
  area.className = 'measure';
  area.innerHTML =
    '<button type="button">' +
    copy.measureTheTimeOnTheDevice +
    '</button><p>' +
    copy.medianOf7TestsOnThe +
    '</p><output role="status"></output>';
  root.append(area);
  const button = area.querySelector('button'),
    out = area.querySelector('output');
  let request = 0;
  field.addEventListener('input', () => {
    request++;
    out.textContent = '';
    button.disabled = false;
  });
  button.onclick = async () => {
    stop();
    const current = ++request,
      b = [8, 4, 2][+field.value];
    const models = [w, { ...w, U: quantize(w.U, b).values }],
      samples = [[], []];
    button.disabled = true;
    out.textContent = copy.measuring;
    for (let i = 0; i < 8; i++) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      if (current !== request || !button.isConnected) return;
      for (const j of [i % 2, 1 - (i % 2)]) {
        const start = performance.now();
        const loss = evaluate(models[j], test);
        const duration = performance.now() - start;
        if (i > 0 && Number.isFinite(loss)) samples[j].push(duration);
      }
    }
    const [a, c] = samples.map((v) => fmt(v.sort((x, y) => x - y)[3], 2));
    out.textContent = copy.original + a + copy.msRestoredFrom + agree(b + ' bit') + ' ' + c + ' ms';
    button.disabled = false;
  };
}
