// Dalla notazione di LaTeX, per la parte usata nella trattazione, a MathML. Il lavoro si fa durante la
// compilazione: la pagina contiene già la formula e si legge anche senza JavaScript. Un comando sconosciuto
// o una parentesi lasciata aperta interrompono la compilazione.
import assert from 'node:assert/strict';
import { escape } from '../../assets/solidi.js';

const LETTERS = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  varepsilon: 'ε',
  epsilon: 'ϵ',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  tau: 'τ',
  varphi: 'φ',
  phi: 'ϕ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω',
  Gamma: 'Γ',
  Delta: 'Δ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Pi: 'Π',
  Sigma: 'Σ',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',
  ell: 'ℓ',
  infty: '∞',
  emptyset: '∅',
  partial: '∂',
  ldots: '…',
};
const SIGNS = {
  cdot: '·',
  times: '×',
  odot: '⊙',
  oplus: '⊕',
  circ: '∘',
  pm: '±',
  le: '≤',
  ge: '≥',
  ne: '≠',
  ll: '≪',
  gg: '≫',
  approx: '≈',
  equiv: '≡',
  sim: '∼',
  propto: '∝',
  succ: '≻',
  to: '→',
  mapsto: '↦',
  leftarrow: '←',
  Rightarrow: '⇒',
  iff: '⇔',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  subseteq: '⊆',
  setminus: '∖',
  cup: '∪',
  cap: '∩',
  forall: '∀',
  exists: '∃',
  nabla: '∇',
  prime: '′',
  top: '⊤',
  cdots: '⋯',
  vdots: '⋮',
  lceil: '⌈',
  rceil: '⌉',
  lfloor: '⌊',
  rfloor: '⌋',
  '{': '{',
  '}': '}',
  '|': '‖',
};
/** Dopo uno di questi segni il meno e il più appartengono al numero che segue. */
const RELATIONS = new Set('cdot times le ge ne approx equiv to in'.split(' '));
const LARGE = { sum: '∑', prod: '∏', int: '∫' };
const FENCES = '()[]{}⌈⌉⌊⌋|‖';
const NAMES = new Set(
  'log ln exp sin cos tanh arcsin max min arg lim sup inf det tr rk sgn osc softmax Var Cov KL LN GELU ReLU'.split(
    ' ',
  ),
);
const ACCENTS = { bar: '¯', hat: '^', tilde: '~', dot: '˙' };
const DOUBLE = { E: '𝔼', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };
const SCRIPT = { D: '𝒟', H: 'ℋ', L: 'ℒ', N: '𝒩', X: '𝒳' };
/** Il grassetto dell'alfabeto matematico: maiuscole, minuscole e lettere greche. */
function bold(letter) {
  const code = letter.codePointAt(0);
  if (code >= 48 && code < 58) return String.fromCodePoint(0x1d7ce + code - 48);
  const [first, start] = code > 900 ? [0x3b1, 0x1d6c2] : code > 96 ? [97, 0x1d41a] : [65, 0x1d400];
  return String.fromCodePoint(start + code - first);
}
const THIN = '<mspace width="0.17em"></mspace>';
const fence = (sign) => `<mo stretchy="false" lspace="0" rspace="0">${sign}</mo>`;

