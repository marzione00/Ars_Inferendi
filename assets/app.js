import { tour } from './misure/percorsi.js';
import { lens } from './misure/letture.js';
import { toolsLink, heading, shelf } from './atlante/mappa.js';
import { renderDiagram } from './common/diagram.js';
import { createProgress } from './common/progress.js';
import { setupTheme } from './common/appearance.js';
import { agree, locale, minus } from './i18n/locale.js';
import { copy } from './i18n/app.js';
import { assembly } from './fasi.js';
import { cronometro } from './percorso/misura.js';
import { zoom } from './diagrammi.js';
import { chapters } from './indice.js';
import { python } from './python.js';
import { units, lessons } from './lessons.js';
import { traces, settings, decode } from './experiments.js';
import { preview, icon } from './pictures.js';
import { pages } from './pages.js';

const $ = (q) => document.querySelector(q);
const main = $('main');
const ids = units.flatMap((u) => u[4]);
const progress = createProgress(ids);
setupTheme();
$('#skip').onclick = (e) => {
  e.preventDefault();
  main.focus();
};
function home() {
  const last = progress.last;
  main.className = 'page';
  main.innerHTML = `<div class="opening"><div><h1>Ars <em>Inferendi</em></h1>
 <p class="ask">${copy.howDoWeLearnFromData}</p></div>
 <p class="lead">${copy.fromAYesOrNoQuestion}</p></div>
 <div class="book-entry"><div><span class="eyebrow">${copy.theInteractiveBook}</span><strong>${copy.fromShannonToLlms}</strong></div><div class="tools"><a class="button" href="informazione/">${copy.startWithChapter1}</a><a class="button" href="macchina/">${copy.theInferenceMachine}</a>${toolsLink}<a class="button" href="gpt/#banco">${copy.tryTheGpt}</a><a class="button primary" href="#libro">${copy.allChapters}</a></div></div>
 ${ids.includes(last) ? '<div class="again tools"><a class="button primary" href="#' + last + '">' + copy.resume + lessons[last].name + '</a><span>' + progress.size + copy.of + ids.length + ' ' + copy.exercisesSolved + '</span></div>' : ''}
 ${tour()}
 <ol class="choices">${units
   .slice(0, 6)
   .map(
     (u, i) =>
       `<li>${icon(i)}<div><h2><a href="#${u[4][0]}">${u[1]}</a></h2><p class="use">${u[2]}</p><p>${u[3]}</p></div>${preview(i)}</li>`,
   )
   .join('')}</ol>
 <section class="pathway"><a href="serie/"><img loading="lazy" src="rotta/tavola.svg" alt="" width="640" height="286"><div><span class="eyebrow">${copy.labs1526}</span><h2>${copy.measurementsInTime}</h2><p>${copy.followACisternATapeAndAShuttle}</p><strong>${copy.openTheThreeChapters}</strong></div></a></section>
 <section class="pathway"><a href="#percorso"><img loading="lazy" src="gpt/tavola.svg" alt="" width="640" height="286"><div><span class="eyebrow">${copy.labs2768}</span><h2>${copy.fromWordsToLlms}</h2><p>${copy.followTheSubjectOfASentence}</p><strong>${copy.exploreTheSevenStages}</strong></div></a></section>
 <section class="machine-path">${icon(6)}<div><h2><a href="#guida">${copy.theFoundations}</a></h2><p>${copy.fourteenExperimentsEachWithADiagram}</p>
 <ul class="open-in">${ids
   .slice(0, 14)
   .map(
     (id) =>
       '<li><a href="#' +
       id +
       '">' +
       (progress.has(id) ? '✓ ' : '') +
       lessons[id].name +
       '</a></li>',
   )
   .join('')}</ul></div></section>
 <p class="note">${copy.yourProgressStaysInThisBrowser} <a href="#fonti">${copy.referencesAndFurtherReading}</a></p>`;
}
// Le misure nel tempo occupano i capitoli 07–09, il percorso LLM va dall’11 al 17. L’ultimo
// capitolo chiude il libro.
const timed = (i) => i > 5 && i < 9,
  track = (i) => i > 9 && i < 17;
