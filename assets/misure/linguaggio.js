import { closingQuote, localize as t, openingQuote } from '../i18n/locale.js';
import { D, K, H, V, run, tokens, vocab, bits, softmax, test } from '../percorso/decoder.js';
import { w, choices, best, rank } from '../percorso/modello.js';
import { text, rect, line, dot, row, bars, grid, flow, fmt, G, C, M } from '../percorso/grafica.js';
import { step, param, entropy, bit, kl } from './strumenti.js';
import { range, sum } from '../common/numeri.js';

const prefixes = choices.slice(0, test.length);
const names = (ids) => ids.map((i) => vocab[i]);
const decimal = (x) => fmt(x, 4);
const probability = (x) =>
  x > 0 && x < 1e-7 ? '<' + fmt(0.00001, 5) + '%' : fmt(100 * x, 5) + '%';

// Interveniamo sulle sole righe di W_O che ricevono le K coordinate della testa.
// La matrice originale è condivisa anche con il banco GPT e non va alterata.
function intervene(ids, layer, head, gain) {
  const key = 'O' + layer,
    projection = w[key].slice();
  for (let j = head * K * D; j < (head + 1) * K * D; j++) projection[j] *= gain;
  return run({ ...w, [key]: projection }, ids);
}
function examine(i, { unit = 0, gain = 0 } = {}) {
  const ids = tokens(prefixes[i]),
    labels = names(ids),
    target = tokens(test[i]).at(-2);
  const layer = Math.floor(unit / H),
    head = unit % H,
    last = ids.length - 1,
    col = head * K;
  const full = run(w, ids),
    block = full.blocks[layer],
    changed = intervene(ids, layer, head, gain);
  const att = block.att[head],
    alpha = att[last];
  const scores = ids.map(
    (_, j) =>
      sum(range(K, (u) => block.q[last * D + col + u] * block.k[j * D + col + u])) / Math.sqrt(K),
  );
  const contributions = alpha.map((p, j) => p * block.v[j * D + col]);
  const attH = entropy(alpha),
    weighted = sum(contributions);
  const p = full.next,
    q = changed.next,
    hp = entropy(p),
    hq = entropy(q);
  const div = kl(p, q),
    delta = bits(q[target]) - bits(p[target]);
  const a = last * D;
  const compare = [t('Intero', 'Full'), t('Modificato', 'Edited')];
  return [
    step(
      t('Maschera', 'Mask'),
      'table',
      t('Quali posizioni sono visibili?', 'Which positions are visible?'),
      t(
        'Ogni riga è una domanda. Le colonne sono le posizioni che possono risponderle. Il primo simbolo apre la frase. Le croci impediscono di leggere il futuro. Segui l’ultima riga.',
        'Each row asks a question. Columns are positions that could answer. The first symbol starts the sentence. Crosses block future positions. Follow the last row.',
      ),
      grid(
        att.map((r) => range(ids.length, (k) => r[k] ?? null)),
        labels,
        last,
        'B' + (layer + 1) + ' · H' + (head + 1),
        (v) => (v > 0 && v < 0.005 ? '<' + fmt(0.01) : fmt(v, 2)),
      ),
      'B' + (layer + 1) + ' · H' + (head + 1) + ' · ' + labels[last] + ' → ?',
      { att },
    ),
    step(
      'Q · K',
      'lens',
      t('Confronta la domanda con ogni chiave', 'Compare the query with each key'),
      t(
        'Per ogni colonna moltiplica le sedici coppie di coordinate e somma. Dividi per quattro per moderare la scala dei punteggi. Anche un punteggio negativo potrà ricevere peso.',
        'Multiply the sixteen pairs of coordinates for each column, then add. Divide by four to moderate the scale. Even negative scores can receive weight.',
      ),
      bars(labels, scores, best(scores), 'Q · Kᵀ / √16', decimal),
      'max s = ' + decimal(Math.max(...scores)) + ' · ' + labels[best(scores)],
      { scores },
    ),
    step(
      'Softmax',
      'bars',
      t('Da punteggi a quote di attenzione', 'From scores to attention shares'),
      t(
        'Gli esponenziali, normalizzati, sommano a uno. Se tutti i posti contassero allo stesso modo, l’entropia sarebbe massima. Il numero effettivo di posti è due elevato a questa entropia.',
        'Normalised exponentials sum to one. Equal attention to every position would maximise entropy. Two raised to this entropy gives an effective number of positions.',
      ),
      bars(labels, alpha, best(alpha), 'α · H ≤ ' + bit(Math.log2(ids.length))),
      'H(α) = ' + bit(attH) + ' · 2ᴴ = ' + fmt(2 ** attH),
      { alpha, attH },
    ),
    step(
      'V',
      'flow',
      t('Quanto passa davvero?', 'What gets through?'),
      t(
        'Guarda la prima coordinata della testa. Moltiplica ogni peso per il valore corrispondente. Contributi di segno opposto si cancellano anche quando l’attenzione è alta.',
        'Watch the first coordinate in this head. Multiply each weight by the corresponding value. Opposite signs cancel even with strong attention.',
      ),
      bars(labels, contributions, best(alpha), 'αⱼ × Vⱼ₁', decimal),
      'Σ αⱼ Vⱼ₁ = ' + decimal(weighted) + ' · × ' + fmt(gain) + ' → ' + decimal(weighted * gain),
      { weighted, contributions },
    ),
    step(
      t('Residuo', 'Residual'),
      'cable',
      t('Segui una coordinata nel blocco', 'Trace one coordinate through the block'),
      t(
        'La proiezione O combina tutte le teste. Sommiamo il risultato all’ingresso, poi aggiungiamo l’uscita della rete feed-forward. Qui vedi la coordinata 1 del blocco modificato.',
        'Projection O mixes all heads. Add the result to the input, then add the feed-forward output. This shows coordinate 1 of the edited block.',
      ),
      flow(
        ['x', '+ O', '+ FFN', 'x′'],
        ['input', 'mix', 'ff', 'out'].map((k) => decimal(changed.blocks[layer][k][a])),
        3,
        'B' + (layer + 1) + ' · ' + labels[last],
      ),
      'x′₁ = ' + decimal(block.out[a]) + ' → ' + decimal(changed.blocks[layer].out[a]),
      { after: changed.blocks[layer].out[a] },
    ),
    step(
      t('Verbo', 'Verb'),
      'compare',
      t('La previsione dipende dalla testa?', 'Does the prediction depend on this head?'),
      t(
        'Ripetiamo l’intero calcolo attenuando una sola testa in un solo blocco, in tutte le posizioni. Le barre riguardano il verbo atteso. La divergenza KL confronta invece tutto il vocabolario.',
        'Run the model again, scaling one head in a single block at every position. Bars track the expected verb. KL divergence compares the entire vocabulary.',
      ),
      bars(
        compare,
        [p[target], q[target]],
        1,
        'P(' + openingQuote + vocab[target] + closingQuote + ') · ' + V + ' token',
        probability,
      ),
      'H(P) = ' +
        bit(hp) +
        ' · H(Q′) = ' +
        bit(hq) +
        ' · ΔS = ' +
        bit(delta) +
        ' · KL(P ∥ Q′) = ' +
        bit(div),
      { p, q, target, div, delta, hp, hq },
    ),
  ];
}
export const ablation = {
  control: [t('Prefisso', 'Prefix'), prefixes, 0],
  params: [
    {
      ...param('unit', t('Circuito', 'Circuit'), 3, 0),
      labels: range(
        4,
        (i) =>
          t('Blocco ', 'Block ') +
          (1 + Math.floor(i / H)) +
          t(' · testa ', ' · head ') +
          ((i % H) + 1),
      ),
    },
    param('gain', t('Quanto passa · 0 spenta, 1 integra', 'Gain · 0 off, 1 intact'), 1, 0, 0, 0.1),
  ],
  run: examine,
};

