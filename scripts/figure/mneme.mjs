import { face, plate, text } from '../../assets/solidi.js';
import {
  plane,
  line,
  oval,
  repeat,
  ice,
  amber,
  ink,
  paper,
  copper,
  sea,
  dim,
  bronze,
  figure,
  t,
  label,
  rect,
  link,
} from './incisione.mjs';
import { rim, sky, giant, trace, group, cupola, spire } from './eidra.mjs';
import { archiveCode, archiveDay } from '../../informazione/archivio.js';

const night = '#10191c';
const dot = (x, y, r, c) => oval(x, y, r, r, c);

function orbit() {
  const p = plane(360, 77, 0.87);
  let s = sky(720, 184) + giant(115, 79, 44);
  s +=
    trace('M-3 238Q360 73 723 238V253H-3Z', rim, '#102022', 2) +
    trace('M0 228Q360 63 720 228M0 247Q360 82 720 247M85 250Q360 106 635 250', rim) +
    trace('M76 250Q245 138 360 156Q475 138 644 250M262 250Q329 137 360 156Q391 137 458 250', rim) +
    trace('M0 128Q360-10 720 128', dim);
  for (const [x, y, city, colour] of [
    [121, 194, 'Nereide-7', ice],
    [360, 158, 'Vesper-3', paper],
    [599, 194, 'Helion-9', amber],
  ]) {
    s +=
      line(
        [
          [x, y],
          [360, 80],
        ],
        colour,
        1.8,
        'stroke-dasharray="6 5"',
      ) +
      oval(x, y, 29, 8, night, colour, 1.3) +
      oval(x, y, 21, 5, 'none', colour) +
      dot(x, y, 4, colour) +
      text(
        x,
        y + 33,
        city,
        colour,
        21,
        'font-weight="600" stroke="#102022" stroke-width="5" paint-order="stroke"',
      );
  }
  // Laboratori al centro della ruota, depositi sulla corona.
  s +=
    p.disc(0, 0, -38, 11, 45, 'teal') +
    p.disc(0, 0, -44, 7, 6, 'brass') +
    p.wire(
      [
        [0, 0, -44],
        [0, 0, -70],
      ],
      ice,
      2,
    );
  for (const side of [-1, 1]) {
    s += line(
      [
        [360, 78],
        [360 + side * 169, 78],
      ],
      copper,
      5,
    );
    for (let i = 0; i < 4; i++) {
      const x = 360 + side * (97 + i * 21);
      s +=
        face(
          [
            [x - 8, 66],
            [x + 10, 59],
            [x + 8, 90],
            [x - 10, 97],
          ],
          sea,
          rim,
        ) +
        repeat(4, (j) =>
          line(
            [
              [x - 7, 71 + 6 * j],
              [x + 7, 65 + 6 * j],
            ],
            ice,
            0.75,
          ),
        );
    }
  }
  s +=
    p.disc(0, 0, -3, 75, 8, 'brass') +
    p.ring(0, 0, 5, 61, night, amber) +
    repeat(12, (i) => {
      const a = (i * Math.PI) / 6,
        x = Math.cos(a),
        y = Math.sin(a);
      return (
        p.wire(
          [
            [0, 0, 6],
            [x * 63, y * 63, 6],
          ],
          i % 2 ? dim : ice,
          i % 2 ? 1.6 : 4,
        ) + p.disc(68 * x, 68 * y, 5, 6, 6, 'teal')
      );
    }) +
    p.disc(0, 0, 5, 26, 10, 'teal') +
    p.disc(0, 0, 15, 21, 6, 'brass') +
    p.disc(0, 0, 21, 14, 24, 'teal') +
    p.disc(0, 0, 45, 17, 5, 'cyan') +
    p.disc(0, 0, 50, 8, 7, 'brass') +
    p.wire(
      [
        [0, 0, 56],
        [0, 0, 75],
      ],
      paper,
      2,
    );
  return (
    s +
    line(
      [
        [435, 50],
        [468, 26],
        [539, 26],
      ],
      paper,
    ) +
    label(592, 33, 'Mneme', paper, 23)
  );
}

