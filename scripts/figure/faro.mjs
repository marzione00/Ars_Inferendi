// Figure del quarto capitolo. Parole, controlli e probabilità sono quelli del testo.
// Le posizioni sorvegliate si ricavano dai pesi binari, come nella spiegazione.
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
  link,
  node,
  tape,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';
const rust = '#d19573',
  ember = '#513121';
const decimal = (value) => t(value.replace('.', ','), value);
const cell = (x, y, w, h, value, fill, edge, size = 21) =>
  rect(x, y, w, h, fill, edge) + label(x + w / 2, y + h / 2 + size * 0.34, value, edge, size);

// La lettera a è formata da punto e linea, la u da due punti e linea.
function letters() {
  const words = [
    [118, 'bay', '.-', t('Ho comprato', 'I have bought'), ice, sea],
    [478, 'buy', '..-', t('Compra', 'Buy'), amber, bronze],
  ];
  const sign = (kind, x, y, c, fill) =>
    kind === '.' ? oval(x + 9, y, 9, 9, fill, c, 2) : rect(x, y - 9, 58, 18, fill, c);
  return (
    words
      .map(([left, word, code, meaning, c, fill], j) => {
        const width = code.length === 2 ? 98 : 138;
        let x = left + 62 - width / 2;
        return (
          Array.from(word)
            .map((letter, i) =>
              cell(
                left - 7 + 47 * i,
                31,
                43,
                48,
                letter,
                i === 1 ? fill : ink,
                i === 1 ? c : dim,
                26,
              ),
            )
            .join('') +
          line(
            [
              [left + 62, 81],
              [left + 62, 107],
            ],
            c,
            1.4,
            dash,
          ) +
          Array.from(code)
            .map((kind, i) => {
              const extra = j === 1 && i === 0;
              const s = sign(kind, x, 131, extra ? rust : c, extra ? ember : fill);
              x += (kind === '.' ? 18 : 58) + 22;
              return s;
            })
            .join('') +
          label(left + 62, 205, meaning, c, 21)
        );
      })
      .join('') + link(312, 398, 131)
  );
}

// Il controllo rende pari gli uni alla partenza. All'arrivo ne restano tre.
function parity() {
  const rows = [
    ['01010011', t('Partenza', 'Sent'), 4, t('pari', 'even'), ice],
    ['00010011', t('Arrivo', 'Received'), 3, t('dispari', 'odd'), rust],
  ];
  return (
    rows
      .map(([word, name, ones, verdict, c], j) => {
        const y = 43 + 91 * j;
        return (
          label(77, y + 33, name, c, 20) +
          Array.from(word)
            .map((digit, i) => {
              const wrong = j === 1 && i === 1,
                check = i === 7;
              return cell(
                145 + 48 * i + (check ? 14 : 0),
                y,
                44,
                50,
                digit,
                wrong ? ember : check ? bronze : sea,
                wrong ? rust : check ? amber : ice,
                23,
              );
            })
            .join('') +
          label(631, y + 22, ones + ' · ' + verdict, c, 20) +
          label(631, y + 45, t('uni', 'ones'), dim, 17)
        );
      })
      .join('') +
    line(
      [
        [215, 95],
        [215, 131],
      ],
      rust,
      1.8,
      dash,
    ) +
    label(309, 219, t('Scheda', 'Card'), ice, 18) +
    label(517, 219, t('Controllo', 'Check'), amber, 18)
  );
}

