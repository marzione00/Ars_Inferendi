// La trattazione teorica di un capitolo: content/theory/<capitolo>/<lingua>.md. Ogni sezione porta l'id della
// sezione del capitolo che la accoglie con la direttiva {{trattazione:id}}. La sintassi è un Markdown ridotto:
//   # sezione            ### Titolo            - voce di elenco            <table>…</table>
//   $x$                  $$ … $$ {#nome}       formula, numerata se il testo la richiama con (@nome)
//   :::proposizione{#nome} Titolo … :::        enunciato numerato, richiamato con [@nome]
//   :::dimostrazione … :::
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chapters } from '../../assets/indice.js';
import { display, inline } from './formule.mjs';

const KINDS = {
  definizione: ['Definizione', 'Definition'],
  proposizione: ['Proposizione', 'Proposition'],
  teorema: ['Teorema', 'Theorem'],
  esempio: ['Esempio', 'Example'],
};
const PROOF = ['Dimostrazione', 'Proof'];
const cache = new Map();
export const theoryFile = (path, lang) => `content/theory/${path}/${lang}.md`;

/** Le sezioni della trattazione, con gli enunciati che contengono. Vuota se il capitolo non ne ha ancora una. */
export function treatise(path, lang) {
  const file = theoryFile(path, lang);
  if (!cache.has(file))
    cache.set(file, existsSync(file) ? compose(path, lang, readFileSync(file, 'utf8')) : null);
  return cache.get(file);
}
function compose(path, lang, source) {
  const index = lang === 'en' ? 1 : 0,
    chapter = chapters.findIndex((entry) => entry.path === path) + 1;
  // Prima lettura: numeri delle formule e degli enunciati.
  const marks = new Map();
  let equations = 0,
    statements = 0;
  for (const { 1: kind, 2: statement, 3: equation } of source.matchAll(
    /^:::([a-z]+)\{#([a-z0-9-]+)\}|\$\$ \{#([a-z0-9-]+)\}$/gm,
  )) {
    const id = statement ?? equation;
    if (equation && !source.includes(`(@${equation})`)) continue;
    assert.ok(!marks.has(id), `${path} · nome ripetuto ${id}`);
    marks.set(id, {
      label: equation
        ? `(${chapter}.${++equations})`
        : `${KINDS[kind][index]} ${chapter}.${++statements}`,
      anchor: equation ? 'eq-' + id : id,
    });
  }
  const mark = (id) => marks.get(id) ?? assert.fail(`${path} · ${lang} · richiamo ignoto ${id}`);
  const recall = (id) => {
    const { anchor, label } = mark(id);
    return `<a href="#${anchor}">${label}</a>`;
  };
  const prose = (text) =>
    text
      .split(/(\$[^$]+\$)/)
      .map((part) =>
        part.startsWith('$')
          ? inline(part.slice(1, -1))
          : part
              .replace(/\(@([a-z0-9-]+)\)|\[@([a-z0-9-]+)\]/g, (_, a, b) => recall(a ?? b))
              .replace(/\[([^\]]+)\]\(([^()\s]+)\)/g, '<a href="$2">$1</a>')
              .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
              .replace(/\*([^*]+)\*/g, '<i>$1</i>')
              .replace(/\n/g, ' '),
      )
      .join('')
      // La punteggiatura non va a capo da sola dopo una formula.
      .replace(/(<math>(?:(?!<math>).)*?<\/math>)([.,;:)?]+)/g, '<span class="joined">$1$2</span>');
  const found = [];
  function blocks(text) {
    return text
      .trim()
      .split(/\n\n+/)
      .map((block) => {
        const equation = block.match(/^\$\$([^]+?)\$\$(?: \{#([a-z0-9-]+)\})?$/);
        if (equation) {
          const [, tex, id] = equation;
          return marks.has(id)
            ? `<div class="equation" id="eq-${id}"><div class="scroll">${display(tex.trim())}</div><span class="number">${mark(id).label}</span></div>`
            : `<div class="equation"><div class="scroll">${display(tex.trim())}</div></div>`;
        }
        assert.ok(!block.includes('$$'), `${path} · ${lang} · formula fuori posto · ${block}`);
        const title = block.match(/^### (.+)$/);
        if (title) return `<h3>${prose(title[1])}</h3>`;
        if (block.startsWith('- '))
          return `<ul>${block
            .slice(2)
            .split(/\n- /)
            .map((item) => `<li>${prose(item)}</li>`)
            .join('')}</ul>`;
        if (/^\{\{figura:[a-z-]+\}\}$/.test(block)) return block;
        // Una parola breve non resta sola sull'ultima riga, come la copula prima di una formula.
        return block.startsWith('<')
          ? prose(block)
          : `<p>${prose(block).replace(/ (\p{L}{1,2})$/u, '&nbsp;$1')}</p>`;
      })
      .join('\n        ');
  }
  // Gli enunciati e le dimostrazioni racchiudono altri blocchi e si compongono per primi.
  function compile(text, section) {
    const pieces = text.split(/^(:::[a-z]+[^\n]*\n[^]*?^:::)$/m);
    return pieces
      .filter((piece) => piece.trim())
      .map((piece) => {
        const box = piece.match(/^:::([a-z]+)(?:\{#([a-z0-9-]+)\})?(?: ([^\n]+))?\n([^]*?)^:::$/m);
        if (!box) return blocks(piece);
        const [, kind, id, title, body] = box;
        if (kind === 'dimostrazione')
          return `<div class="proof">${blocks(body).replace('<p>', `<p><i>${title ? prose(title) : PROOF[index]}.</i> `)}</div>`;
        assert.ok(id && title && Object.hasOwn(KINDS, kind), `${path} · ${lang} · ${piece}`);
        const { label } = mark(id);
        found.push({ id, title: `${label}. ${title}`, section, depth: 2 });
        return `<div class="statement ${kind === 'esempio' ? 'example' : ''}" id="${id}"><h4>${label} <span>${prose(title)}</span></h4>${blocks(body)}</div>`;
      })
      .join('\n        ');
  }
  const sections = new Map();
  const [before, ...rest] = source.split(/^# ([a-z0-9-]+)\n/m);
  assert.equal(before.trim(), '', path);
  for (let i = 0; i < rest.length; i += 2) {
    assert.ok(!sections.has(rest[i]), `${path} · sezione ripetuta ${rest[i]}`);
    sections.set(rest[i], `<div class="treatise">${compile(rest[i + 1], rest[i])}</div>`);
  }
  return { sections, statements: found };
}
