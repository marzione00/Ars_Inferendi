import { setupTheme } from './common/appearance.js';
import { copy } from './i18n/lettura.js';
const $ = (s, node = document) => node.querySelector(s);
const all = (s, node = document) => Array.from(node.querySelectorAll(s));
const set = (s, v) => {
  $(s).textContent = v;
};

export function reader(stop, terms = [], hints = []) {
  const root = document.documentElement;
  const mobile = matchMedia('(max-width: 860px)');

  setupTheme();
  const nav = all('.index a');
  const sections = all('article section');
  const translations = all('.locale a[hreflang]:not([aria-current])');
  let translatedSection;
  function follow() {
    const current =
      sections.filter((s) => !s.hidden && s.getBoundingClientRect().top <= 100).at(-1) ||
      sections[0];
    const end = scrollY + innerHeight >= root.scrollHeight - 3;
    const anchor = end ? sections.at(-1) : current;
    // Gli identificatori delle sezioni sono condivisi fra le due edizioni.
    if (anchor !== translatedSection) {
      for (const link of translations) link.hash = anchor === sections[0] ? '' : anchor.id;
      translatedSection = anchor;
    }
    for (const a of nav) {
      if (a.hash === '#' + (anchor.dataset.index ?? anchor.id))
        a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
    $('#avance').style.transform =
      'scaleX(' + Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)) + ')';
  }
  function index() {
    $('.index').open = !mobile.matches;
  }
  index();
  mobile.addEventListener('change', index);
  for (const a of nav)
    a.addEventListener('click', () => {
      if (mobile.matches) $('.index').open = false;
    });
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow);
  const depth = $('#depth');
  if (depth) {
    function adjust() {
      const current = sections
        .filter((s) => !s.hidden && s.getBoundingClientRect().top <= 100)
        .at(-1);
      const old = current?.getBoundingClientRect().top;
      for (const box of all('[data-depth]')) box.open = +box.dataset.depth <= +depth.value;
      set(
        '#depth-note',
        [
          '',
          copy.storyAndExamplesOpenTheFormulas,
          copy.theStoryIncludesTheCalculationsAnd,
          copy.allCalculationsAndProofsAreExpanded,
        ][+depth.value],
      );
      if (current) window.scrollBy(0, current.getBoundingClientRect().top - old);
      follow();
    }
    depth.onchange = adjust;
    adjust();
  }
  // Un rinvio a un riquadro di calcolo lo apre, qualunque sia il livello di lettura.
  function reveal() {
    const box = document.getElementById(location.hash.slice(1));
    if (!box?.matches('[data-depth]')) return;
    box.open = true;
    box.scrollIntoView();
  }
  window.addEventListener('hashchange', reveal);
  for (const link of all('.proofs a'))
    link.addEventListener('click', () => {
      if (link.hash === location.hash) reveal();
    });
  reveal();
  $('#print').onclick = () => window.print();
  let closed = [];
  window.addEventListener('beforeprint', () => {
    stop();
    closed = all('article details:not([open])');
    for (const el of closed) el.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const el of closed) el.open = false;
    closed = [];
  });
  for (const b of all('[data-term]')) {
    function explain() {
      const area = b.closest('.formula-box');
      for (const t of all('button', area)) t.setAttribute('aria-pressed', String(t === b));
      $('.gloss', area).textContent = terms[b.dataset.term] ?? b.dataset.term;
    }
    b.onclick = explain;
    b.onfocus = explain;
    b.onmouseenter = explain;
  }
  const quizzes = all('.quiz');
  const solved = new Set();
  for (const [index, quiz] of quizzes.entries()) {
    for (const answer of all('button', quiz)) {
      answer.onclick = () => {
        const right = answer.hasAttribute('data-ok');
        for (const b of all('button', quiz)) delete b.dataset.result;
        answer.dataset.result = right ? 'right' : 'wrong';
        if (right) solved.add(quiz);
        $('.feedback', quiz).textContent = right
          ? copy.correctHereIsWhy
          : copy.tryAgain + (hints[index] ?? quiz.dataset.hint);
        $('details', quiz).open = right;
        set('#score', solved.size + copy.of + quizzes.length + copy.solved);
      };
    }
  }
  $('#retry').onclick = () => {
    solved.clear();
    for (const quiz of quizzes) {
      for (const b of all('button', quiz)) delete b.dataset.result;
      $('.feedback', quiz).textContent = '';
      $('details', quiz).open = false;
    }
    set('#score', copy.value0Of + quizzes.length + copy.solved);
    $('#verifica').scrollIntoView();
    $('.quiz button').focus({ preventScroll: true });
  };
  root.classList.add('ready');
  follow();
}