function parse(tex) {
  let i = 0;
  const fail = (why) => assert.fail(`formula · ${why} · ${tex}`);
  const space = () => {
    while (/\s/.test(tex[i] ?? '')) i++;
  };
  const command = () => /^\\([A-Za-z]+|[^A-Za-z])/.exec(tex.slice(i))?.[1];
  /** Il testo fra graffe, senza interpretarlo. */
  function raw() {
    space();
    if (tex[i] !== '{') fail('graffa mancante');
    const start = ++i;
    for (let level = 1; level; i++) {
      if (i >= tex.length) fail('graffa aperta');
      if (tex[i] === '{') level++;
      if (tex[i] === '}') level--;
    }
    return tex.slice(start, i - 1);
  }
  function group() {
    space();
    if (tex[i] !== '{') return atom();
    return '<mrow>' + parse(raw()) + '</mrow>';
  }
  const letters = (convert) =>
    group().replace(/<mi>(.)<\/mi>|<mn>(\d)<\/mn>/gu, (_, letter, digit) => {
      const sign = convert(letter ?? digit);
      return sign ? `<mi mathvariant="normal">${sign}</mi>` : fail('lettera senza variante');
    });
  function table(rows, cell) {
    return rows
      .split('\\\\')
      .map((row) => `<mtr>${row.split('&').map(cell).join('')}</mtr>`)
      .join('');
  }
  function atom() {
    space();
    const c = tex[i];
    if (c === undefined) fail('termine mancante');
    if (c === '{') return group();
    if (c === '\\') {
      const name = command();
      if (!name) fail('comando mancante');
      i += name.length + 1;
      if (Object.hasOwn(LETTERS, name)) return `<mi>${LETTERS[name]}</mi>`;
      // Un punto che occupa il posto dell'argomento è una lettera, senza gli spazi di un prodotto.
      if (name === 'cdot' && /(?:[(,]|\\\|)\s*\\cdot$/.test(tex.slice(0, i))) return '<mi>·</mi>';
      if (name === 'pm' && /(?:^|[=(,]|\\approx)\s*$/.test(tex.slice(0, i - 3)))
        return '<mo form="prefix" lspace="0" rspace="0">±</mo>';
      if (Object.hasOwn(SIGNS, name))
        return FENCES.includes(SIGNS[name]) ? fence(SIGNS[name]) : `<mo>${SIGNS[name]}</mo>`;
      if (Object.hasOwn(LARGE, name)) return `<mo largeop="true">${LARGE[name]}</mo>`;
      if (Object.hasOwn(ACCENTS, name))
        return `<mover accent="true">${group()}<mo stretchy="false">${ACCENTS[name]}</mo></mover>`;
      if (NAMES.has(name)) return `<mi>${name}</mi>` + (applied() ? argument() : '');
      if (name === ',') return THIN;
      if (name === ';') return '<mspace width="0.3em"></mspace>';
      if (name === 'quad') return '<mspace width="1.2em"></mspace>';
      if (name === 'text') {
        const label = raw().replace(/^\s+|\s+$/g, ' ');
        return `<mtext>${escape(label)}</mtext>`;
      }
      if (name === 'frac') return `<mfrac>${group()}${group()}</mfrac>`;
      if (name === 'binom')
        return `<mrow><mo>(</mo><mfrac linethickness="0">${group()}${group()}</mfrac><mo>)</mo></mrow>`;
      if (name === 'sqrt') return `<msqrt>${group()}</msqrt>`;
      if (name === 'mathbf') return letters(bold);
      if (name === 'mathbb') return letters((x) => DOUBLE[x]);
      if (name === 'mathcal') return letters((x) => SCRIPT[x]);
      if (name === 'pmatrix')
        return `<mrow><mo>(</mo><mtable>${table(raw(), (cell) => `<mtd>${parse(cell)}</mtd>`)}</mtable><mo>)</mo></mrow>`;
      if (name === 'cases')
        return `<mrow><mo>{</mo><mtable class="cases">${table(raw(), (cell) => `<mtd>${parse(cell)}</mtd>`)}</mtable></mrow>`;
      if (name === 'left') {
        const open = delimiter();
        const inside = sequence('right');
        i += '\\right'.length;
        return `<mrow>${open}${inside}${delimiter()}</mrow>`;
      }
      fail('comando sconosciuto \\' + name);
    }
    i++;
    if (/\d/.test(c)) {
      // La virgola dei decimali italiani si scrive {,} e appartiene al numero.
      const [rest] = /^\d*(?:(?:\.|\{,\})\d+)?/.exec(tex.slice(i));
      i += rest.length;
      return `<mn>${c}${rest.replace('{,}', ',')}</mn>`;
    }
    if (/[A-Za-z]/.test(c)) return `<mi>${c}</mi>`;
    if (FENCES.includes(c)) return fence(c);
    if (c === '-' || c === '+') {
      const before = tex
        .slice(0, i - 1)
        .replace(/(?:\\[,;]|\\quad|\s|&)+$/, '')
        .at(-1);
      const sign = c === '-' ? '−' : '+';
      const last = /\\([a-z]+)$/.exec(tex.slice(0, i - 1).trimEnd())?.[1];
      return !before || '([{=,<>+-^_'.includes(before) || RELATIONS.has(last)
        ? `<mo form="prefix" lspace="0" rspace="0">${sign}</mo>`
        : `<mo>${sign}</mo>`;
    }
    if (c === '/') return '<mo lspace="0.05em" rspace="0.05em">/</mo>';
    if (c === "'") return '<mo>′</mo>';
    if ('=<>,;:!.*'.includes(c)) return `<mo>${escape(c)}</mo>`;
    if (c === '∣') return '<mo lspace="0.25em" rspace="0.25em">|</mo>';
    fail('segno sconosciuto ' + c);
  }
  /** Il nome di una funzione è seguito dal suo argomento, salvo che porti prima un indice. */
  const applied = () => !/^\s*[_^]/.test(tex.slice(i));
  /** Uno spazio sottile separa il nome dall'argomento quando mancano le parentesi. */
  const argument = () =>
    '<mo>⁡</mo>' + (/^\s*(?:$|[()[\]{},]|\\left)/.test(tex.slice(i)) ? '' : THIN);
  function delimiter() {
    space();
    if (tex[i] === '.') {
      i++;
      return '';
    }
    return atom().replace(' stretchy="false" lspace="0" rspace="0"', '');
  }
  function sequence(stop) {
    let out = '';
    for (;;) {
      space();
      if (i >= tex.length) {
        if (stop) fail('\\right mancante');
        return out;
      }
      if (stop && command() === stop) return out;
      // Un fattore scritto prima del nome di una funzione ne resta separato da uno spazio sottile.
      if (NAMES.has(command()) && /[\w)\]}]\s*$/.test(tex.slice(0, i))) out += THIN;
      const base = atom();
      const index = { _: '', '^': '' };
      for (space(); tex[i] === '_' || tex[i] === '^'; space()) {
        const kind = tex[i++];
        if (index[kind]) fail('doppio indice');
        index[kind] = group();
      }
      const [low, high] = [index._, index['^']];
      const stacked = /^<mo largeop="true">[∑∏]|^<mi>(?:lim|max|min|sup|inf)</.test(base);
      const [both, one, two] = stacked
        ? ['munderover', 'munder', 'mover']
        : ['msubsup', 'msub', 'msup'];
      out +=
        low && high
          ? `<${both}>${base}${low}${high}</${both}>`
          : low
            ? `<${one}>${base}${low}</${one}>`
            : high
              ? `<${two}>${base}${high}</${two}>`
              : base;
      if ((low || high) && /^<mi>[A-Za-z]{2,}</.test(base)) out += argument();
    }
  }
  return sequence();
}
/** Una formula lunga si divide prima dei segni di relazione, e nei tratti lunghi prima di un più. */
function pieces(tex, enough) {
  const cuts = [0];
  let level = 0;
  for (let i = 0; tex.length > enough && i < tex.length; i++) {
    if ('({['.includes(tex[i])) level++;
    if (')}]'.includes(tex[i])) level--;
    if (!level && i > 6 && /^(?:=|<|>|\\(?:le|ge|ne|approx|to)(?![a-z]))/.test(tex.slice(i)))
      cuts.push(i);
    if (!level && tex[i] === '+' && i > cuts.at(-1) + 24) cuts.push(i);
  }
  return cuts.map((from, k) => {
    const piece = tex.slice(from, cuts[k + 1]);
    return piece[0] === '+' ? '<mo form="infix">+</mo>' + parse(piece.slice(1)) : parse(piece);
  });
}
/** Una formula nel testo. */
export const inline = (tex) =>
  pieces(tex, 26)
    .map((piece) => `<math>${piece}</math>`)
    .join('<wbr>');
