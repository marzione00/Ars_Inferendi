import { copy } from '../i18n/registro.js';
import { chapters } from '../indice.js';

export const settings = Object.create(null);
export const traces = Object.create(null);
export const lessons = Object.create(null);

// Le traduzioni non determinano né l'appartenenza a un capitolo né la risposta corretta.
export function lab({
  id,
  name,
  control,
  run,
  intro,
  question,
  instructions,
  formula,
  math,
  quiz,
}) {
  const chapter = chapters.findIndex((entry) => entry.labs.includes(id));
  const { prompt, answers, correct, reason } = quiz;
  if (chapter < 0 || Object.hasOwn(lessons, id))
    throw new Error('Identificatore di laboratorio non valido ' + id);
  if (!Number.isInteger(correct) || !answers[correct])
    throw new Error('Risposta non valida per ' + id);
  settings[id] = control;
  traces[id] = run;
  lessons[id] = {
    name,
    intro,
    question,
    try: instructions,
    formula,
    math,
    bridge: reason,
    refs: copy.furtherReadingForChapter + String(chapter + 1).padStart(2, '0'),
    quiz: [prompt, answers, correct, reason],
  };
}