function locks() {
  let s = sky(720, 116) + giant(591, 61, 39);
  // Sezione longitudinale del canale. La saracinesca divide il bacino dalle terrazze.
  s +=
    trace(
      'M0 124L64 90 116 118 188 52 238 92 273 71 391 125 481 77 512 108 574 89 612 118 682 78 720 105V196H0Z',
      '#695935',
      '#231f16',
    ) +
    trace(
      'M0 153L107 103 154 131 212 99 319 164 380 125 475 162 521 135 581 156 664 117 720 131V195H0Z',
      dim,
      ink,
    );
  const p = plane(190, 154, 0.8),
    q = plane(551, 155, 0.67);
  s +=
    p.base(190, 134, 'teal', 0) +
    repeat(18, (i) => {
      const [x, y] = p.at(-88 + ((i * 29) % 132), -51 + ((i * 41) % 103));
      return line(
        [
          [x - 7, y],
          [x + 7, y],
        ],
        rim,
      );
    });
  // Terrazze di coltura. La scala verticale segna il salto fra i due serbatoi.
  s += q.base(214, 157, 'wood', 0) + q.box(-96, -58, 0, 167, 107, 12, 'plate');
  for (let i = 0; i < 3; i++) {
    s +=
      q.box(-82 + i * 41, -49, 12, 32, 89, 6, 'teal') +
      repeat(7, (j) =>
        q.wire(
          [
            [-80 + i * 41, -42 + j * 12, 18],
            [-52 + i * 41, -42 + j * 12, 18],
          ],
          ice,
          1,
        ),
      );
  }
  s += cupola(q, 51, -19, 12, 16, true) + cupola(q, 51, 23, 12, 11, true);
  s += repeat(5, (i) => rect(239 + 49 * i, 140, 11, 53 - (i % 2) * 4, bronze, dim));
  s +=
    trace('M182 129H425L503 157V169L425 141H182Z', copper, bronze, 1.6) +
    trace('M182 129L208 116H451L529 144 503 157 425 129Z', ice, sea, 1.4) +
    trace('M222 123H439L511 149', ice, 'none', 1.5);
  s +=
    spire(p, 3, -47, 0, 57, true) +
    spire(p, 51, 32, 0, 88) +
    trace('M215 66H309V77H215Z', amber, bronze, 1.5) +
    trace('M251 77V87M278 77V87M241 87H288V110H241Z', amber, ink, 2) +
    repeat(4, (i) => trace(`M245 ${91 + 5 * i}H284`, dim)) +
    trace('M343 90H403L396 84M403 90L396 96', paper, 'none', 1.6);
  return (
    s +
    label(99, 47, t('Bacino', 'Reservoir'), ice, 20) +
    label(363, 216, t('Apertura · giorno 13', 'Opening · day 13'), paper, 22) +
    label(634, 222, t('Serre', 'Glasshouses'), amber, 19)
  );
}

function racks() {
  // Due diari diversi producono la stessa lettura del contatore.
  const p = plane(116, 176, 0.85);
  let s = p.base(119, 109, 'plate', 0);
  for (const [x, y, h] of [
    [-33, -25, 9],
    [18, -22, 8],
    [-1, 27, 6],
  ]) {
    s +=
      p.disc(x, y, 0, 19, 6, 'teal') +
      p.disc(x, y, 6, 10, 14 * h, 'teal') +
      repeat(h, (i) => p.disc(x, y, 10 + 14 * i, 18, 6, i % 3 ? 'wood' : 'brass')) +
      p.disc(x, y, 10 + 14 * h, 9, 4, 'cyan');
  }
  for (const [index, day] of [8, 23].entries()) {
    const top = 30 + index * 109;
    s += label(353, top + 9, t('Giorno ', 'Day ') + day, ice, 19);
    s += repeat(30, (i) => {
      const x = 236 + (i % 10) * 24,
        y = top + 20 + Math.floor(i / 10) * 21;
      return (
        rect(x, y, 20, 16, i + 1 === day ? ice : '#201d14', i + 1 === day ? ice : dim) +
        (i + 1 === day ? dot(x + 10, y + 8, 4, ink) : '')
      );
    });
    s += line(
      [
        [478, top + 49],
        [502, top + 49],
        [555, 125],
      ],
      copper,
      2,
    );
  }
  return (
    s +
    link(555, 581, 125, amber) +
    plate(591, 82, 88, 86, copper, bronze) +
    label(635, 142, '1', paper, 49) +
    label(636, 196, t('Totale', 'Total'), amber, 20)
  );
}

