import { localize } from '../i18n/locale.js';

export function setupTheme() {
  const root = document.documentElement;
  const button = document.getElementById('theme');
  const colour = document.querySelector('meta[name=theme-color]');
  function refresh() {
    const light = root.dataset.theme === 'chiaro';
    button.textContent = light
      ? localize('Tema scuro', 'Dark theme')
      : localize('Tema chiaro', 'Light theme');
    colour.content = light ? '#f4efe2' : '#0c0b09';
  }
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'chiaro' ? 'scuro' : 'chiaro';
    try {
      localStorage.setItem('lab-tema', root.dataset.theme);
    } catch {
      /* Il tema resta attivo sulla pagina corrente. */
    }
    refresh();
  });
  refresh();
}