// Cubo delle parole di tre cifre. Il colore segue il segnale ammesso più vicino.
function cube() {
  const p = plane(238, 126, 0.88),
    at = (w) => p.at(...Array.from(w).map((d) => 96 * d - 48));
  const words = Array.from({ length: 8 }, (_, i) => i.toString(2).padStart(3, '0'));
  const ones = (w) => Array.from(w).filter((d) => d === '1').length;
  // Una vista leggermente spostata separa i due vertici opposti.
  const place = (w) => {
    const [x, y] = at(w),
      k = Number(w[0]) + Number(w[1]);
    return [x + 38 * k - 38, y];
  };
  let edges = '';
  for (const a of words)
    for (const b of words)
      if (a < b && Array.from(a).filter((d, i) => d !== b[i]).length === 1)
        edges += line([place(a), place(b)], copper, 1.5);
  return (
    edges +
    words
      .map((w) => {
        const [x, y] = place(w),
          high = ones(w) > 1,
          code = ones(w) % 3 === 0;
        return (
          rect(x - 27, y - 15, 54, 30, high ? sea : bronze, high ? ice : amber) +
          (code ? rect(x - 31, y - 19, 62, 38, 'none', high ? ice : amber) : '') +
          label(x, y + 7, w, high ? ice : amber, 19)
        );
      })
      .join('') +
    [
      ['111', ice, sea, 82],
      ['000', amber, bronze, 154],
    ]
      .map(
        ([w, c, fill, y]) =>
          rect(494, y - 17, 34, 34, fill, c) + label(575, y + 7, t('Voto ', 'Vote ') + w[0], c, 21),
      )
      .join('')
  );
}

// La stessa scarica occupa tre intervalli consecutivi nelle due spedizioni.
function storm() {
  const rows = [
    ['AAABBBCCC', t('Di seguito', 'In sequence'), 82],
    ['ABCABCABC', t('Distanziate', 'Interleaved'), 173],
  ];
  const colors = { A: [ice, sea], B: [amber, bronze], C: [paper, '#30281a'] };
  const x = (i) => 185 + 54 * i;
  return (
    rect(x(3) - 6, 27, 170, 200, '#241711', ember) +
    line(
      [
        [x(4) + 32, 31],
        [x(4) + 14, 50],
        [x(4) + 29, 50],
        [x(4) + 14, 70],
      ],
      rust,
      2.6,
    ) +
    rows
      .map(
        ([word, name, y]) =>
          label(92, y + 31, name, paper, 20) +
          Array.from(word)
            .map((w, i) => {
              const hit = i > 2 && i < 6,
                [c, fill] = colors[w];
              return (
                cell(x(i), y, 48, 46, w, hit ? ember : fill, hit ? rust : c, 22) +
                (hit
                  ? line(
                      [
                        [x(i) + 6, y + 40],
                        [x(i) + 42, y + 6],
                      ],
                      rust,
                      1.6,
                    )
                  : '')
              );
            })
            .join(''),
      )
      .join('')
  );
}

// Undici posizioni e quattro controlli. La quinta è quella alterata.
function checks() {
  const word = Array.from('10001011001'),
    weights = [1, 2, 4, 8],
    wrong = 5;
  const x = (i) => 132 + 46 * i;
  return (
    rect(x(wrong) - 21, 14, 42, 221, '#241711', ember) +
    word
      .map((digit, i) => {
        const n = i + 1,
          check = weights.includes(n),
          hit = n === wrong;
        return (
          label(x(n), 32, n, hit ? rust : dim, 17) +
          cell(
            x(n) - 18,
            42,
            36,
            38,
            hit ? 1 - digit : digit,
            hit ? ember : check ? bronze : sea,
            hit ? rust : check ? amber : ice,
          )
        );
      })
      .join('') +
    weights
      .map((w, j) => {
        const y = 106 + 36 * j,
          fails = Boolean(wrong & w);
        return (
          label(78, y + 7, t('Controllo ', 'Check ') + w, fails ? rust : paper, 19) +
          line(
            [
              [x(1) - 16, y],
              [x(11) + 16, y],
            ],
            '#4a3b22',
            1,
          ) +
          repeat(11, (i) => ((i + 1) & w ? node(x(i + 1), y, !fails, 8) : '')) +
          label(684, y + 7, fails ? w : '·', fails ? rust : dim, 21)
        );
      })
      .join('')
  );
}

