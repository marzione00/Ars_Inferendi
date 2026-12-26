import { localize } from './locale.js';

export const copy = {
  msRestoredFrom: localize(' ms · ricostruita da ', ' ms · restored from '),
  original: localize('Originale ', 'Original '),
  measuring: localize('Misura in corso…', 'Measuring…'),
  medianOf7TestsOnThe: localize(
    'Mediana di sette misure sulle quattro frasi di prova. Le due versioni eseguono gli stessi calcoli, perché la tabella ridotta è già stata ricostruita. I tempi dipendono anche dal lavoro del browser.',
    'Median of seven measurements on the four test sentences. The two versions carry out the same calculations, since the reduced table has already been reconstructed. The times also depend on what else the browser is doing.',
  ),
  measureTheTimeOnTheDevice: localize(
    'Misura il tempo sul dispositivo',
    'Measure the time on the device',
  ),
};
