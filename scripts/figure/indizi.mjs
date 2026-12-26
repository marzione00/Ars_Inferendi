// Diagrammi piani. Il calcolo è condiviso con i simulatori.
import {
  ice,
  amber,
  ink,
  paper,
  sea,
  bronze,
  dim,
  line,
  oval,
  repeat,
  rect,
  label,
  link,
  figure,
  t,
} from './incisione.mjs';
import { bench, camera, inquiry, relayChannel, threshold } from '../../assets/inferenza/calcoli.js';
import { trace } from './eidra.mjs';

const fmt = (x, k = 3) => x.toLocaleString(t('it-IT', 'en-GB'), { maximumFractionDigits: k });
const test = bench(80);
const channel = relayChannel(0.2);

function panel(x, y, name, blue) {
  const edge = blue ? ice : amber;
  return rect(x - 65, y - 24, 130, 48, blue ? sea : bronze, edge) + label(x, y + 7, name, edge, 21);
}

function mosaic() {
  const cell = (x, y, i) => {
    const dry = i < test.dry;
    const active = dry ? i < test.falseHits : i - test.dry < test.hits;
    const c = dry ? amber : ice;
    return (
      rect(x, y, 22, 15, active ? c : ink, c) +
      (active ? trace(`M${x + 6} ${y + 7.5}h10m-5 -5v10`, ink, 'none', 2) : '')
    );
  };
  return (
    repeat(100, (i) => cell(61 + (i % 10) * 27, 28 + Math.floor(i / 10) * 19, i)) +
    label(35, 108, 'A', amber, 20) +
    label(35, 207, 'B', ice, 20) +
    link(347, 407, 125) +
    repeat(14, (i) => cell(432 + (i % 8) * 29, i < 8 ? 71 : 159, i < 8 ? i : 80 + i - 8)) +
    label(543, 53, '8 / 14', amber, 21) +
    label(543, 205, '6 / 14', ice, 21)
  );
}

function tree() {
  return (
    panel(93, 126, '100', false) +
    trace('M158 126H198V64H245M198 126V188H245', dim, 'none', 2) +
    panel(310, 64, 'A · 80', false) +
    panel(310, 188, 'B · 20', true) +
    link(383, 547, 64, amber) +
    link(383, 547, 188, ice) +
    label(464, 46, '× 10%', amber, 21) +
    label(464, 170, '× 30%', ice, 21) +
    panel(616, 64, '8', false) +
    panel(616, 188, '6', true)
  );
}

function crossing() {
  const point = (a, b) => [75 + 550 * a, 197 - 500 * b];
  return (
    trace('M75 26V197H625', dim, 'none', 2) +
    line([point(0, 0), point(1, 0.1)], amber, 3) +
    line([point(0, 0.3), point(1, 0)], ice, 3) +
    line([point(0.75, 0.075), point(0.75, 0)], paper, 1.5, 'stroke-dasharray="4 4"') +
    oval(...point(0.75, 0.075), 6, 6, paper) +
    label(75, 225, '0%', paper, 18) +
    label(487.5, 225, '75%', paper, 18) +
    label(625, 225, '100%', paper, 18) +
    label(271, 228, 'P(A)', paper, 19) +
    label(40, 54, '30%', ice, 18) +
    label(660, 151, '10%', amber, 18) +
    label(221, 49, 'P(B ∩ R)', ice, 21) +
    label(568, 112, 'P(A ∩ R)', amber, 21)
  );
}