// Cifre spedite e schede errate a un'inversione ogni cento cifre.
function price() {
  const rows = [
    [t('In chiaro', 'In full'), 12, '11.36', dim, '#30281a'],
    [t('Compressa', 'Compressed'), 7, '6.79', ice, sea],
    [t('Quattro controlli', 'Four checks'), 11, '0.52', amber, bronze],
    [t('Tre copie', 'Three copies'), 21, '0.21', paper, '#7d5a2b'],
  ];
  return (
    label(292, 30, t('Cifre spedite', 'Digits sent'), paper, 18) +
    label(620, 30, t('Schede errate', 'Wrong cards'), paper, 18) +
    rows
      .map(([name, digits, risk, edge, fill], i) => {
        const y = 45 + 48 * i;
        return (
          label(93, y + 24, name, edge, 18) +
          repeat(digits, (j) => rect(190 + 14 * j, y + 2, 11, 30, fill, edge)) +
          label(190 + 14 * digits + 17, y + 24, digits, edge, 19) +
          rect(545, y + 7, Number(risk) * 7, 20, fill, edge) +
          label(545 + Number(risk) * 7 + 38, y + 24, decimal(risk) + '%', edge, 18)
        );
      })
      .join('')
  );
}

// Tre tracce sullo stesso asse dei tempi. La spia è il complemento del motore.
function pumps() {
  const x = (u) => 160 + 85 * u,
    wave = Array.from({ length: 181 }, (_, i) => {
      const u = i / 30;
      return [x(u), 55 - 25 * Math.sin(Math.PI * u)];
    });
  const steps = (y, on) =>
    line(
      Array.from({ length: 6 }, (_, i) => [
        [x(i), y - ((i % 2 === 0) === on ? 34 : 0)],
        [x(i + 1), y - ((i % 2 === 0) === on ? 34 : 0)],
      ]).flat(),
      on ? ice : amber,
      2.6,
    );
  return (
    repeat(7, (i) =>
      line(
        [
          [x(i), 24],
          [x(i), 226],
        ],
        '#4a3b22',
        1,
        dash,
      ),
    ) +
    repeat(
      3,
      (i) =>
        rect(x(2 * i), 112, 85, 34, sea, 'none') + rect(x(2 * i + 1), 184, 85, 34, bronze, 'none'),
    ) +
    line(
      [
        [x(0), 55],
        [x(6), 55],
      ],
      copper,
      1,
      dash,
    ) +
    line(wave, paper, 2.2) +
    steps(146, true) +
    steps(218, false) +
    label(80, 62, t('Marea', 'Tide'), paper, 20) +
    label(80, 136, t('Motore', 'Engine'), ice, 20) +
    label(80, 208, t('Spia', 'Light'), amber, 20)
  );
}

// Le nubi hanno lo stesso raggio. Cambia il numero dei messaggi disposti nel piano.
function clouds() {
  const cloud = (x, y, c, fill) =>
    oval(x, y, 41, 41, fill, c, 1.5) +
    repeat(16, (i) => {
      const a = i * 2.4,
        r = 35 * Math.sqrt((i + 1) / 17);
      return oval(x + r * Math.cos(a), y + r * Math.sin(a), 1.7, 1.7, c);
    }) +
    oval(x, y, 5, 5, paper);
  const few = [
      [92, 69],
      [188, 69],
      [284, 69],
      [140, 153],
      [236, 153],
    ],
    many = repeatPoints();
  function repeatPoints() {
    return [0, 1, 2, 3].flatMap((i) => [
      [449 + 57 * i, 69],
      [449 + 57 * i, 153],
    ]);
  }
  return (
    rect(35, 18, 306, 186, 'none', copper) +
    rect(379, 18, 306, 186, 'none', copper) +
    few.map(([x, y]) => cloud(x, y, ice, '#7ac6cf22')).join('') +
    many.map(([x, y]) => cloud(x, y, rust, '#d1957322')).join('') +
    label(188, 230, t('Sotto la capacità', 'Below capacity'), ice, 19) +
    label(532, 230, t('Sopra la capacità', 'Above capacity'), rust, 19)
  );
}

// Capacità per ciclo in funzione del rapporto fra potenza del segnale e rumore.
function power() {
  const x = (r) => 95 + 18 * r,
    y = (bits) => 199 - 34 * bits;
  const curve = Array.from({ length: 161 }, (_, i) => [x(i / 5), y(Math.log2(1 + i / 5))]);
  return (
    line(
      [
        [x(0), 20],
        [x(0), y(0)],
        [x(32), y(0)],
      ],
      dim,
      1.4,
    ) +
    line(curve, ice, 2.6) +
    [1, 3, 7, 15, 31]
      .map((r, i) => {
        const bits = i + 1;
        return (
          line(
            [
              [x(0), y(bits)],
              [x(r), y(bits)],
              [x(r), y(0)],
            ],
            copper,
            1,
            dash,
          ) +
          node(x(r), y(bits), false, 5) +
          label(74, y(bits) + 7, bits, paper, 18) +
          label(x(r), 223, r, paper, 18)
        );
      })
      .join('') +
    label(40, 118, 'C/W', ice, 19) +
    label(546, 241, 'P/N', amber, 19)
  );
}

