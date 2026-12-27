// Raccoglie voci e disegni del glossario. Ogni voce ha un disegno, oppure una sequenza di passi.
import * as first from './voci-informazione.mjs';
import * as timed from './voci-tempo.mjs';
import * as second from './voci-reti.mjs';
import * as third from './voci-modelli.mjs';
import * as probability from './probabilita.mjs';
import * as signals from './segnali.mjs';
import * as learning from './apprendere.mjs';
import * as time from './tempo.mjs';
import * as models from './modelli.mjs';
import * as notebooks from './quaderni.mjs';

const drawings = Object.assign(
  {},
  ...[probability, signals, learning, time, models, notebooks]
    .flatMap((m) => Object.values(m))
    .filter((group) => Object.values(group).every((item) => typeof item.art === 'function')),
);
const words = (s) => s.split(' ').filter(Boolean);
export const entries = [first, timed, second, third]
  .flatMap((m) => Object.values(m).flat())
  .map(([id, title, symbol, places, near, text, caption]) => ({
    id,
    title,
    symbol,
    places: words(places),
    near: words(near),
    text,
    caption,
    drawing: drawings[id],
  }));
export const unused = Object.keys(drawings).filter((id) => !entries.some((e) => e.id === id));
