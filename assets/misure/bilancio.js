import { localize as t } from '../i18n/locale.js';
import { fmt, bars, tile, text, G, flow } from '../percorso/grafica.js';
import { w } from '../percorso/modello.js';
import { quantize } from '../percorso/scala.js';
import { test, evaluate } from '../percorso/decoder.js';
import { step, param, bit } from './strumenti.js';

function budget(b, { length = 60000 } = {}) {
  const reduced = quantize(w.U, b);
  const base = evaluate(w, test),
    loss = evaluate({ ...w, U: reduced.values }, test);
  const normal = 32 * w.U.length,
    packed = 8 * reduced.bytes;
  const saved = normal - packed,
    delta = loss - base,
    net = saved - length * delta;
  const total = [normal + length * base, packed + length * loss];
  const names = ['Float32', b + ' bit'];
  const measures = { normal, packed, base, loss, saved, delta, net, total };
  return [
    step(
      'U',
      'chip',
      t('Quanto occupa il dizionario finale?', 'How large is the output dictionary?'),
      t(
        'Trasmettiamo la matrice finale una volta sola. Sostituiamo i pesi con interi e una scala comune da 32 bit. Qui vedi i primi 32 codici, in verde quelli negativi.',
        'Send the final matrix once. Replace its weights with integers and a shared 32-bit scale. These are the first 32 codes, with negative values in green.',
      ),
      text(260, 30, 'U · 32 × 26') +
        tile(reduced.codes.slice(0, 32)) +
        text(260, 214, '× ' + fmt(reduced.scale, 6), G),
      w.U.length + ' × ' + b + ' + 32 = ' + bit(packed),
      measures,
    ),
    step(
      t('Prova', 'Test'),
      'readout',
      t('La previsione cambia?', 'Does prediction change?'),
      t(
        'Confrontiamo il costo medio per token sulle stesse quattro frasi di prova con i due dizionari. La precisione più conveniente su questo campione può cambiare su un altro testo.',
        'Compare the mean cost per token with the two dictionaries on the same four test sentences. A different precision may give the lowest cost on another text.',
      ),
      bars(names, [base, loss], 1, 'L · bit/token', (x) => fmt(x, 5)),
      'ΔL = ' + fmt(delta, 6) + ' bit/token',
      measures,
    ),
    step(
      t('Soglia', 'Threshold'),
      'compare',
      t('Una spesa fissa e una per token', 'A fixed fee and a fee per token'),
      t(
        'I bit risparmiati sulla matrice si contano una volta. La differenza fra i costi per token si ripete. Immagina che le due medie misurate restino costanti al crescere del testo.',
        'Count the matrix savings once. The difference in cost per token repeats. Imagine the measured rates stay constant as the text grows.',
      ),
      flow(
        ['ΔU', 'N', 'N × ΔL'],
        [fmt(saved), length, fmt(length * delta, 1)],
        2,
        t('Risparmio e sovraccosto', 'Savings and overhead'),
      ),
      delta > 0
        ? 'N* ≈ ' + fmt(saved / delta, 0) + ' token'
        : t(
            'Nessun pareggio positivo con queste medie.',
            'No positive break-even point at these rates.',
          ),
      measures,
    ),
    step(
      'MDL',
      'books',
      t('Quale messaggio è più corto?', 'Which message is shorter?'),
      t(
        'Sommiamo il costo della matrice e quello del testo per ciascuna scelta. Tutto il resto del modello è condiviso. Un risparmio positivo favorisce la versione quantizzata.',
        'Add the matrix and text costs for each choice. All other model components are shared. Positive savings favour the quantised version.',
      ),
      bars(names, total, net > 0 ? 1 : 0, 'U + N × L', (x) => fmt(x, 0) + ' bit'),
      t('Risparmio = ', 'Savings = ') + bit(net),
      measures,
    ),
  ];
}
export const mdl = {
  control: [t('Bit per peso di U', 'Bits per weight in U'), 2, 8, 1, 2, ''],
  params: [
    param(
      'length',
      t('Lunghezza ipotetica in token', 'Hypothetical length in tokens'),
      100000,
      60000,
      0,
      1000,
    ),
  ],
  run: budget,
};
