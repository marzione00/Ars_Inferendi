import {
  plane,
  ice,
  amber,
  paper,
  ink,
  copper,
  sea,
  bronze,
  dim,
  t,
  line,
  oval,
  repeat,
  rect,
  label,
  scale,
  node,
  link,
  tape,
  signal,
  wheel,
  figure,
} from './incisione.mjs';
function biscuits() {
  return [8, 6]
    .map((n, i) => {
      const x = 184 + 354 * i,
        p = plane(x, 126, 1.08);
      return (
        p.base(198, 100, 'wood', 0) +
        repeat(n, (j) => {
          const a = -66 + 44 * (j % 4),
            b = -22 + 44 * Math.floor(j / 4);
          return (
            p.disc(a, b, 0, 15, 7, i ? 'brass' : 'teal') +
            p.wire(
              [
                [-13, -7],
                [-5, 2],
                [0, -4],
                [4, 5],
                [12, 7],
              ].map(([u, v]) => [a + u, b + v, 8]),
              ink,
              2.4,
            ) +
            repeat(3, (k) => p.ring(a - 6 + k * 6, b - 9, 8, 1.3, ink, ink))
          );
        }) +
        label(x, 38, i ? 'B' : 'A', i ? amber : ice, 25) +
        label(x, 227, n + ' / 14', paper, 21)
      );
    })
    .join('');
}
function beacon() {
  const p = plane(111, 157, 0.93);
  return (
    p.base(100, 100) +
    p.disc(0, 0, 0, 30, 9, 'brass') +
    p.disc(0, 0, 9, 23, 56, 'teal') +
    p.disc(0, 0, 65, 33, 7, 'brass') +
    p.disc(0, 0, 72, 17, 31, 'sun') +
    repeat(4, (i) => p.disc(i % 2 ? -15 : 15, i < 2 ? -15 : 15, 72, 2, 34, 'wood')) +
    p.disc(0, 0, 106, 26, 6, 'brass') +
    p.disc(0, 0, 112, 7, 9, 'sun') +
    repeat(3, (i) =>
      line(
        [
          [149, 72],
          [189, 49 + i * 23],
        ],
        amber,
      ),
    ) +
    tape(209, 124, Array.from('010101010101'), 39, (i) => i % 2) +
    line(
      [
        [209, 95],
        ...Array.from({ length: 12 }, (_, i) => [
          [209 + i * 39, i % 2 ? 54 : 95],
          [248 + i * 39, i % 2 ? 54 : 95],
        ]).flat(),
      ],
      ice,
      2.4,
    ) +
    scale(209, 195, 468, 12)
  );
}
function repetition() {
  const stages = [[1], [1, 1, 1], [1, 0, 1], [1]];
  return (
    stages
      .map((a, j) => {
        const x = 80 + 187 * j,
          p = plane(x, 124);
        return (
          p.base(a.length * 39 + 25, 68) +
          a
            .map((v, k) => {
              const u = (k - (a.length - 1) / 2) * 38;
              return (
                p.box(u - 15, -16, 0, 30, 32, 31, v ? 'teal' : 'brass') +
                p.mark(u, 0, 32, v, paper, 22, 'top')
              );
            })
            .join('') +
          label(x, 206, a.join(' '), j === 2 ? amber : ice, 22) +
          (j < 3 ? link(x + 70, x + 110, 115) : '')
        );
      })
      .join('') + label(454, 36, t('Inversione', 'Flip'), amber, 19)
  );
}
function cases() {
  const p = plane(151, 136, 1.04);
  return (
    p.base(143, 90) +
    repeat(2, (j) => {
      const a = j * 65 - 60;
      return (
        p.box(a, -23, 0, 54, 46, 46, 'wood') +
        p.box(a + 19, -23, 0, 14, 46, 47, 'brass') +
        p.mark(a + 26, 24, 21, j + 1, paper, 17)
      );
    }) +
    scale(310, 177, 349, 7) +
    repeat(8, (j) => label(310 + (j * 349) / 7, 202, j, paper, 17)) +
    rect(310, 54, (349 * 2) / 7, 20, sea, ice) +
    rect(310, 109, (349 * 6) / 7, 20, bronze, amber) +
    label(491, 46, t('Previsione · 2 min', 'Prediction · 2 min'), ice, 19) +
    label(491, 157, t('Osservazione · 6 min', 'Observation · 6 min'), amber, 19)
  );
}
function fruit() {
  return (
    repeat(8, (i) => {
      const x = 74 + i * 82,
        pear = [3, 5, 6, 7].includes(i),
        y = 135 - i * 2;
      const c = pear ? amber : ice;
      return (
        oval(x, 164, 29, 6, ink, dim) +
        (pear
          ? `<path d="M${x} ${y - 38} c-15 0 -12 22 -21 33 c-22 33 60 41 43 2 c-10 -16 -8 -35 -22 -35Z" fill="${bronze}" stroke="${amber}" stroke-width="2"/>`
          : oval(x, y, 25, 24, sea, ice, 2)) +
        line(
          [
            [x - 1, y - (pear ? 34 : 22)],
            [x + 5, y - 49],
          ],
          c,
          3,
        ) +
        oval(x + 11, y - 44, 10, 4, sea, ice) +
        line(
          [
            [x - 14, y - 6],
            [x - 17, y + 2],
            [x - 13, y + 10],
          ],
          c,
          1.4,
        ) +
        label(x, 207, i + 4, c)
      );
    }) +
    line(
      [
        [278, 43],
        [278, 220],
      ],
      amber,
      2,
      'stroke-dasharray="4 5"',
    ) +
    label(157, 49, '≤ 6 cm', paper) +
    label(481, 49, '> 6 cm', paper)
  );
}
function relay() {
  return ['x', 'h', 'q']
    .map((s, i) => {
      const x = 120 + 240 * i,
        p = plane(x, 132);
      return (
        p.base(117, 91) +
        p.box(-40, -31, 0, 80, 62, 18, 'teal') +
        (i === 0
          ? repeat(4, (j) => p.box(-33 + j * 17, -25, 19, 13, 50, 5, 'cyan'))
          : i === 1
            ? wheel(p, 0, 0, 19, 33, 0.7)
            : signal(p, 0, 0, 19) +
              p.disc(0, 0, 36, 17, 38, 'sun') +
              p.disc(0, 0, 74, 20, 6, 'brass')) +
        label(x, 220, s, ice, 24) +
        (i < 2 ? link(x + 83, x + 154, 116) + label(x + 120, 95, i ? 'v' : 'w', amber) : '')
      );
    })
    .join('');
}
function continuations() {
  return (
    tape(58, 54, ['del', 'vicino'], 120) +
    link(331, 433, 78) +
    tape(58, 146, ['cane', 'del', 'vicino'], 87, (i) => i === 0) +
    link(331, 433, 170) +
    label(549, 83, '1 / 4  ·  2 bit', paper, 25) +
    label(549, 176, '1 / 2  ·  1 bit', ice, 25)
  );
}
function switches() {
  return repeat(4, (i) => {
    const p = plane(100 + 173 * i, 136, 0.92);
    const a = i >> 1,
      b = i % 2;
    return (
      p.base(108, 96) +
      signal(p, 0, -29, 0, a !== b) +
      [a, b]
        .map((on, j) => {
          const x = j * 43 - 22;
          return (
            p.disc(x, 13, 0, 14, 6, 'brass') +
            p.wire(
              [
                [x, 13, 6],
                [x, on ? 0 : 30, on ? 51 : 30],
              ],
              paper,
              4,
            ) +
            p.disc(x, on ? 0 : 30, on ? 51 : 30, 7, 9, on ? 'cyan' : 'wood')
          );
        })
        .join('') +
      label(100 + 173 * i, 49, a ^ b, a !== b ? ice : amber, 29) +
      label(100 + 173 * i, 215, [a, b].join('   ·   '), paper, 20)
    );
  });
}
function memory() {
  return ['i', 'cani', 'del', 'vicino']
    .map((word, i) => {
      const x = 107 + 167 * i,
        p = plane(x, 137, 0.78);
      return (
        p.base(103, 87) +
        p.box(-36, -20, 0, 72, 40, 28, 'teal') +
        p.mark(0, 21, 14, 'h' + '₁₂₃₄'[i], paper, 17) +
        p.box(-25, -13, 28, 50, 26, 11, i === 1 ? 'sun' : 'brass') +
        label(x, 48, word, i === 1 ? amber : paper) +
        line(
          [
            [x, 60],
            [x, 89],
          ],
          dim,
          2,
        ) +
        label(x, 215, 't = ' + (i + 1), ice, 18) +
        (i < 3 ? link(x + 59, x + 107, 140, ice) : '')
      );
    })
    .join('');
}
function mask() {
  const words = ['i', 'cani', 'del', 'vicino'];
  return words
    .map((w, i) => {
      const y = 70 + i * 43;
      return (
        label(143, y + 7, w, i === 3 ? amber : paper) +
        repeat(4, (j) => {
          const x = 239 + j * 114;
          return (
            (i === 0 ? label(x + 48, 33, words[j], paper, 19) : '') +
            rect(
              x,
              y - 17,
              96,
              34,
              j > i ? ink : i === 3 ? bronze : sea,
              j > i ? dim : i === 3 ? amber : ice,
            ) +
            (j > i ? label(x + 48, y + 7, '×', dim) : node(x + 48, y, i !== 3, 6))
          );
        })
      );
    })
    .join('');
}
function targets() {
  const tokens = ['il', 'cane', 'del', 'vicino', 'abbaia', '.'];
  return (
    tape(44, 40, tokens.slice(0, -1), 127) +
    tape(44, 157, tokens.slice(1), 127, () => true) +
    repeat(5, (j) => {
      const x = 106 + j * 127;
      return (
        line(
          [
            [x, 91],
            [x, 147],
          ],
          copper,
          2,
        ) +
        line(
          [
            [x - 5, 141],
            [x, 147],
            [x + 5, 141],
          ],
          amber,
          2,
        )
      );
    })
  );
}
function storage() {
  const p = plane(359, 143);
  return (
    p.base(118, 95) +
    repeat(5, (i) => p.box(-40, -35, i * 13, 82, 70, 10, 'brass')) +
    label(359, 219, 'W', amber, 23) +
    [2, 6]
      .map((n, i) => {
        const x = 119 + i * 481,
          q = plane(x, 142, 0.9);
        return (
          q.base(123, 89) +
          repeat(2, (j) =>
            repeat(n, (k) => q.box(-50 + 53 * j, -28, k * 14, 45, 56, 11, j ? 'teal' : 'cyan')),
          ) +
          label(x, 217, 'K · V', ice) +
          line(
            [
              [x + (i ? -88 : 88), 129],
              [i ? 452 : 267, 129],
            ],
            dim,
            2,
          )
        );
      })
      .join('')
  );
}
function archives() {
  return repeat(3, (i) => {
    const x = 128 + i * 232,
      p = plane(x, 144, 0.92);
    return (
      p.base(140, 90) +
      repeat(4, (j) => p.box(-51, -25 + 12 * j, 0, 102, 5, 69 - j * 5, i === 1 ? 'cyan' : 'wood')) +
      p.box(-59, 25, 0, 118, 9, 39, i === 1 ? 'teal' : 'brass') +
      p.mark(0, 35, 19, 'F' + (i + 1), paper, 20) +
      (i === 1
        ? label(x, 44, '9:00', ice, 25) +
          line(
            [
              [x, 49],
              [x, 70],
            ],
            ice,
            2,
          )
        : '')
    );
  });
}
export const chapters = {
  biscotti: figure(
    t(
      'Otto biscotti rotti del forno A e sei del forno B.',
      'Eight broken biscuits from oven A and six from B.',
    ),
    t(
      'Una volta esclusi i biscotti interi, la popolazione di riferimento comprende quattordici pezzi. Otto provengono dal forno A.',
      'After excluding intact biscuits the reference population consists of fourteen pieces. Eight came from oven A.',
    ),
    biscuits,
  ),
  faro: figure(
    t(
      'Lampada e dodici segnali alternati, a partire da zero.',
      'Beacon and twelve alternating signals beginning at zero.',
    ),
    t(
      'La successione alternata contiene sei zeri e sei uni. Noto il primo simbolo, la regola di alternanza determina gli undici successivi.',
      'The sequence has six zeros and six ones. Given the first symbol, alternation determines the other eleven.',
    ),
    beacon,
  ),
  ripetizione: figure(
    t(
      'Un bit viene triplicato. Il canale inverte la copia centrale.',
      'A bit is sent three times. The channel flips the middle copy.',
    ),
    t(
      'Le due copie rimaste integre consentono al ricevitore di ricostruire il bit trasmesso mediante il voto di maggioranza.',
      'The two unchanged copies allow the receiver to recover the transmitted bit by majority vote.',
    ),
    repetition,
  ),
  scatole: figure(
    t(
      'Due pacchi, due minuti previsti e sei osservati.',
      'Two packages, two predicted minutes and six observed.',
    ),
    t(
      'Per lo stesso ordine lo scarto fra il tempo previsto e il tempo osservato è di −4 minuti.',
      'For this order the predicted time minus the observed time is −4 minutes.',
    ),
    cases,
  ),
  frutti: figure(
    t(
      'Otto frutti ordinati per lunghezza, con la soglia posta dopo la terza mela.',
      'Eight fruits ordered by length, with the threshold after the third apple.',
    ),
    t(
      'A sinistra della soglia si trovano soltanto mele. Fra i cinque frutti più lunghi resta una mela, distinguibile dalle pere per il profilo e il colore.',
      'Only apples lie on the left. The longer group still contains an apple, distinguished by shape and colour.',
    ),
    fruit,
  ),
  serra: figure(
    t(
      'La fotocellula invia la lettura al neurone nascosto e quindi allo stadio di uscita.',
      'A photocell signals a hidden neuron and then the output stage.',
    ),
    t(
      'Dal sensore all’uscita, i pesi w e v agiscono in successione. Ogni aggiornamento modifica la risposta della rete allo stesso ingresso.',
      'From sensor to output, the weights w and v act in sequence. An update changes the response to the same input.',
    ),
    relay,
  ),
  verbo: figure(
    t(
      'Nel piccolo corpus la probabilità di abbaia cresce da un quarto a un mezzo.',
      'In the small corpus the probability of abbaia rises from a quarter to a half.',
    ),
    t(
      'Fra le continuazioni osservate, la conoscenza del soggetto dimezza le alternative equiprobabili per il verbo «abbaia».',
      'Among observed continuations, knowing the subject halves the equally likely alternatives for the verb “abbaia”.',
    ),
    continuations,
  ),
  interruttori: figure(
    t(
      'Le quattro posizioni delle leve danno le uscite 0, 1, 1 e 0.',
      'The four switch settings give outputs 0, 1, 1 and 0.',
    ),
    t(
      'La spia si accende quando le due leve si trovano in posizioni diverse. Le cifre in basso rappresentano gli ingressi della funzione XOR.',
      'The indicator lights up when the two switches differ. The lower digits are the inputs to XOR.',
    ),
    switches,
  ),
  stati: figure(
    t('Quattro stati consecutivi, uno per parola.', 'Four successive states, one for each word.'),
    t(
      'Lo stato che accompagna la lettura di «vicino» ha ricevuto l’informazione sul plurale attraverso i passaggi intermedi. La sua conservazione dipende dai pesi.',
      'The state at “vicino” receives information about the plural through earlier steps. Retention depends on the weights.',
    ),
    memory,
  ),
  maschera: figure(
    t(
      'Matrice triangolare. Ogni riga ha accesso alle colonne precedenti e alla propria.',
      'Triangular matrix. Each row has access to previous columns and its own.',
    ),
    t(
      'Visibilità causale per quattro posizioni. Le croci escludono le parole future. I punti indicano collegamenti ammessi, indipendentemente dal peso assegnato.',
      'Causal visibility over four positions. Crosses exclude future words. Dots denote permitted connections regardless of weight.',
    ),
    mask,
  ),
  bersagli: figure(
    t(
      'Due righe di parole sfalsate di una posizione, inclusa la punteggiatura.',
      'Two rows of words offset by one position, including punctuation.',
    ),
    t(
      'Ciascuna colonna associa l’ultima parola disponibile al simbolo da prevedere. Il punto finale è a sua volta un bersaglio.',
      'Each column pairs the last available word with the symbol to predict. The final full stop is itself a target.',
    ),
    targets,
  ),
  memoria: figure(
    t(
      'Due coppie di pile K e V diverse condividono gli stessi pesi W.',
      'Two different pairs of K and V stacks share weights W.',
    ),
    t(
      'A parità di modello, i pesi centrali restano gli stessi. Il numero di coppie chiave-valore cresce con la lunghezza di ciascun contesto.',
      'For a fixed model, the central weights stay unchanged. The number of key–value pairs grows with each context.',
    ),
    storage,
  ),
  schedario: figure(
    t(
      'La seconda scheda della biblioteca Faro indica le nove.',
      'The second card at Faro library gives nine o’clock.',
    ),
    t(
      'Nell’archivio della biblioteca la scheda F2 documenta l’apertura del martedì. La medesima scheda non permette di stabilire l’orario della domenica.',
      'Library record F2 documents Tuesday opening. The same record leaves Sunday hours undetermined.',
    ),
    archives,
  ),
};
