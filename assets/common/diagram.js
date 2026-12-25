// I tracciati provengono dai generatori SVG locali. Le didascalie sono testo.
export function renderDiagram(svg, frame, titleId) {
  const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
  title.id = titleId;
  title.textContent = [frame.name, frame.body, frame.calc].filter(Boolean).join(' ');
  svg.innerHTML = frame.diagram;
  svg.prepend(title);
  // Le animazioni usano soltanto proprietà numeriche note, mai CSS da stringhe libere.
  for (const node of svg.querySelectorAll('[data-dx], [data-delta]')) {
    for (const name of ['dx', 'dy', 'delta']) {
      const value = Number(node.dataset[name]);
      if (Number.isFinite(value))
        node.style.setProperty('--' + name, String(value) + (name === 'delta' ? '' : 'px'));
    }
  }
}

export function escapeText(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
