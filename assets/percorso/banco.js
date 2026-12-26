import { openingQuote, closingQuote } from '../i18n/locale.js';
import { copy } from '../i18n/banco.js';
import { vocab, tokens, train, test, valid, V, D, CAP, bits } from './decoder.js';
import { w, choices, at, inspect, rank, methods } from './modello.js';
import { fmt, pct, C, text } from './grafica.js';
import { top } from './gpt.js';

export function banco(root) {
  if (!root) return;
  const options = (a) => a.map((s, i) => '<option value="' + i + '">' + s + '</option>').join('');
  root.innerHTML = `
    <div class="strip">${copy.writeToTheTinyGpt} <span class="position">${copy.value18560WeightsRunsLocally}</span></div>
    <div class="cpu-controls">
      <p class="corpus-note">${copy.corpusLanguage}</p>
      <label for="prefisso">${copy.textToComplete}</label>
      <input id="prefisso" lang="it" maxlength="160" type="text" spellcheck="false" autocomplete="off" value="il cane del vicino">
      <div class="tools cases"><button>${copy.singular}</button><button>${copy.plural}</button><button>${copy.longSentence}</button><button>${copy.onlyTheDog}</button></div>
      <div class="cpu-settings">
        <label>${copy.nextTokenSelection}<select id="rule">${options(methods)}</select></label>
        <label>${copy.draw} <output id="roll"></output><input type="range" min="0" max="999" value="420" id="draw-token"></label>
      </div>
      <div id="ribbon"></div><p id="avviso"></p>
    </div>
    <div class="board"><svg role="img" aria-label="${copy.probabilitiesOfTheFiveLeadingCandidates}" viewBox="0 0 520 230"></svg></div>
    <div class="cpu-controls">
      <div class="tools"><button id="append" class="primary">${copy.appendToken}</button><button id="undo">${copy.back}</button><button id="reset-gpt">${copy.restart}</button></div>
      <div class="number" role="status" id="chosen"></div>
      <details class="inspect"><summary>${copy.followTheSignalThroughBothHeads}</summary>
        <div class="cpu-settings">
          <label>${copy.block}<select id="layer">${options([copy.first2, copy.second2])}</select></label>
          <label>${copy.head}<select id="head">${options([copy.first, copy.second])}</select></label>
        </div>
        <p>${copy.theQueryAtTheLastPosition}</p>
        <div id="attention-table" class="sheet"></div>
      </details>
      <details class="inspect"><summary>${copy.reconstructALogitFrom32Weights}</summary>
        <label>${copy.vocabularyColumn}<select id="col"></select></label>
        <p>${copy.addTheProductsOfTheNormalised}</p>
        <div class="sheet long" tabindex="0" id="weight-table"></div>
        <div class="number" id="formula-logit"></div>
      </details>
      <details class="inspect"><summary>${copy.all26Probabilities}</summary>
        <p>${copy.qIsTheOriginalPredictionThe}</p>
        <div id="probs-table" class="sheet long" tabindex="0"></div>
      </details>
      <details class="inspect"><summary>${copy.readTheFullCorpus}</summary><div id="docs"></div></details>
    </div>`;
  const $ = (s) => root.querySelector(s),
    field = $('#prefisso'),
    draw = $('#draw-token'),
    rule = $('#rule'),
    column = $('#col');
  column.innerHTML = '<option value="-1">' + copy.selectedToken + '</option>' + options(vocab);
  for (const [name, set] of [
    [copy.training, train],
    [copy.validation, valid],
    [copy.test, test],
  ]) {
    $('#docs').insertAdjacentHTML(
      'beforeend',
      '<h3>' +
        name +
        ' · ' +
        set.length +
        '</h3><ol>' +
        set.map((a) => '<li>' + a.replace(' .', '.') + '</li>').join('') +
        '</ol>',
    );
  }
  // Nomi e valori sono inseriti come testo, anche nella colonna del vocabolario.
  function table(head, rows) {
    const sheet = document.createElement('table');
    const headers = sheet.createTHead().insertRow();
    for (const label of head) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = label;
      headers.append(cell);
    }
    const body = sheet.createTBody();
    for (const values of rows) {
      const row = body.insertRow();
      values.forEach((value, i) => {
        const cell = document.createElement(i === 0 ? 'th' : 'td');
        if (!i) cell.scope = 'row';
        if (value instanceof HTMLSpanElement) cell.append(value);
        else cell.textContent = value;
        row.append(cell);
      });
    }
    return sheet;
  }
  let history = [],
    r;
  function showWeights() {
    const j = +column.value < 0 ? r.id : +column.value;
    let z = 0;
    const rows = Array.from(at(r.final), (h, i) => {
      const u = w.U[i * V + j],
        v = h * u;
      z += v;
      return [i, fmt(h, 4), fmt(u, 4), fmt(v, 4)];
    });
    $('#weight-table').replaceChildren(table(['i', 'hᵢ', 'Uᵢⱼ', copy.product], rows));
    $('#formula-logit').textContent =
      'z(' +
      vocab[j] +
      ') = ' +
      fmt(z, 6) +
      ' · exp(z) / ' +
      fmt(
        Array.from(r.z, (x) => Math.exp(x)).reduce((a, b) => a + b),
        4,
      ) +
      ' = ' +
      pct(r.p[j]);
  }
  function showAtt() {
    const block = r.blocks[+$('#layer').value],
      h = +$('#head').value;
    const weights = block.att[h].at(-1);
    $('#attention-table').replaceChildren(
      table(
        ['Token', copy.weight, 'V₁', copy.product],
        weights.map((p, i) => {
          const v = block.v[i * D + h * 16];
          const bar = document.createElement('span');
          bar.className = 'weight';
          bar.style.setProperty('--pct', String(100 * p) + '%');
          bar.textContent = pct(p);
          return [r.labels[i], bar, fmt(v), fmt(p * v, 4)];
        }),
      ),
    );
  }
  function render() {
    if (field.value.length > 160) field.value = field.value.slice(0, 160);
    const u = +draw.value / 1000;
    r = inspect(field.value, +rule.value, u);
    $('#roll').textContent = fmt(u);
    draw.disabled = +rule.value === 0;
    $('#ribbon').replaceChildren(
      ...r.labels.map((s, i) => {
        const b = document.createElement('span');
        b.textContent = s + ' · ' + r.ids[i];
        return b;
      }),
    );
    const notes = [];
    if (tokens(field.value).length > CAP) notes.push(copy.onlyTheLast16PositionsFit);
    if (r.ids.includes(1)) notes.push(copy.marksAnUnknownWordAllWords);
    const end = r.labels.at(-1) === '.';
    if (end) notes.push(copy.endOfSentenceGoBackOr);
    if (!end && r.id < 2) notes.push(copy.theDrawSelectedASpecialSymbol);
    const full =
      field.value.trimEnd().length + r.word.length + Number(r.word !== '.') > field.maxLength;
    if (full) notes.push(copy.limitOf160CharactersShortenThe);
    $('#avviso').textContent = notes.join(' ');
    $('.board svg').innerHTML = end
      ? text(260, 105, copy.sentenceComplete, C, 25) +
        text(260, 145, copy.thePointStopsTheGeneration)
      : top(r.p, 5, copy.predictionBeforeChoice, r.id);
    $('#chosen').textContent = end
      ? copy.lastTokenFullStop
      : openingQuote +
        r.word +
        closingQuote +
        ' · Q = ' +
        pct(r.p[r.id]) +
        ' · ' +
        fmt(bits(r.p[r.id])) +
        copy.bitsAfterTheRule +
        pct(r.dist[r.id]);
    $('#append').disabled = end || r.id < 2 || full;
    $('#undo').disabled = !history.length;
    $('#append').textContent = end ? copy.endOfSentence : copy.append + r.word + closingQuote;
    $('#probs-table').replaceChildren(
      table(
        ['Token', 'Logit', 'Q', copy.choice],
        rank(r.p).map(([v, i]) => [vocab[i], fmt(r.z[i]), pct(v), pct(r.dist[i])]),
      ),
    );
    showAtt();
    showWeights();
    for (const d of root.querySelectorAll('.inspect:not(:last-child)')) d.hidden = end;
  }
  function start(s) {
    field.value = s;
    history = [];
    render();
  }
  root
    .querySelectorAll('.cases button')
    .forEach(
      (b, j) => (b.onclick = () => start([choices[0], choices[1], choices[4], 'il cane'][j])),
    );
  field.oninput = () => {
    history = [];
    render();
  };
  field.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      $('#append').click();
    }
  };
  draw.oninput = rule.onchange = render;
  $('#layer').onchange = $('#head').onchange = showAtt;
  column.onchange = showWeights;
  $('#append').onclick = () => {
    history.push(field.value);
    field.value = (field.value.trimEnd() + (r.word === '.' ? '' : ' ') + r.word).trimStart();
    render();
  };
  $('#undo').onclick = () => {
    if (history.length) {
      field.value = history.pop();
      render();
    }
  };
  $('#reset-gpt').onclick = () => {
    rule.value = 0;
    draw.value = 420;
    column.value = -1;
    start(choices[0]);
  };
  render();
}