function odds() {
  const unit = 207,
    left = 152;
  const x = (b) => left + unit * b;
  const b = Math.log2(4 / 3);
  return (
    label(359, 39, 'log₂ [ P(A) / P(B) ]', paper, 21) +
    line(
      [
        [46, 155],
        [673, 155],
      ],
      dim,
      2,
    ) +
    repeat(
      3,
      (i) => trace(`M${x(i)} 147v16`, paper, 'none', 2) + label(x(i), 188, String(i), paper, 20),
    ) +
    line(
      [
        [x(b), 82],
        [x(2), 82],
        [x(2), 155],
      ],
      amber,
      2,
    ) +
    trace(`M${x(b) + 10} 75l-10 7 10 7`, amber, 'none', 2) +
    line(
      [
        [x(b), 82],
        [x(b), 155],
      ],
      ice,
      2,
    ) +
    oval(x(b), 155, 6, 6, ice) +
    oval(x(2), 155, 6, 6, amber) +
    label(402, 70, '−log₂ 3', amber, 18) +
    label(x(b) + 34, 126, fmt(b), ice, 20) +
    label(80, 224, 'B', ice, 21) +
    label(631, 224, 'A', amber, 21)
  );
}
function profile() {
  return [channel.initial, channel.on.remaining, channel.off.remaining, channel.residual]
    .map((v, i) => {
      const y = 40 + i * 56,
        c = i === 1 ? amber : ice;
      return (
        label(87, y + 6, ['H(X)', 'H(X ∣ R)', 'H(X ∣ R̄)', 'H(X ∣ Y)'][i], paper, 19) +
        rect(171, y - 12, 382, 24, ink, dim) +
        rect(171, y - 12, 382 * v, 24, i === 1 ? bronze : sea, c) +
        label(627, y + 7, fmt(v, 4), c, 20)
      );
    })
    .join('');
}
function timeline() {
  const row = (y, d) => {
    let s = label(75, y + 6, 'D = ' + d, paper, 20);
    s += repeat(15, (i) => {
      const x = 150 + i * 35,
        wet = i + 1 === d;
      return (
        rect(x, y - 17, 30, 34, wet ? sea : ink, wet ? ice : dim) +
        label(x + 15, y + 7, i < 11 ? '0' : i === 11 ? '1' : '·', wet ? ice : paper, 21)
      );
    });
    return s;
  };
  return (
    row(76, 6) +
    row(137, 12) +
    row(198, 14) +
    rect(531, 24, 38, 202, 'none', amber) +
    label(550, 46, '12', amber, 19) +
    label(318, 39, t('Undici silenzi', 'Eleven silences'), paper, 19)
  );
}
function histogram() {
  const base = inquiry(12, 'first'),
    other = inquiry(12, 'image');
  return [base, other]
    .map(({ distribution }, i) => {
      const x = 45 + 338 * i;
      return (
        label(
          x + 145,
          34,
          i ? t('Nastro e immagine', 'Tape and image') : t('Nastro', 'Tape'),
          paper,
          20,
        ) +
        repeat(30, (j) => {
          const h = 430 * distribution[j];
          return rect(x + 10 * j, 198 - h, 7, h, j < 12 ? sea : bronze, j < 12 ? ice : amber);
        }) +
        line(
          [
            [x, 200],
            [x + 299, 200],
          ],
          dim,
        ) +
        label(x + 5, 226, '1', paper, 17) +
        label(x + 115, 226, '12', ice, 18) +
        label(x + 292, 226, '30', paper, 17) +
        label(x + 202, 93, fmt(100 * distribution[11], 2) + '%', ice, 20)
      );
    })
    .join('');
}
function graph() {
  return (
    panel(108, 105, t('Tempo', 'Weather'), true) +
    panel(359, 105, t('Ombrello', 'Umbrella'), false) +
    panel(612, 105, t('Segnale', 'Signal'), true) +
    link(180, 281, 105, amber) +
    link(434, 536, 105, amber) +
    trace('M613 139V169H105L115 163M105 169L115 175', ice, 'none', 2) +
    label(360, 46, t('Generazione', 'Generation'), amber, 21) +
    label(360, 206, t('Inferenza', 'Inference'), ice, 21)
  );
}
function paths() {
  const { rain, dry } = camera(0.1);
  return [rain, dry]
    .map((v, i) => {
      const y = i ? 177 : 70;
      const c = i ? amber : ice;
      return (
        label(85, y + 6, i ? t('Sole', 'Sun') : t('Pioggia', 'Rain'), c, 21) +
        rect(154, y - 24, 143, 48, ink, c) +
        label(225, y + 6, fmt(i ? 0.1 : 0.8) + ' × ' + fmt(0.9), paper, 20) +
        label(322, y + 7, '+', paper, 24) +
        rect(348, y - 24, 145, 48, ink, c) +
        label(420, y + 6, fmt(i ? 0.9 : 0.2) + ' × ' + fmt(0.1), paper, 20) +
        link(508, 552, y, c) +
        panel(627, y, fmt(v), !i)
      );
    })
    .join('');
}
function density() {
  return [
    [0, 0],
    [2, 1],
    [8, 4],
  ]
    .map(([k, f], i) => {
      const x = 57 + i * 226;
      const { density, prediction } = threshold(k, f);
      const points = Array.from({ length: 81 }, (_, j) => [x + j * 2, j / 80]);
      return (
        label(x + 80, 37, i ? k + ' / ' + (k + f) : 'n = 0', paper, 19) +
        line(
          [
            [x, 53],
            [x, 185],
            [x + 160, 185],
          ],
          dim,
          1.5,
        ) +
        line(
          points.map(([a, p]) => [a, 185 - 39 * density(p)]),
          ice,
          2.4,
        ) +
        line(
          [
            [x + 160 * prediction, 53],
            [x + 160 * prediction, 185],
          ],
          amber,
          1.8,
          'stroke-dasharray="5 6"',
        ) +
        label(x + 80, 218, fmt(prediction), amber, 19)
      );
    })
    .join('');
}