// La storia contiene sempre i token corretti. Un taglio ricomincia da BOS e posizione zero.
export function bill(i, history, temperature) {
  const ids = tokens(test[i]);
  return ids.slice(1).map((token, j) => {
    const prefix = [0, ...ids.slice(Math.max(1, j + 1 - history), j + 1)];
    const logits = run(w, prefix).logits.slice(-V);
    const distribution = softmax(Array.from(logits, (x) => x / temperature));
    return {
      token,
      prefix,
      distribution,
      surprise: bits(distribution[token]),
      expected: entropy(distribution),
    };
  });
}
function costs(rows, reference, index) {
  const high = Math.max(1, ...rows.concat(reference).map((x) => x.surprise));
  return (
    text(260, 25, t('Bit per token · riferimento / prova', 'Bits per token · reference / trial')) +
    line(20, 178, 500, 178, M) +
    rows
      .map(({ token, surprise }, i) => {
        const x = 58 + i * 80,
          y = (s) => 178 - (112 * s) / high;
        return (
          rect(x - 19, y(reference[i].surprise), 17, 178 - y(reference[i].surprise), C, C, 0.6) +
          rect(x + 2, y(surprise), 17, 178 - y(surprise), G, G, 0.65) +
          text(x, y(Math.max(surprise, reference[i].surprise)) - 9, fmt(surprise, 2), G, 16) +
          text(x, 207, vocab[token], i === index ? G : C, 17, 'middle', 72) +
          (i === index ? dot(x, 220, G, 4) : '')
        );
      })
      .join('')
  );
}
function score(i, { history = 2, temperature = 1, token = 5 } = {}) {
  const reference = bill(i, 5, 1),
    trace = bill(i, history, temperature);
  const j = token - 1,
    current = trace[j],
    target = vocab[current.token],
    p = current.distribution;
  const top = rank(p)
    .slice(0, 4)
    .map(([, id]) => id);
  if (!top.includes(current.token)) top.push(current.token);
  const total = sum(trace.map((x) => x.surprise)),
    baseline = sum(reference.map((x) => x.surprise));
  const mean = total / trace.length,
    ppl = 2 ** mean;
  const full = names(reference[j].prefix),
    cut = full.length - current.prefix.length;
  return [
    step(
      t('Storia', 'History'),
      'tokens',
      t('Copri la parola da prevedere', 'Cover the word to predict'),
      t(
        'La frase di prova è fissata in anticipo. In alto la storia intera, in basso quella visibile. Dopo ogni taglio rimettiamo il simbolo di inizio e rinumeriamo le posizioni.',
        'The test sentence is fixed in advance. Full history above, visible history below. Each cut restores the start symbol and resets positions.',
      ),
      text(260, 26, t('Riferimento', 'Reference')) +
        row(full, [], 66) +
        text(260, 138, t('Prova', 'Trial')) +
        row(names(current.prefix), [], 177, G),
      t('Taglio', 'Cut') + ' = ' + cut + ' token · T = ' + fmt(temperature),
      { prefix: current.prefix },
    ),
    step(
      t('Attesa', 'Expectation'),
      'bars',
      t('Prima di aprire la busta', 'Before opening the envelope'),
      t(
        'Dividiamo i logit per la temperatura, poi applichiamo la softmax. Qui vedi i quattro candidati principali. L’entropia usa tutte le probabilità, anche quelle piccolissime.',
        'Divide the logits by the temperature, then apply softmax. The four leading candidates are shown here. Entropy uses every probability, including the very small ones.',
      ),
      bars(
        names(top.slice(0, 4)),
        top.slice(0, 4).map((k) => p[k]),
        0,
        'T = ' + fmt(temperature),
      ),
      'H(Q) = ' + bit(current.expected),
      { p },
    ),
    step(
      t('Esito', 'Outcome'),
      'parcel',
      t('Scopri la parola vera', 'Reveal the actual word'),
      t(
        'In verde il token osservato, aggiunto alla lista se manca. Una previsione molto concentrata può costare cara quando sbaglia. Passa al token seguente per fornire al modello la parola vera.',
        'The observed token is highlighted and added if absent. A concentrated prediction can be costly when wrong. Move to the next token to feed the true word back to the model.',
      ),
      bars(
        names(top),
        top.map((k) => p[k]),
        top.indexOf(current.token),
        'Q(' + openingQuote + target + closingQuote + ')',
        probability,
      ),
      '−log₂ Q = ' + bit(current.surprise) + ' · H(Q) = ' + bit(current.expected),
      current,
    ),
    step(
      t('Frase', 'Sentence'),
      'books',
      t('Dove si accumula il costo?', 'Where does the cost build up?'),
      t(
        'In azzurro il riferimento con tutta la storia e T = 1. In verde la prova. Sommiamo le sorprese dei sei token, punto compreso. Il cursore seleziona un token senza cambiare la somma.',
        'Blue denotes full history at T = 1. Green is the trial. Add the surprises of all six tokens, including the full stop. Selecting a token leaves the total unchanged.',
      ),
      costs(trace, reference, j),
      'Σ S = ' + bit(baseline) + ' → ' + bit(total) + ' · Δ = ' + bit(total - baseline),
      { baseline, total },
    ),
    step(
      t('Media', 'Mean'),
      'dial',
      t('Quante alternative equivalenti?', 'How many equivalent choices?'),
      t(
        'La perplessità è la dimensione di un vocabolario uniforme che darebbe lo stesso costo medio. Può essere frazionaria e perfino superare il vocabolario se il modello assegna poca probabilità alle risposte vere.',
        'Perplexity is the size of a uniform vocabulary with the same average cost. It can be fractional and even exceed vocabulary size if the model places little probability on actual outcomes.',
      ),
      flow(
        ['Σ S', '÷ ' + trace.length, '2ᴸ'],
        [bit(total), fmt(mean), fmt(ppl)],
        2,
        t('Dai bit alla perplessità', 'From bits to perplexity'),
      ),
      'L = ' + fmt(mean, 4) + ' bit/token · PPL = ' + fmt(ppl, 4),
      { mean, ppl },
    ),
  ];
}
export const context = {
  control: [t('Frase di prova', 'Test sentence'), test, 0],
  params: [
    param('token', t('Token osservato', 'Observed token'), 6, 5, 1),
    param('history', t('Token precedenti visibili', 'Visible preceding tokens'), 5, 2),
    param('temperature', t('Temperatura', 'Temperature'), 2, 1, 0.5, 0.1),
  ],
  run: score,
};