function cabin() {
  let s = sky(720, 165) + giant(366, 74, 57);
  s += trace('M0 148Q355 65 720 148V252H0Z', rim, night) + trace('M0 153Q355 70 720 153', ice);
  for (const x of [20, 700, 239, 481])
    s += line(
      [
        [x, 16],
        [x + (x < 360 ? -18 : 18), 145],
      ],
      dim,
      4,
    );
  s += trace('M0 50Q360-26 720 50M0 56Q360-20 720 56', copper, 'none', 1.8);
  // Pannello di ricezione comune, due regolazioni indipendenti.
  s +=
    line(
      [
        [146, 142],
        [360, 166],
        [574, 142],
      ],
      copper,
      4,
    ) +
    plate(292, 114, 136, 68, amber, ink) +
    label(360, 141, t('Pioggia', 'Rain'), paper, 21) +
    label(360, 169, '1', ice, 24);
  for (const [i, name] of ['Nyx', 'Kade'].entries()) {
    const x = i ? 560 : 160,
      y = 181,
      c = i ? amber : ice,
      k = i ? 1 : -1;
    const p = plane(x, y, 0.82);
    s +=
      p.box(-65, -42, -23, 130, 84, 21, i ? 'wood' : 'teal') +
      p.box(-65, -42, -2, 130, 84, 5, 'plate') +
      repeat(6, (j) => p.box(14 + j * 6, 5, 4, 4, 20, 3, j % 2 ? 'wood' : 'cyan'));
    s += plate(x - 46, 103, 92, 55, c, ink) + label(x, 137, i ? '1%' : '50%', c, 24);
    s += repeat(9, (j) => dot(x - 35 + 9 * j, 149, 1.3, c));
    // L'operatore è visto di spalle, rivolto al proprio indicatore.
    s += group(
      `translate(${x + 69 * k} 177) scale(${k} 1)`,
      trace(
        'M-54 8L-26-4-16-30-8-35H15L27-23 37 10V36H-15L-16 7-44 17Z',
        c,
        i ? bronze : sea,
        1.7,
      ) +
        trace('M-16-6L-5-21M20-12L32 10M-16 8V28M-30-2L-25 10', c, 'none', 1.2) +
        trace(
          'M-17-40L-13-57 3-66 16-61 20-44 10-29-8-29Z',
          paper,
          i ? '#6a5538' : '#1c3135',
          1.6,
        ) +
        trace('M-17-42Q-9-66 16-55M-6-29L9-35 16-49M-14-26L11-24', c, 'none', 1.6) +
        dot(8, -44, 7, c) +
        dot(8, -44, 4, ink) +
        trace('M6-39Q1-31-18-32', paper, 'none', 1.9) +
        plate(-15, 1, 55, 43, c, ink) +
        trace('M-5 10H30M-5 17H30M-5 24H30', dim),
    );
    s += label(x - 22 * k, 77, name, c, 23);
  }
  return s;
}

