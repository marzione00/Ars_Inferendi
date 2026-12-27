// Ogni processo carica i moduli una sola volta nella lingua specificata.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const language = process.argv[2];
assert.ok(['it', 'en'].includes(language));
globalThis.document = { documentElement: { lang: language } };
const { chapters } = await import('../assets/indice.js');
const { lessons, units } = await import('../assets/lessons.js');
const { settings, traces } = await import('../assets/experiments.js');
const { stages } = await import('../assets/fasi.js');
const { pages } = await import('../assets/pages.js');
const { choices } = await import('../assets/percorso/modello.js');
const { corpus } = await import('../assets/percorso/testo.js');
const { retrieve } = await import('../assets/percorso/assistente.js');

assert.equal(
  retrieve(language === 'en' ? 'When does it open on Tuesday?' : 'Quando apre martedì?'),
  1,
);
const { volumes } = await import('../assets/atlante/indice.js');
const result = { volumes, chapters, choices, corpus, pages: Object.keys(pages), labs: {} };
for (const id of units.flatMap(([, labs]) => labs)) {
  const { name, question, intro, try: task, quiz } = lessons[id];
  const [prompt, answers, correct, reason] = quiz;
  for (const text of [name, question, intro, task, prompt, reason, ...answers]) {
    assert.ok(typeof text === 'string' && text.trim(), id);
    assert.doesNotMatch(text, /undefined|NaN|<script\b/, id);
    // I decimali inglesi usano il punto anche nelle risposte. Le coppie hanno uno spazio.
    if (language === 'en') assert.doesNotMatch(text, /(?<![\d,(])\d,\d{1,2}(?![\d,])/, id);
  }
  assert.ok(answers[correct], id);
  result.labs[id] = {
    name,
    question,
    check: {
      ...summarize(id, settings[id], (value) => traces[id](value, 1)),
      correct,
      answers: answers.length,
    },
  };
}

function summarize(id, control, simulate, extended = false) {
  const [, low, high, step, initial] = control;
  const values = Array.isArray(low)
    ? low.map((_, i) => i)
    : Array.from({ length: Math.round((high - low) / step) + 1 }, (_, i) =>
        Number((low + i * step).toFixed(4)),
      );
  const geometry = createHash('sha256');
  let frames = 0;
  for (const value of values) {
    const trace = simulate(value);
    const steps = extended
      ? trace.map(({ icon, name }, pos) => ({ icon, name, pos }))
      : stages(id, trace.length);
    assert.ok(steps.length >= 2 && steps.every((stage) => stage.name), id);
    geometry.update(JSON.stringify(steps.map(({ pos, icon }) => [pos, icon])));
    for (const frame of trace) {
      frames++;
      for (const field of ['name', 'body', 'diagram', 'calc']) {
        assert.ok(frame[field]?.length, id + ' ' + field);
        assert.doesNotMatch(frame[field], /NaN|undefined|Infinity|<script\b|style\s*=/, id);
        // I numeri negativi portano il segno meno tipografico e lo zero non ha segno.
        assert.doesNotMatch(
          frame[field].replace(/<[^>]+>/g, '|'),
          /(?:^|[\s(=[|,·])-\d|−0(?![\d.,])/,
          id,
        );
        // Le frasi composte dal programma seguono l'inglese anche nelle virgolette e nel plurale.
        if (language === 'en')
          assert.doesNotMatch(
            frame[field],
            /[«»]|(?<![\d.,])(?!1 )\d[\d.,]* (?:bit|token)\b(?!\/)|(?<![\d.,^=/] ?)\b1 (?:bits|tokens|cases|steps|positions|groups)\b/,
            id,
          );
      }
      // Le dimensioni tipografiche dipendono dalla lingua. Le geometrie dei dati no.
      geometry.update(frame.diagram.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, ''));
      geometry.update(JSON.stringify([frame.code, frame.sequence, frame.measures]));
    }
  }
  return { values, initial, frames, geometry: geometry.digest('hex') };
}

const { network } = await import('../assets/atlante/rete.js');
const { models } = await import('../assets/atlante/modelli.js');
const { maths } = await import('../assets/atlante/matematica.js');
const { experiments } = await import('../assets/misure/indice.js');
result.extra = {};
for (const [id, { control, run }] of Object.entries({
  neuroni: network,
  ...models,
  ...maths,
  ...experiments,
})) {
  result.extra[id] = summarize(id, control, run, true);
}
process.stdout.write(JSON.stringify(result));
