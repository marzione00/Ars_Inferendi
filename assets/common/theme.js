// Il tema scelto dal lettore si applica prima del disegno della pagina. La prima visita è scura.
(() => {
  'use strict';
  let theme = null;
  try {
    theme = localStorage.getItem('lab-tema');
  } catch {
    /* Memoria non disponibile: resta il tema scuro. */
  }
  if (theme === 'chiaro') document.documentElement.dataset.theme = theme;
})();
