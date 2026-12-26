import { locale, localize as t } from '../i18n/locale.js';
import { mountDial } from './quadrante.js';
import { relayChannel, inquiry, days, opening, evidenceSteps, threshold } from './calcoli.js';

const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 })
  .format;
function measure(value, digits = 3) {
  const number = value.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return number + t('\u00a0bit', '\u00a0bits');
}

function receiver(panel) {
  const climate = panel.querySelector('#climate');
  const buttons = panel.querySelectorAll('[data-response]');
  const [before, after] = panel.querySelectorAll('.relay-bars div');
  let response = 'on';
  function bar(row, value) {
    row.style.setProperty('--probability', value * 100 + '%');
    row.querySelector('b').textContent = percent(value);
  }
  function draw() {
    const prior = Number(climate.value) / 100;
    const channel = relayChannel(prior);
    const reading = channel[response];
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(response === button.dataset.response));
    bar(before, prior);
    bar(after, reading.posterior);
    const surprise = measure(reading.surprise);
    const weight = (reading.weight > 0 ? '+' : '') + measure(reading.weight);
    panel.querySelector('.relay-summary').textContent = t(
      `Sorpresa della lettura ${surprise}. Peso a favore della pioggia ${weight}.`,
      `Surprise of the reading ${surprise}. Weight in favour of rain ${weight}.`,
    );
    panel.querySelector('.relay-mean').textContent =
      t('Informazione mutua per prova ', 'Mutual information per trial ') +
      measure(channel.mutual, 4) +
      '.';
  }
  for (const button of buttons)
    button.addEventListener('click', () => {
      response = button.dataset.response;
      draw();
    });
  climate.addEventListener('change', draw);
  draw();
}

function recordNotes(day) {
  const silences =
    day === 1
      ? t(
          'Il nastro comincia con lo scatto. Nessun silenzio da aggiungere.',
          'The tape starts with the signal. There are no earlier silences.',
        )
      : day === 2
        ? t(
            'Il primo giorno il relè tacque. La pioggia è meno probabile in quella data.',
            'The relay was silent on day one. Rain is less likely on that date.',
          )
        : t(
            `Nei ${day - 1} giorni precedenti il relè tacque. Quelle date perdono peso.`,
            `The relay was silent for the preceding ${day - 1} days. Those dates lose weight.`,
          );
  return {
    count: [
      t('Sommario di Mneme', 'Summary from Mneme'),
      t(
        'Una giornata di pioggia. Le trenta date hanno lo stesso peso.',
        'One rainy day. The thirty dates have equal weights.',
      ),
    ],
    pulse: [
      t('Estratto del verbale', 'Extract from the minutes'),
      t(
        `Il relè scattò il giorno ${day}. Per ora ignoriamo il resto del nastro.`,
        `The relay gave a signal on day ${day}. For now we set the rest of the tape aside.`,
      ),
    ],
    first: [t('Nastro di Helion-9', 'Tape from Helion-9'), silences],
    copy: [
      t('Copia di archivio', 'Archive copy'),
      t(
        'Il copista ha trascritto il medesimo nastro. Le probabilità rimangono invariate.',
        'The clerk transcribed the very same tape. The probabilities remain unchanged.',
      ),
    ],
    image: [
      t('Fotogramma della chiusa', 'Photograph of the gate'),
      t(
        `La telecamera segnala un ombrello il giorno ${day}. A parità di data della pioggia, gli errori dei due strumenti sono indipendenti.`,
        `The camera reports an umbrella on day ${day}. Given the date of rain, the errors of the two instruments are independent.`,
      ),
    ],
  };
}

function caseFile(panel) {
  const trigger = panel.querySelector('#trigger');
  const previous = panel.querySelector('#doc-prev');
  const next = panel.querySelector('#doc-next');
  const [early, same, remaining] = panel.querySelectorAll('.file-data b');
  const chart = panel.querySelector('.date-bars');
  const bars = Array.from({ length: days }, (_, i) => {
    const day = i + 1;
    const bar = document.createElement('span');
    if (day < opening) bar.className = 'before-gate';
    if ([1, opening - 1, days].includes(day)) bar.dataset.tick = day;
    chart.append(bar);
    return bar;
  });
  let index = 0;
  function draw() {
    const day = Number(trigger.value);
    const step = evidenceSteps[index];
    const record = inquiry(day, step);
    const [title, note] = recordNotes(day)[step];
    panel.querySelector('#trigger-day').value = day;
    panel.querySelector('#file-step').textContent = `${index + 1} / ${evidenceSteps.length}`;
    previous.disabled = index === 0;
    next.disabled = index === evidenceSteps.length - 1;
    bars.forEach((bar, i) => {
      const probability = record.distribution[i];
      bar.style.height = (probability * 100) / 0.4 + '%';
      bar.title = t('Giorno ', 'Day ') + (i + 1) + ' · ' + percent(probability);
    });
    panel.querySelector('.file-note strong').textContent = title;
    panel.querySelector('.file-note p').textContent = note;
    early.textContent = percent(record.early);
    same.textContent = percent(record.sameDay);
    remaining.textContent = measure(record.remaining);
  }
  previous.addEventListener('click', () => {
    index--;
    draw();
  });
  next.addEventListener('click', () => {
    index++;
    draw();
  });
  panel.querySelector('#doc-reset').addEventListener('click', () => {
    trigger.value = trigger.defaultValue;
    index = 0;
    draw();
  });
  trigger.addEventListener('input', draw);
  draw();
}