function book(advanced = false) {
  const questions = {
    informazione: copy.howManyBitsIsARainy,
    inferenza: copy.relayInquiry,
    compressione: copy.doTwelveSignalsAlwaysTakeTwelve,
    comunicazione: copy.canYouTrustAWarningLight,
    apprendimento: copy.howDoesANumberLearnFrom,
    strutture: copy.doTwoDistinctClustersMakeGood,
    generazione: copy.howDoesAnErrorReachThe,
  };
  main.className = 'page book';
  main.innerHTML = `<div class="crumb"><a href="#inizio">${copy.allLabs}</a><span>/</span>${copy.theInteractiveBook}</div>
 <h1>${advanced ? copy.fromWordsToLlms : copy.fromShannonToLlms}</h1>
 <p class="lead">${advanced ? copy.sevenStagesFromLab27To : copy.eighteenIllustratedChapters} ${copy.followTheStoryExploreTheCalculations}</p>
 <div class="tools map-links">${toolsLink}<a class="button" href="macchina/">${copy.theInferenceMachine}</a><a class="button" href="${advanced ? '#libro' : '#percorso'}">${advanced ? copy.backToAllChapters : copy.exploreTheLlmTrack}</a><a class="button primary" href="gpt/#banco">${copy.tryTheTinyGpt}</a></div>
 <ol class="shelf">${chapters
   .map(({ path, title, labs, question }, i) =>
     advanced && !track(i)
       ? ''
       : `<li>
 <a href="${path}/" class="chapter-link">
 <img loading="lazy" src="${path}/${i ? 'tavola' : 'paesaggio'}.svg" alt="" width="640" height="286">
 <div><span class="eyebrow">${copy.chapter} ${String(i + 1).padStart(2, '0')}</span><h2>${title}</h2><p>${question || questions[path]}</p></div></a>
 <nav aria-label="${copy.labsForChapter} ${i + 1}">${labs.map((id) => `<a href="#${id}"><span>${String(ids.indexOf(id) + 1).padStart(2, '0')}</span> ${lessons[id].name}${progress.has(id) ? ' ✓' : ''}</a>`).join('')}</nav>
 </li>`,
   )
   .join('')}</ol>`;
}
function page(id) {
  const [title, html] = pages[id];
  main.className = 'page credits';
  main.innerHTML = '<a href="#inizio">' + copy.allLabs + '</a><h1>' + title + '</h1>' + html;
  if (id === 'dati')
    $('#clear').onclick = () => {
      progress.reset();
      $('#cleared').textContent = copy.progressCleared;
    };
}
// Su una sola colonna mantieni i comandi vicini al diagramma.
const narrow = matchMedia('(max-width:820px)');
function placeStages() {
  const parts = $('.workbench .parts');
  if (parts) $(narrow.matches ? '.bench .strip' : '.study .strip').after(parts);
}
narrow.addEventListener('change', placeStages);
let timer = 0;
function lab(id) {
  const lesson = lessons[id],
    ui = units.findIndex((u) => u[4].includes(id)),
    unit = units[ui],
    idx = ids.indexOf(id);
  const bookIndex = chapters.findIndex((c) => c.labs.includes(id));
  progress.visit(id);
  main.className = 'workbench';
  const [question, answers, right, reason] = lesson.quiz;
  const [label, choices, minmax, inc, start, suffix] = settings[id];
  const select = Array.isArray(choices);
  let value = select ? minmax || 0 : start,
    seed = 1;
  let frames = traces[id](value, seed),
    pos = 0;
  const options = select
    ? choices
        .map((name, i) => `<option value="${i}" ${value === i ? 'selected' : ''}>${name}</option>`)
        .join('')
    : '';
  const controls = select
    ? `<select id="param">${options}</select>`
    : `<output for="param" id="value"></output><input type="range" id="param" min="${choices}" max="${minmax}" step="${inc}" value="${value}">`;
  main.innerHTML = `<div class="crumb"><a href="#inizio">${copy.labs}</a><span>/</span>${unit[1]}<span class="count">${copy.lesson} ${idx + 1} ${copy.of2} ${ids.length}</span></div>
 <h1>${lesson.name}</h1>
 <div class="local-nav">${track(bookIndex) ? '<a href="#percorso">' + copy.llmMap + '</a>' : ''}<a href="${chapters[bookIndex].path}/">${copy.chapter} ${String(bookIndex + 1).padStart(2, '0')} ${copy.theory}</a>${unit[4].map((key) => `<a href="#${key}" ${key === id ? 'aria-current="page"' : ''}>${lessons[key].name}</a>`).join('')}</div>
 <div class="desk">
 <article class="study box"><div class="strip">${copy.lesson} <span class="phase-tip">${copy.chooseAStage}</span></div><div class="parts"></div><div class="prose">
 <h2>${lesson.question}</h2><p>${lesson.intro}</p>
 <h3>${copy.tryIt}</h3><p>${lesson.try}</p>
 <details id="math"><summary>${copy.theFormulaExplained}</summary><p class="formula">${lesson.formula}</p><p>${lesson.math}</p></details>
 ${lens(id)}
 <details><summary>${copy.makingConnections}</summary><p>${lesson.bridge}</p><p class="reading"><a href="${idx >= 14 ? chapters[bookIndex].path + '/#letture' : '#fonti'}">${lesson.refs}</a></p></details>
 ${python(id, value, 0) ? '<details><summary>' + copy.followThePythonCode + '</summary><p>' + copy.theHighlightedLineFollowsTheDiagram + '</p><pre id="python"></pre></details>' : ''}
 </div></article>
 <section class="box bench" aria-label="${copy.interactiveExperiment}">
 <div class="strip">${copy.experiment} <span class="position"></span></div>
 <div class="param"><label for="param">${label}</label>${controls}${id === 'generazione' ? '<button id="draw">' + copy.drawAgain + '</button>' : ''}</div>
 <div class="board"><svg role="img" aria-labelledby="picture-title" viewBox="0 0 520 230" id="diagram"></svg></div>
 <div class="controls tools">
 <button class="primary" id="play">${copy.play}</button><button id="back">${copy.back}</button><button id="step">${copy.step2}</button><button id="reset">${copy.restart}</button>
 <select id="speed" aria-label="${copy.speed}"><option value="0.5">${copy.value05}</option><option value="1" selected>1×</option><option value="2">2×</option></select></div>
 <div class="seek"><input type="range" aria-label="${copy.currentStep}" min="0" max="${frames.length - 1}" value="0" id="seek"></div>
 <div class="explain" aria-live="polite" aria-atomic="true"><h3 id="step-title"></h3><p id="step-body"></p><div id="calc"></div></div>
 ${id === 'compressione' ? '<div class="decode tools"><button id="decode">' + copy.decode + '</button><output id="decoded"></output></div>' : ''}
 </section></div>
 <section class="box practice"><div class="strip">${copy.exercise} <span class="ok"></span></div>
 <div class="prose"><h2>${question}</h2>
 <div class="tools answers">${answers.map((a) => '<button>' + a + '</button>').join('')}</div>
 <p role="status" id="feedback"></p></div></section>
 <nav class="step-nav" aria-label="${copy.learningPath}"><a href="#${ids[idx - 1] || 'inizio'}">${idx ? copy.previous + lessons[ids[idx - 1]].name : copy.allLabs}</a>
 <a class="button primary" href="#${ids[idx + 1] || 'inizio'}">${ids[idx + 1] ? copy.continue + lessons[ids[idx + 1]].name : copy.backToTheLabs}</a></nav>`;
  const field = $('#param'),
    seek = $('#seek'),
    play = $('#play'),
    speed = $('#speed');
  placeStages();
  const follow = assembly($('.parts'), id, jump);
  function stop() {
    clearTimeout(timer);
    timer = 0;
    play.textContent = pos === frames.length - 1 ? copy.replay : copy.play;
  }
  function show() {
    const s = frames[pos];
    follow(frames, pos);
    if (!select) $('#value').textContent = agree(minus(value.toLocaleString(locale)) + suffix);
    const py = python(id, value, pos);
    if (py) {
      $('#python').replaceChildren(
        ...py.lines.map((line, i) => {
          const span = document.createElement('span');
          span.textContent = line + String.fromCharCode(10);
          if (py.active.includes(i)) span.className = 'running';
          return span;
        }),
      );
    }
    renderDiagram($('#diagram'), s, 'picture-title');
    $('#step-title').textContent = s.name;
    $('#step-body').textContent = s.body;
    $('#calc').textContent = s.calc;
    $('.position').textContent = copy.step + (pos + 1) + copy.of + frames.length;
    seek.max = frames.length - 1;
    seek.value = pos;
    seek.setAttribute('aria-valuetext', $('.position').textContent);
    $('#back').disabled = pos === 0;
    $('#step').disabled = pos === frames.length - 1;
    if ($('#decoded')) $('#decoded').textContent = '';
    if (pos === frames.length - 1) stop();
    else play.textContent = timer ? copy.pause : copy.play;
  }
  function jump(n) {
    stop();
    pos = Math.min(frames.length - 1, Math.max(0, n));
    show();
  }
  function tick() {
    timer = setTimeout(
      () => {
        pos++;
        show();
        if (timer) tick();
      },
      2800 / Number(speed.value),
    );
    play.textContent = copy.pause;
  }
  play.onclick = () => {
    if (timer) {
      stop();
      return;
    }
    if (pos === frames.length - 1) jump(0);
    else {
      pos++;
      show();
    }
    if (pos < frames.length - 1) tick();
  };
  $('#step').onclick = () => jump(pos + 1);
  $('#back').onclick = () => jump(pos - 1);
  $('#reset').onclick = () => jump(0);
  seek.oninput = () => jump(Number(seek.value));
  speed.onchange = () => {
    if (timer) {
      stop();
      tick();
    }
  };
  field.oninput = () => {
    value = Number(field.value);
    frames = traces[id](value, seed);
    jump(pos);
  };
  if ($('#draw'))
    $('#draw').onclick = () => {
      seed = (seed % 999) + 1;
      frames = traces[id](value, seed);
      jump(pos || 1);
    };
  if ($('#decode'))
    $('#decode').onclick = () => {
      stop();
      const s = frames[pos],
        out = decode(s.sequence.length, s.code);
      $('#decoded').textContent =
        out + (out === s.sequence ? copy.identicalMessage : copy.verificationFailed);
    };
  const status = () => {
    $('.ok').textContent = progress.has(id) ? copy.solved : '';
  };
  document.querySelectorAll('.answers button').forEach((button, j) => {
    button.onclick = () => {
      document.querySelectorAll('.answers button').forEach((b) => b.removeAttribute('data-result'));
      const ok = j === right;
      button.dataset.result = ok ? 'right' : 'wrong';
      $('#feedback').textContent = ok ? copy.correct + reason : copy.tryAgain + reason;
      if (ok) {
        progress.solve(id);
        status();
      }
    };
  });
  status();
  show();
  zoom(main);
  if (id === 'quantizzazione') cronometro($('.bench'), field, stop);
}
function route() {
  clearTimeout(timer);
  timer = 0;
  const id = /^#[a-z0-9-]{1,64}$/.test(location.hash) ? location.hash.slice(1) : 'inizio';
  const group = (u) =>
    `<a href="#${u[4][0]}" ${u[4].includes(id) ? 'aria-current="page"' : ''}>${u[0]}</a>`;
  const position = chapters.findIndex((c) => c.labs.includes(id));
  $('.languages').innerHTML =
    units.slice(0, 5).map(group).join('') +
    `<a href="#ieri" ${timed(position) ? 'aria-current="page"' : ''}>${copy.time}</a>` +
    group(units[5]) +
    `<a href="#percorso" ${id === 'percorso' || track(position) ? 'aria-current="page"' : ''}>LLM</a>`;
  const isLesson = ids.includes(id),
    isPage = Object.hasOwn(pages, id);
  document.title =
    'Ars Inferendi · ' +
    (id === 'percorso'
      ? copy.fromWordsToLlms
      : id === 'libro'
        ? copy.theInteractiveBook
        : isLesson
          ? lessons[id].name
          : isPage
            ? pages[id][0]
            : copy.chooseALab);
  if (id === 'quaderni') {
    document.title = 'Ars Inferendi · ' + heading;
    main.className = 'page book';
    main.innerHTML = shelf();
  } else if (id === 'percorso') book(true);
  else if (id === 'libro') book();
  else if (isLesson) lab(id);
  else if (isPage) page(id);
  else home();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  const selected = $('.languages [aria-current]');
  if (selected) selected.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
window.addEventListener('hashchange', route);
route();