/** Una formula a sé. Più righe si allineano al segno &. */
export function display(tex) {
  const rows = [],
    parts = [];
  let level = 0,
    from = 0,
    start = 0;
  for (let i = 0; i < tex.length; i++) {
    if (tex[i] === '{') level++;
    if (tex[i] === '}') level--;
    if (!level && tex.startsWith('\\\\', i)) {
      rows.push(tex.slice(from, i));
      from = i += 2;
    }
    if (!level && tex.startsWith('\\quad', i)) {
      parts.push(tex.slice(start, i));
      start = i + 5;
    }
  }
  parts.push(tex.slice(start));
  rows.push(tex.slice(from));
  // Formule affiancate o lunghe: le parti vanno a capo da sé quando lo schermo è stretto.
  if (rows.length === 1) {
    const broken = parts.map((part) => pieces(part, 44));
    return broken.flat().length === 1
      ? `<math display="block">${parse(tex)}</math>`
      : broken
          .map(
            (list) =>
              `<span class="part">${list.map((piece) => `<math displaystyle="true">${piece}</math>`).join('<wbr>')}</span>`,
          )
          .join(' ');
  }
  const row = (text) => {
    const cut = text.indexOf('&');
    assert.ok(cut >= 0, 'riga senza allineamento · ' + text);
    return `<mtr><mtd class="left">${text.slice(0, cut).trim() ? parse(text.slice(0, cut)) : ''}</mtd><mtd class="right">${parse(text.slice(cut + 1))}</mtd></mtr>`;
  };
  return `<math display="block"><mtable class="rows" displaystyle="true">${rows.map(row).join('')}</mtable></math>`;
}