function plot(svg, { density, prediction }, low, high) {
  svg.replaceChildren();
  function add(tag, attrs, content = '') {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    node.textContent = content;
    svg.append(node);
  }
  const left = 48,
    bottom = 150,
    width = 400,
    height = 126;
  const samples = Array.from({ length: width + 1 }, (_, i) => density(i / width));
  const top = Math.max(...samples);
  const points = samples.map((value, i) => `${left + i},${bottom - (height * value) / top}`);
  const a = Math.round(width * low),
    b = Math.round(width * high);
  add('polygon', {
    points: [`${left + a},${bottom}`, ...points.slice(a, b + 1), `${left + b},${bottom}`].join(' '),
  });
  add('polyline', { points: points.join(' ') });
  const mean = left + width * prediction;
  add('line', { x1: mean, y1: bottom, x2: mean, y2: bottom - height, class: 'mean' });
  add('path', { d: `M${left} 16 V${bottom} h${width}` });
  add(
    'text',
    { x: left - 7, y: bottom - height + 6, 'text-anchor': 'end' },
    top.toLocaleString(locale, { maximumFractionDigits: 1 }),
  );
  for (const p of [0, 0.25, 0.5, 0.75, 1]) {
    const x = left + p * width;
    add('line', { x1: x, x2: x, y1: bottom, y2: bottom + 5 });
    add('text', { x, y: 177, 'text-anchor': 'middle' }, p.toLocaleString(locale));
  }
}

function notebook(panel) {
  const undo = panel.querySelector('#trial-undo');
  const reset = panel.querySelector('#trial-reset');
  const buttons = panel.querySelectorAll('[data-trial]');
  const [observed, forecast] = panel.querySelectorAll('.trial-result p');
  const lower = panel.querySelector('#lower');
  const upper = panel.querySelector('#upper');
  const trials = [];
  function draw() {
    const n = trials.length;
    const k = trials.filter(Boolean).length;
    const model = threshold(k, n - k);
    for (const button of buttons) button.disabled = n >= 100;
    undo.disabled = reset.disabled = n === 0;
    observed.textContent = n
      ? t(
          `${k} ${k === 1 ? 'scatto' : 'scatti'} su ${n} ${n === 1 ? 'prova' : 'prove'}. Frequenza ${percent(k / n)}.`,
          `${k} ${k === 1 ? 'signal' : 'signals'} in ${n} ${n === 1 ? 'trial' : 'trials'}. Frequency ${percent(k / n)}.`,
        )
      : t(
          'Nessuna prova. Tutti gli intervalli di uguale ampiezza sono equiprobabili.',
          'No trials yet. Intervals of equal width are equally likely.',
        );
    forecast.textContent =
      t('Previsione per la prossima prova ', 'Prediction for the next trial ') +
      percent(model.prediction) +
      '.';
    const low = Number(lower.value) / 100,
      high = Number(upper.value) / 100;
    panel.querySelector('#low-p').value = percent(low);
    panel.querySelector('#high-p').value = percent(high);
    const mass = model.interval(low, high);
    const area =
      low === high
        ? '0%'
        : low === 0 && high === 1
          ? '100%'
          : mass < 0.0001
            ? '< ' + percent(0.0001)
            : mass > 0.9999
              ? '> ' + percent(0.9999)
              : percent(mass);
    const relation = area.startsWith('<') || area.startsWith('>') ? area : '= ' + area;
    panel.querySelector('.area').textContent =
      'P(' + percent(low) + ' ≤ p ≤ ' + percent(high) + ') ' + relation;
    plot(panel.querySelector('.density'), model, low, high);
  }
  function series(k, n) {
    trials.length = 0;
    for (let i = 0; i < n; i++) trials.push(i < k);
    draw();
  }
  for (const button of buttons)
    button.addEventListener('click', () => {
      trials.push(button.dataset.trial === '1');
      draw();
    });
  for (const button of panel.querySelectorAll('[data-series]')) {
    const k = Number(button.dataset.series);
    button.addEventListener('click', () => series(k, k === 2 ? 3 : 20));
  }
  undo.addEventListener('click', () => {
    trials.pop();
    draw();
  });
  lower.addEventListener('input', () => {
    if (lower.valueAsNumber > upper.valueAsNumber) upper.value = lower.value;
    draw();
  });
  upper.addEventListener('input', () => {
    if (upper.valueAsNumber < lower.valueAsNumber) lower.value = upper.value;
    draw();
  });
  reset.addEventListener('click', () => series(0, 0));
  series(2, 3);
}

export function mountInquiry(stop) {
  for (const [id, mount] of [
    ['ricezione', receiver],
    ['fascicolo', caseFile],
    ['officina', notebook],
    ['quadrante', mountDial],
  ]) {
    const panel = document.getElementById(id);
    if (!panel) continue;
    panel.addEventListener('input', stop);
    panel.addEventListener('click', stop);
    mount(panel);
  }
}
