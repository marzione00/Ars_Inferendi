// Le barre e i valori stampati provengono dagli stessi fotogrammi del laboratorio.
// Ogni confronto ha una sola scala. La seconda misura, quando presente, è testuale.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { chapters } from '../assets/indice.js';
import { traces, settings } from '../assets/experiments.js';
import { escapeText } from '../assets/common/diagram.js';

const studies = {
  bayes: {
    cases: [50, 70, 80],
    label: (input) => ['A produce il ' + input + '%', 'A makes ' + input + '%'],
    axis: 'posterior',
    limit: 1,
    result: ({ posterior }, { n }) => 'P(A ∣ R) = ' + n(100 * posterior, 1) + '%',
  },
  mutua: {
    cases: [10, 50, 90, 100],
    label: (input) => [input + '% di inversioni', input + '% flips'],
    axis: 'mutualInformation',
    limit: 1,
    result: ({ mutualInformation }, { n, unit }) => n(mutualInformation) + unit(mutualInformation),
  },
  teste: {
    cases: [0, 1, 2],
    label: (input) =>
      [
        ['Entrambe', 'Both heads'],
        ['Solo prima', 'First only'],
        ['Solo seconda', 'Second only'],
      ][input],
    axis: 'testDelta',
    limit: 0.5,
    signed: true,
    result: ({ testDelta, verbBits }, { n, unit }) =>
      n(verbBits) + unit(verbBits) + ' · Δ ' + n(testDelta, 3, true) + ' bit/token',
  },
  addestramento: {
    cases: [1, 0],
    label: (input) =>
      input === 1 ? ['Una frase', 'One sentence'] : ['Quattro frasi', 'Four sentences'],
    axis: 'validation',
    limit: 2,
    result: ({ validation }, { n }) => n(validation) + ' bit/token',
  },
  quantizzazione: {
    cases: [0, 1, 2],
    label: (input) => [[8, 4, 2][input] + ' bit/peso', [8, 4, 2][input] + ' bits/weight'],
    axis: 'bytes',
    limit: 836,
    result: ({ bytes, testDelta }, { n, english }) =>
      bytes + (english ? ' bytes' : ' byte') + ' · Δ ' + n(testDelta, 5, true) + ' bit/token',
  },
  rag: {
    cases: [1, 0, 2],
    label: (input) =>
      [
        ['F2 · Martedì', 'F2 · Tuesday'],
        ['Senza fonte', 'No source'],
        ['F3 · Mercoledì', 'F3 · Wednesday'],
      ][input],
    axis: 'correctBits',
    limit: 3,
    result: ({ correctBits }, { n, unit }) => n(correctBits) + unit(correctBits),
  },
};

function bar(value, limit, signed) {
  assert.ok(Number.isFinite(value) && value <= limit && value >= (signed ? -limit : 0));
  const origin = signed ? 50 : 0;
  const length = ((100 - origin) * Math.abs(value)) / limit;
  const start = value < 0 ? origin - length : origin;
  const axis = signed ? '<path d="M50 0V6" stroke="var(--ink)" stroke-width=".4"/>' : '';
  return `<svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect x="${start.toFixed(3)}" width="${length.toFixed(3)}" height="6" fill="var(--${value < 0 ? 'gold' : 'cyan'})"/>${axis}</svg>`;
}

function rows(id, study, english) {
  const format = (value, digits = 3, signed = false) =>
    value
      .toLocaleString(english ? 'en-GB' : 'it-IT', {
        maximumFractionDigits: digits,
        signDisplay: signed ? 'exceptZero' : 'auto',
      })
      .replace('-', '−');
  const action = english ? 'Inspect' : 'Verifica';
  const [, low, high, step] = settings[id];
  return study.cases
    .map((input) => {
      assert.ok(
        Array.isArray(low)
          ? input in low
          : input >= low && input <= high && (input - low) % step === 0,
      );
      const measures = traces[id](input, 1).at(-1).measures;
      const label = escapeText(study.label(input)[Number(english)]);
      const result = escapeText(
        study.result(measures, {
          n: format,
          unit: (value) => (english && value !== 1 ? ' bits' : ' bit'),
          english,
        }),
      );
      return `          <div class="reading">
            <span>${label}</span><strong>${result}</strong>
            ${bar(measures[study.axis], study.limit, study.signed)}
            <button type="button" class="js" data-case="${input}" aria-label="${action} · ${label}">${action}</button>
          </div>`;
    })
    .join('\n');
}
for (const [id, study] of Object.entries(studies)) {
  const { path } = chapters.find((c) => c.labs.includes(id));
  for (const prefix of ['', 'en/']) {
    const url = new URL('../' + prefix + path + '/index.html', import.meta.url);
    const html = readFileSync(url, 'utf8');
    const start = '<!-- ' + id + ' -->',
      end = '<!-- /' + id + ' -->';
    assert.ok(html.includes('data-study="' + id + '"'), path);
    assert.equal(html.split(start).length, 2, path);
    assert.equal(html.split(end).length, 2, path);
    const replacement = start + '\n' + rows(id, study, prefix === 'en/') + '\n          ' + end;
    const updated =
      html.slice(0, html.indexOf(start)) + replacement + html.slice(html.indexOf(end) + end.length);
    if (process.argv.includes('--check'))
      assert.ok(html === updated, prefix + path + ' · npm run confronti');
    else if (updated !== html) writeFileSync(url, updated);
  }
}
console.log('Confronti · 6 diagrammi in entrambe le lingue verificati sui calcoli dei laboratori.');
