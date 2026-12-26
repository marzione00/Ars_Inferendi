import { renderDiagram } from './common/diagram.js';
import { agree, locale, minus } from './i18n/locale.js';
import { copy } from './i18n/libro.js';
import { assembly } from './fasi.js';
import { cronometro } from './percorso/misura.js';
import { demos } from './prove.js';
import { settings, traces, decode } from './experiments.js';
import { python } from './python.js';

// I capitoli e i laboratori autonomi eseguono le stesse tracce numeriche.
let active = null;
export function stop() {
  if (!active) return;
  clearInterval(active.timer);
  active.button.textContent = copy.play;
  active = null;
}
const pauseOutside =
  'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        if (entries.some((entry) => !entry.isIntersecting && entry.target === active?.panel))
          stop();
      })
    : null;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
});
window.addEventListener('pagehide', stop);
export function attach(panel, custom) {
  const key = panel.dataset.lesson ?? panel.dataset.deep;
  const demoKey = panel.dataset.demo;
  if (!custom && (key ? !Object.hasOwn(settings, key) : !Object.hasOwn(demos, demoKey)))
    throw new Error('Esperimento sconosciuto');
  const demo = key ? null : demos[demoKey],
    id = key || 'prova-' + demoKey;
  const [label, choices, upper, step, initial, suffix] = demo
    ? [demo.label, demo.choices || demo.min, demo.max, demo.step, demo.start, demo.unit]
    : (custom?.control ?? settings[key]);
  const options = Array.isArray(choices);
  const local = (s) => panel.querySelector(s);
  const params = Object.fromEntries((custom?.params ?? []).map(({ key, start }) => [key, start]));
  const defaults = { ...params };
  let seed = 1,
    pos = 0,
    mode = 0,
    frames;
  let value = options ? upper || 0 : initial;
  const input = options
    ? '<select id="p-' +
      id +
      '">' +
      choices.map((name, i) => `<option value="${i}">${name}</option>`).join('') +
      '</select>'
    : `<output for="p-${id}"></output><input type="range" min="${choices}" max="${upper}" step="${step}" id="p-${id}">`;
  const modes = demo?.modes?.map((t, i) => `<button data-mode="${i}">${t}</button>`).join('');
  const code = key && !custom && !panel.closest('.mode') && python(key, value, 0);
  local('.js').innerHTML = `
    ${key ? '<div class="parts"></div>' : ''}
    <div class="param">
      <label for="p-${id}">${label}</label>${input}
      ${key === 'generazione' ? '<button class="draw">' + copy.drawAgain + '</button>' : ''}
    </div>
    ${(custom?.params ?? []).map(({ key, name, min, max, step, start }) => `<div class="param"><label for="p-${id}-${key}">${name}</label><output for="p-${id}-${key}"></output><input id="p-${id}-${key}" data-option="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${start}"></div>`).join('')}
    ${modes ? '<div class="tools modes">' + modes + '</div>' : ''}
    <div class="board"><svg role="img" aria-labelledby="tit-${id}" viewBox="0 0 520 230"></svg></div>
    <div class="tools bar">
      <button class="primary play">${copy.play}</button><button class="prev">${copy.back}</button>
      <button class="next">${copy.step2}</button><button class="reset">${copy.restart}</button>
      <select class="speed" aria-label="${copy.playbackSpeed}"><option value="0.5">${copy.value05}</option><option value="1" selected>1×</option><option value="2">2×</option></select>
    </div>
    ${key ? '<div class="seek"><input type="range" min="0" aria-label="' + copy.currentStep + '"></div>' : ''}
    <div class="explain" aria-live="polite" aria-atomic="true">${key ? '<h3></h3>' : ''}<p></p><div class="number"></div></div>
    ${key === 'compressione' ? '<div class="decode tools"><button>' + copy.decode + '</button><output></output></div>' : ''}
    ${code ? '<details class="source"><summary>' + copy.followThePythonCode + '</summary><p>' + copy.theHighlightedLineFollowsTheDiagram + '</p><pre></pre></details>' : ''}
  `;
  const field = local('#p-' + id),
    display = options ? null : local('.param output'),
    play = local('.play'),
    speed = local('.speed'),
    seek = local('.seek input');
  const end = () =>
    demo
      ? options
        ? choices.length - 1
        : Math.round((upper - choices) / step)
      : frames.length - 1;
  const follow = key ? assembly(local('.parts'), key, move) : null;
  function refresh() {
    if (demo) pos = options ? value : Math.round((value - choices) / step);
    else frames = custom ? custom.run(value, params) : traces[key](value, seed);
    pos = Math.min(pos, end());
  }
  function show() {
    if (demo) value = options ? pos : Number((choices + step * pos).toFixed(6));
    const s = demo ? demo.show(value, mode) : frames[pos];
    follow?.(frames, pos);
    for (const input of panel.querySelectorAll('[data-option]')) {
      const key = input.dataset.option;
      const spec = custom.params.find((item) => item.key === key);
      input.value = params[key];
      const shown = spec.labels?.[params[key]] ?? minus(params[key].toLocaleString(locale));
      input.previousElementSibling.textContent = shown;
      input.setAttribute('aria-valuetext', shown);
    }
    custom?.inspect?.(panel, s, pos);
    field.value = value;
    if (display) {
      display.textContent = agree(minus(value.toLocaleString(locale)) + suffix);
      field.setAttribute('aria-valuetext', display.textContent);
    }
    for (const b of panel.querySelectorAll('[data-mode]'))
      b.setAttribute('aria-pressed', String(+b.dataset.mode === mode));
    renderDiagram(local('.board svg'), s, 'tit-' + id);
    if (seek) {
      const label = copy.step + (pos + 1) + copy.of + frames.length;
      local('.position').textContent = label;
      local('.explain h3').textContent = s.name;
      seek.max = end();
      seek.value = pos;
      seek.setAttribute('aria-valuetext', label);
    }
    local('.explain p').textContent = s.body;
    local('.number').textContent = s.calc;
    if (code) {
      const py = python(key, value, pos);
      local('pre').replaceChildren(
        ...py.lines.map((l, i) => {
          const span = document.createElement('span');
          span.textContent = l + '\n';
          if (py.active.includes(i)) span.className = 'running';
          return span;
        }),
      );
    }
    if (local('.decode')) local('.decode output').textContent = '';
    local('.prev').disabled = pos === 0;
    local('.next').disabled = pos === end();
    if (pos === end() && active?.panel === panel) stop();
    play.textContent =
      pos === end() ? copy.replay : active?.panel === panel ? copy.pause : copy.play;
  }
  function move(to) {
    stop();
    pos = to;
    show();
  }
  function tick() {
    pos = pos === end() ? 0 : pos + 1;
    show();
  }
  function start() {
    stop();
    const ms = demo && end() > 20 ? 170 : demo && end() > 10 ? 1100 : 2500;
    active = { panel, button: play, timer: setInterval(tick, ms / Number(speed.value)) };
    play.textContent = copy.pause;
  }
  for (const input of panel.querySelectorAll('[data-option]'))
    input.oninput = () => {
      stop();
      params[input.dataset.option] = Number(input.value);
      refresh();
      show();
    };
  for (const [i, button] of Array.from(panel.querySelectorAll('[data-preset]')).entries()) {
    button.onclick = () => {
      const [, primary, overrides, frame] = custom.presets[i];
      value = primary;
      Object.assign(params, defaults, overrides);
      refresh();
      move(frame ?? end());
      local('.board').scrollIntoView({ block: 'center', behavior: 'instant' });
    };
  }
  field.oninput = () => {
    stop();
    value = Number(field.value);
    refresh();
    show();
  };
  for (const b of panel.querySelectorAll('[data-mode]'))
    b.onclick = () => {
      stop();
      mode = +b.dataset.mode;
      show();
    };
  play.onclick = () => {
    if (active?.panel === panel) stop();
    else {
      start();
      tick();
    }
  };
  local('.prev').onclick = () => move(pos - 1);
  local('.next').onclick = () => move(pos + 1);
  local('.reset').onclick = () => move(0);
  speed.onchange = () => {
    if (active?.panel === panel) start();
  };
  if (seek) seek.oninput = () => move(+seek.value);
  if (local('.draw'))
    local('.draw').onclick = () => {
      seed = (seed % 999) + 1;
      refresh();
      move(pos || 1);
    };
  if (local('.decode'))
    local('.decode button').onclick = () => {
      stop();
      const { sequence, code } = frames[pos];
      const out = decode(sequence.length, code);
      local('.decode output').textContent =
        out + (out === sequence ? copy.identicalMessage : copy.verificationFailed);
    };
  // Ogni riga apre l’ultimo fotogramma del caso da cui è stata calcolata.
  const study = panel.closest('section')?.querySelector('[data-study]');
  if (key && study?.dataset.study === key) {
    for (const button of study.querySelectorAll('[data-case]')) {
      const input = Number(button.dataset.case);
      const valid = options
        ? Number.isInteger(input) && input >= 0 && input < choices.length
        : input >= choices && input <= upper && Number.isInteger((input - choices) / step);
      if (!valid) continue;
      button.addEventListener('click', () => {
        stop();
        value = input;
        refresh();
        move(end());
        local('.prev').focus({ preventScroll: true });
        local('.board').scrollIntoView({ block: 'center', behavior: 'instant' });
      });
    }
  }
  if (key === 'quantizzazione') cronometro(local('.js'), field, stop);
  refresh();
  show();
  pauseOutside?.observe(panel);
}