function reader() {
  const word = archiveCode(archiveDay);
  let s = plate(32, 29, 655, 188, copper, '#211d15', 13) + rect(56, 83, 432, 81, ink, dim);
  for (const x of [48, 671])
    for (const y of [48, 197])
      s +=
        dot(x, y, 4, copper) +
        line(
          [
            [x - 2, y + 2],
            [x + 2, y - 2],
          ],
          ink,
        );
  for (let i = 0; i < word.length; i++) {
    const x = 103 + 85 * i,
      on = word[i] === '1',
      c = on ? ice : dim;
    s +=
      label(x, 65, String(2 ** (4 - i)), c, 22) +
      rect(x - 34, 90, 68, 67, on ? sea : ink, c) +
      oval(x, 123, 22, 22, ink, c, 1.5) +
      oval(x, 123, 15, 15, on ? ice : '#241e13', c) +
      label(x, 196, word[i], on ? ice : paper, 23);
  }
  return (
    s +
    link(496, 527, 123, amber) +
    plate(537, 81, 116, 85, amber, bronze) +
    label(595, 109, t('Giorno', 'Day'), paper, 19) +
    label(595, 148, String(archiveDay), paper, 37)
  );
}

export const chronicle = {
  mneme: figure(
    t(
      'Tre collegamenti salgono da Nereide-7, Vesper-3 e Helion-9 all’anello orbitale di Mneme.',
      'Three links run from Nereide-7, Vesper-3 and Helion-9 to the orbital ring of Mneme.',
    ),
    t(
      'La rete di Eidra. Ogni stazione dispone di un turno di trasmissione. Dall’ora di arrivo l’archivio riconosce il mittente, anche se il bollettino contiene una sola cifra.',
      'The Eidra network. Each station has its own time slot. The archive can identify the sender from the time of arrival even when the report consists of a single digit.',
    ),
    orbit,
  ),
  chiuse: figure(
    t(
      'L’acqua del bacino raggiunge le serre attraverso la chiusa di Helion-9, aperta il giorno 13.',
      'Water runs from the reservoir to the glasshouses through the gate at Helion-9, opened on day 13.',
    ),
    t(
      'Il canale di Helion-9. Il custode doveva attendere la fine del primo giorno di pioggia del mese. Per giudicare l’apertura del 13 occorre dunque conoscere il tempo dei primi dodici giorni.',
      'The Helion-9 canal. The keeper had to wait until the end of the first rainy day of the month. To judge the opening on the thirteenth one needs the weather for the first twelve days.',
    ),
    locks,
  ),
  sommario: figure(
    t(
      'Due mesi con un’unica pioggia, l’8 oppure il 23, danno lo stesso totale.',
      'Two months with a single shower, on the eighth or the twenty-third, give the same total.',
    ),
    t(
      'Nei depositi di Mneme ogni registro si legge per righe, da sinistra a destra. Nel primo caso l’apertura era consentita, nel secondo era prematura. Il sommario dei due mesi è identico.',
      'Read each record in the vaults of Mneme from left to right, one row at a time. In the first case the keeper was entitled to open the gate. In the second the opening came too early. The summaries are identical.',
    ),
    racks,
  ),
  cabina: figure(
    t(
      'Nyx e Kade ricevono lo stesso uno, dopo aver assegnato alla pioggia probabilità diverse.',
      'Nyx and Kade receive the same one after assigning different probabilities to rain.',
    ),
    t(
      'La sala di guardia di Helion-9. I quadranti laterali riportano le previsioni depositate prima dell’osservazione. Al centro si legge l’esito che permette di confrontarle.',
      'The watch room at Helion-9. The outer displays show the forecasts filed before the observation. The central panel records the outcome used to compare them.',
    ),
    cabin,
  ),
  nastro: figure(
    t(
      'Le lampade accese del lettore valgono otto, due e uno. La somma indica undici giorni trascorsi.',
      'The lit lamps on the reader have weights eight, two and one. Their sum gives eleven elapsed days.',
    ),
    t(
      'Il datario della chiusa numerava le giornate a partire da zero. Alle undici giornate già trascorse va aggiunta quella in corso. Il dodicesimo giorno porta perciò il numero binario 01011.',
      'The gate register numbered days from zero. Add the current day to the eleven that have elapsed. The twelfth day is therefore recorded as 01011 in binary.',
    ),
    reader,
  ),
};