export const evidencePlates = {
  mosaic: figure(
    t(
      'Cento prove ridotte a quattordici scatti, otto nella serie asciutta e sei sotto la pioggia.',
      'A hundred trials reduced to fourteen signals, eight dry and six rainy.',
    ),
    t(
      'Ogni quadratino è una prova. Il segno più distingue gli scatti. Passando dal gruppo A all’insieme dei segni più si conserva il numeratore otto, mentre il denominatore scende da ottanta a quattordici.',
      'Each square is a trial. A plus sign marks a signal. Moving from group A to the set of plus signs preserves the numerator eight while the denominator drops from eighty to fourteen.',
    ),
    mosaic,
  ),
  tree: figure(
    t(
      'Dal totale di cento prove si passa a ottanta e venti casi, quindi a otto e sei scatti.',
      'A hundred trials divide into eighty and twenty, then give eight and six signals.',
    ),
    t(
      'I primi rami descrivono il tempo stabilito dal tecnico. I secondi esprimono la risposta del relè. La somma dei due risultati è il numero di schede fra le quali si sceglie dopo avere osservato lo scatto.',
      'The first branches describe the weather set by the technician. The next ones describe the relay response. Their two contributions add to the number of records available once a signal has been observed.',
    ),
    tree,
  ),
  crossing: figure(
    t(
      'Le probabilità congiunte dei due tipi di scatto coincidono per una quota asciutta del 75 per cento.',
      'The joint probabilities of the two kinds of signal agree at a dry share of 75 per cent.',
    ),
    t(
      'L’ascissa è la frazione di prove asciutte. Le altezze danno la quota dell’intero campione che produce ciascun tipo di scatto. All’incrocio entrambe valgono 7,5 per cento.',
      'The horizontal axis gives the fraction of dry trials. The heights are the fractions of all trials that produce each kind of signal. At the intersection both are 7.5 per cent.',
    ),
    crossing,
  ),
  odds: figure(
    t(
      'Un punto si sposta da due a 0,415 bit restando a destra dello zero.',
      'The point moves from two bits to 0.415 bits and stays to the right of zero.',
    ),
    t(
      'Lo zero indica la parità. A sinistra prevale la pioggia, a destra l’asciutto. Lo scatto sposta il punto verso la pioggia di log₂ 3 bit, qualunque sia la posizione di partenza.',
      'Zero marks equal odds. Rain is favoured on the left and dry conditions on the right. A signal moves the point towards rain by log₂ 3 bits wherever it starts.',
    ),
    odds,
  ),
  profile: figure(
    t(
      'L’incertezza cresce dopo uno scatto, mentre la media sulle due possibili letture diminuisce.',
      'Uncertainty rises after a signal but falls on average across both readings.',
    ),
    t(
      'Ogni cornice misura un bit. La seconda barra riguarda uno scatto, la terza un silenzio. Per ottenere la quarta si pesano le due lunghezze secondo le rispettive frequenze, 14 e 86 su cento.',
      'Each frame spans one bit. The second bar is for a signal and the third for silence. To obtain the fourth, weight these two lengths by their frequencies, 14 and 86 in a hundred.',
    ),
    profile,
  ),
  timeline: figure(
    t(
      'Tre date di pioggia e la medesima sequenza di undici silenzi seguiti da uno scatto.',
      'Three dates of rain and the same eleven silences followed by a signal.',
    ),
    t(
      'La casella azzurra indica il giorno della pioggia nell’ipotesi considerata. Le cifre descrivono i contatti del relè. Dopo il primo scatto il nastro si arresta. I punti indicano letture che mancano.',
      'Blue marks the rainy day in each hypothesis. The digits record the relay’s response. The tape stops at the first signal. Dots denote missing readings.',
    ),
    timeline,
  ),
  histogram: figure(
    t(
      'Due distribuzioni sui trenta giorni. La probabilità del dodicesimo passa dal 10,15 al 31,71 per cento.',
      'Two distributions over thirty days. Day twelve rises from 10.15 to 31.71 per cent.',
    ),
    t(
      'Ogni barra corrisponde a una data. La scala verticale è comune. Per il Consiglio conta la somma delle prime dodici barre, in azzurro. Il picco indica invece la singola data più probabile.',
      'Each bar is one date. The vertical scale is shared. The Council needs the sum of the first twelve blue bars. The peak identifies the single most probable date.',
    ),
    histogram,
  ),
  graph: figure(
    t(
      'Tempo, ombrello e segnale formano una catena. Il calcolo a ritroso va dal segnale al tempo.',
      'Weather, umbrella and signal form a chain. Inference goes from the signal back to the weather.',
    ),
    t(
      'Le frecce ocra specificano come si genera l’osservazione. La freccia di ritorno indica il verso del calcolo che sfrutta la lettura già ricevuta.',
      'Ochre arrows specify how an observation is generated. The return arrow indicates the direction of the calculation that uses the observed reading.',
    ),
    graph,
  ),
  paths: figure(
    t(
      'In caso di pioggia i due contributi valgono 0,72 e 0,02. Con il sole valgono 0,09 e 0,09.',
      'In rain the two contributions are 0.72 and 0.02. In sunshine they are 0.09 and 0.09.',
    ),
    t(
      'Il primo prodotto conta gli ombrelli presenti e riconosciuti, il secondo i falsi riconoscimenti. Per ogni stato del tempo la somma dà la probabilità di una segnalazione positiva.',
      'The first product counts umbrellas present and recognised, the second false detections. In each weather state their sum gives the probability of a positive reading.',
    ),
    paths,
  ),
  density: figure(
    t(
      'La densità uniforme si concentra dopo due successi su tre e poi dopo otto su dodici.',
      'The uniform density becomes more concentrated after two successes in three and eight in twelve.',
    ),
    t(
      'In ogni riquadro p va da zero a uno e l’area sotto la curva vale uno. Il tratteggio segna la probabilità prevista per il prossimo successo. La frequenza osservata è identica nelle ultime due prove, la precisione della stima cambia.',
      'In each panel p runs from zero to one and the area under the curve equals one. The dashed line marks the predicted probability of success. The last two samples have the same frequency and different precision.',
    ),
    density,
  ),
};
