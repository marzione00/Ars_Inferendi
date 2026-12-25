// Le due edizioni condividono identificatori di capitoli, sezioni e laboratori.
(() => {
  const links = document.querySelectorAll('.locale a[hreflang]');
  function sync() {
    // Conserva l'ancora esplicita, anche se il browser sta ancora scorrendo.
    const fragment = location.hash;
    for (const link of links) link.hash = /^#[a-z0-9-]{1,64}$/.test(fragment) ? fragment : '';
  }
  sync();
  window.addEventListener('hashchange', sync);
  // Se si è entrati dalla copertina, segui la sezione raggiunta leggendo.
  for (const link of links)
    link.addEventListener('click', () => {
      if (location.hash || scrollY < 120) {
        sync();
        return;
      }
      const current = document.querySelector('.index a[aria-current="location"]');
      if (current && /^#[a-z0-9-]{1,64}$/.test(current.hash)) link.hash = current.hash;
    });
})();
