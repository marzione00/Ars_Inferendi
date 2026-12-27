import { inferencePlates } from './vesper.mjs';
import { chronicle } from './mneme.mjs';
import { vaults } from './deposito.mjs';
import { beacons } from './faro.mjs';
import { winds } from './vento.mjs';
import { centres } from './centri.mjs';
import { backward } from './ritroso.mjs';
import { dispatches } from './dispacci.mjs';
import { knobs } from './manopole.mjs';
import { notes } from './appunti.mjs';
import { readers } from './banchi.mjs';
import { twins } from './sosia.mjs';
import { stores } from './depositi.mjs';
import { delegates } from './delegati.mjs';
import { journeys } from './messaggera.mjs';
import { shades } from './ombre.mjs';
import { fences } from './margini.mjs';
import { gazes } from './pupille.mjs';
import { forgers } from './falsari.mjs';
import { cisterns } from './cisterna.mjs';
import { curtains } from './tenda.mjs';
import { flights } from './navetta.mjs';
import { landings } from './approdi.mjs';
import { reels } from './nastri.mjs';
import { physics } from './fisica.mjs';
import assert from 'node:assert/strict';
import { escape } from '../../assets/solidi.js';
import { first } from './primo.mjs';
import { chapters } from './capitoli.mjs';
import { notebooks } from './quaderni.mjs';
import { envelope } from './incisione.mjs';

export const plates = {
  ...chronicle,
  ...inferencePlates,
  ...vaults,
  ...beacons,
  ...winds,
  ...centres,
  ...cisterns,
  ...curtains,
  ...flights,
  ...backward,
  ...dispatches,
  ...knobs,
  ...notes,
  ...readers,
  ...twins,
  ...stores,
  ...delegates,
  ...journeys,
  ...shades,
  ...fences,
  ...gazes,
  ...forgers,
  ...landings,
  ...reels,
  ...first,
  ...physics,
  ...chapters,
  ...notebooks,
};
function illustration(id, number) {
  const { alt, caption } = plates[id];
  const file = 'fig-' + id + '.svg';
  return `<figure class="woodcut"><a href="${file}"><img width="720" height="250" loading="lazy" decoding="async" src="${file}" alt="${escape(alt).replaceAll('"', '&quot;')}"></a><figcaption><strong>Fig. ${number}</strong> ${escape(caption)}</figcaption></figure>`;
}
export function illustrations(prefix, add) {
  const used = new Set();
  return {
    page(path, number) {
      let position = 0;
      return (id) => {
        assert.ok(Object.hasOwn(plates, id) && !used.has(id), 'Figura assente o duplicata · ' + id);
        used.add(id);
        const item = plates[id];
        add(prefix + path + '/fig-' + id + '.svg', envelope(escape(item.alt), item.art()));
        return illustration(id, number + '.' + ++position);
      };
    },
    verify() {
      assert.deepEqual(used, new Set(Object.keys(plates)));
    },
  };
}
export const notebookArt = (id) => Object.hasOwn(notebooks, id);