// Peso a favore della porta aperta. Lo zero indica la parità.
function alarm() {
  const x = (bits) => 503 + 58 * bits,
    prior = Math.log2(1 / 99),
    copy = Math.log2(9);
  const rows = [
    [prior, t('Prima dei segnali', 'Before any signal'), '1%', dim],
    [prior + copy, t('Due contro una', 'Two against one'), '8.3%', amber],
    [prior + 3 * copy, t('Tre concordi', 'Three in agreement'), '88.0%', ice],
  ];
  return (
    line(
      [
        [x(0), 20],
        [x(0), 194],
      ],
      copper,
      1.4,
      dash,
    ) +
    scale(x(-7), 194, 58 * 10, 10) +
    [-6, -4, -2, 0, 2]
      .map((bits) => label(x(bits), 217, String(bits).replace('-', '−'), paper, 17))
      .join('') +
    label(653, 240, 'bit', dim, 17) +
    label(207, 240, t('Chiusa', 'Closed'), dim, 17) +
    label(590, 240, t('Aperta', 'Open'), dim, 17) +
    rows
      .map(([bits, name, share, c], i) => {
        const y = 48 + 52 * i,
          left = i === 2;
        return (
          line(
            [
              [x(prior), y],
              [x(bits), y],
            ],
            c,
            2.6,
          ) +
          node(x(bits), y, c === ice, 8) +
          label(left ? 300 : x(bits) + 105, y + (left ? -10 : 7), name, c, 18) +
          label(x(bits), y - 16, decimal(share), c, 19)
        );
      })
      .join('')
  );
}

