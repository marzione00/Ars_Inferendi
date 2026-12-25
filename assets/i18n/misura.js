import { localize } from './locale.js';

export const copy = {
  msRestoredFrom: localize(' ms · ricostruita da ', ' ms · restored from '),
  original: localize('Originale ', 'Original '),
  measuring: localize('Misura in corso…', 'Measuring…'),
  medianOf7TestsOnThe: localize(
    'Mediana di 7 prove sul test di quattro frasi. Entrambe le versioni eseguono calcoli in virgola mobile. La matrice ridotta è già ricostruita. I tempi dipendono anche dal carico del browser.',
    'Median of 7 tests on the four sentences test. Both versions perform floating-point calculations. The reduced matrix is already reconstructed. The times also depend on the browser load.',
  ),
  measureTheTimeOnTheDevice: localize(
    'Misura il tempo sul dispositivo',
    'Measure the time on the device',
  ),
};