export const beacons = {
  morse: figure(
    t(
      'Nella parola bay la lettera a ha un punto e una linea. In buy la u ha due punti e una linea.',
      'In the word bay the letter a has a dot and a dash. In buy the letter u has two dots and a dash.',
    ),
    t(
      'La parola scritta da Primrose e quella ricevuta nel Kansas. Il punto in rosso trasforma la a in u. Nel codice privato dei corrispondenti la prima parola annunciava un acquisto già compiuto.',
      'The word written by Primrose and the one received in Kansas. The red dot turns a into u. In the private code of the correspondents the first word announced a purchase already made.',
    ),
    letters,
  ),
  parita: figure(
    t(
      'La parola 01010011 contiene quattro uni. All’arrivo 00010011 ne contiene tre.',
      'The word 01010011 contains four ones. On arrival 00010011 contains three.',
    ),
    t(
      'La scheda di Nereide-7 con una cifra di controllo in coda. L’alterazione della seconda cifra rende dispari il numero degli uni. Il controllo segnala l’errore e lascia ignota la posizione.',
      'The card from Nereide-7 with a check digit at the end. The change in the second digit makes the number of ones odd. The check reports the error and leaves its position unknown.',
    ),
    parity,
  ),
  distanza: figure(
    t(
      'Cubo con le otto parole di tre cifre. I vertici 000 e 111 sono opposti.',
      'Cube with the eight words of three digits. The vertices 000 and 111 are opposite.',
    ),
    t(
      'Ogni spigolo collega due parole che differiscono in una cifra. La doppia cornice distingue i segnali ammessi. Il colore indica il verdetto del voto a maggioranza.',
      'Each edge joins two words that differ in one digit. The double frame marks the permitted signals. The colour shows the verdict of the majority vote.',
    ),
    cube,
  ),
  tempesta: figure(
    t(
      'Una scarica colpisce tre copie dello stesso segnale oppure una copia di tre segnali.',
      'A discharge strikes three copies of the same signal or one copy of three signals.',
    ),
    t(
      'Tre segnali, A, B e C, spediti ciascuno in tre copie. Nella prima riga la scarica distrugge tutte le copie di B. Nella seconda ne altera una per segnale e il voto le ripara.',
      'Three signals, A, B and C, each sent in three copies. In the first row the discharge destroys every copy of B. In the second it alters one copy of each signal and the vote repairs them.',
    ),
    storm,
  ),
  controlli: figure(
    t(
      'Undici posizioni e quattro controlli. Falliscono i controlli 1 e 4, che si incontrano nella posizione 5.',
      'Eleven positions and four checks. Checks 1 and 4 fail and meet at position 5.',
    ),
    t(
      'La parola ricevuta con la quinta cifra alterata. I dischi indicano le posizioni sorvegliate da ciascun controllo. A destra si leggono i numeri dei controlli falliti, la cui somma dà la posizione da correggere.',
      'The word received with the fifth digit altered. The discs show the positions watched over by each check. On the right are the numbers of the checks that fail, whose sum gives the position to correct.',
    ),
    checks,
  ),
  prezzo: figure(
    t(
      'Quattro spedizioni di 12, 7, 11 e 21 cifre con schede errate pari a 11,36%, 6,79%, 0,52% e 0,21%.',
      'Four dispatches of 12, 7, 11 and 21 digits with wrong cards amounting to 11.36%, 6.79%, 0.52% and 0.21%.',
    ),
    t(
      'Il costo e il rischio delle quattro spedizioni con un’inversione ogni cento cifre. La scheda con i controlli è più corta della striscia in chiaro e arriva errata assai più di rado.',
      'The cost and the risk of the four dispatches with one flip in every hundred digits. The card with the checks is shorter than the strip sent in full and arrives wrong far less often.',
    ),
    price,
  ),
  pompa: figure(
    t(
      'Il motore è acceso con l’alta marea. La spia è accesa quando il motore è spento.',
      'The engine runs at high water. The light is on when the engine is off.',
    ),
    t(
      'Tre giorni alle pompe di Nereide-7. La traccia alta di ciascuna riga indica l’accensione. Conoscendo lo scambio dei fili, dalla spia si ricava lo stato del motore in ogni istante.',
      'Three days at the pumps of Nereide-7. The upper level of each trace means on. Once the crossing of the wires is known, the light gives the state of the engine at every moment.',
    ),
    pumps,
  ),
  sfere: figure(
    t(
      'A sinistra cinque nubi separate. A destra otto nubi dello stesso raggio che si sovrappongono.',
      'On the left five separate clouds. On the right eight clouds of the same radius that overlap.',
    ),
    t(
      'Schema delle parole che si possono ricevere attorno a ciascun messaggio. A parità di rumore le nubi hanno la stessa grandezza. Aumentando i messaggi si rendono inevitabili le sovrapposizioni.',
      'Diagram of the words that may be received around each message. For a given noise the clouds are of the same size. As the messages increase, overlaps become unavoidable.',
    ),
    clouds,
  ),
  potenza: figure(
    t(
      'La capacità per ciclo vale 1, 2, 3, 4 e 5 bit quando il rapporto vale 1, 3, 7, 15 e 31.',
      'Capacity per cycle is 1, 2, 3, 4 and 5 bits when the ratio is 1, 3, 7, 15 and 31.',
    ),
    t(
      'La capacità divisa per l’ampiezza di banda in funzione del rapporto fra segnale e rumore. Fra un bit e il successivo la distanza orizzontale raddoppia.',
      'Capacity divided by bandwidth as a function of the ratio of signal to noise. The horizontal distance from one bit to the next doubles each time.',
    ),
    power,
  ),
  allarme: figure(
    t(
      'Il peso passa da −6,63 bit a −3,46 con due indicazioni contro una e a +2,88 con tre concordi.',
      'The weight moves from −6.63 bits to −3.46 with two reports against one and to +2.88 with three in agreement.',
    ),
    t(
      'Il peso a favore della porta aperta. Lo zero corrisponde alla parità. Due segnali contro uno spostano il punto quanto un segnale solo. Sopra ogni disco si legge la probabilità che la porta sia aperta.',
      'The weight in favour of an open door. Zero corresponds to even odds. Two signals against one move the point as far as a single signal. Above each disc is the probability that the door is open.',
    ),
    alarm,
  ),
};
