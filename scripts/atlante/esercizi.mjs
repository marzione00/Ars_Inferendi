import { localize as t } from '../../assets/i18n/locale.js';

// L'indice della risposta è condiviso. Ogni prova aggiunge un passaggio.
function quiz(correct, prompt, answers, hint, why) {
  return { correct, prompt, answers: answers.split('|'), hint, why };
}
export const exercises = {
  macchina: [
    quiz(
      1,
      t(
        'Con p = 1/2, quanto costa osservare pioggia?',
        'At p = 1/2, what does observing rain cost?',
      ),
      '0|1|2',
      t('Usa il logaritmo in base due.', 'Use a base-two logarithm.'),
      t(
        'Un solo dimezzamento porta da uno a 1/2. Serve un bit.',
        'One halving takes one to 1/2. The cost is one bit.',
      ),
    ),
    quiz(
      2,
      t(
        'La rete prevede pioggia con probabilità 3/4. Resta asciutto. Quanti bit paghi?',
        'The network gives rain probability 3/4. It stays dry. How many bits do you pay?',
      ),
      '0|1|2',
      t('Guarda il complemento.', 'Consider the complement.'),
      t(
        'La probabilità osservata è 1/4. Il costo è −log₂(1/4) = 2.',
        'The observed outcome had probability 1/4. Its cost is −log₂(1/4) = 2.',
      ),
    ),
    quiz(
      0,
      t(
        'Con x₁ nullo, quanto vale il gradiente di W₁₁?',
        'When x₁ vanishes, what is the gradient of W₁₁?',
      ),
      '0|1|−1',
      t('Considera il prodotto con x₁.', 'Consider the factor x₁.'),
      t(
        'L’ingresso moltiplica la derivata del nodo. Un ingresso nullo annulla questo contributo anche se la previsione è sbagliata.',
        'The input multiplies the node derivative. A zero input kills this contribution even for a poor forecast.',
      ),
    ),
    quiz(
      1,
      t(
        'Se si usano logaritmi naturali, per quale fattore si moltiplica il gradiente in bit?',
        'What factor converts the gradient in bits to a natural-log gradient?',
      ),
      '1 / ln 2|ln 2|2',
      t('Scrivi log₂ p usando ln.', 'Express log₂ p using ln.'),
      t(
        'Poiché L in bit equivale a L in nat diviso per ln 2, anche le derivate differiscono dello stesso fattore.',
        'Loss in bits equals loss in nats divided by ln 2. Differentiating preserves that factor.',
      ),
    ),
  ],
  mathematica: [
    quiz(
      2,
      t(
        'Quanti bit per uno fra 16 esiti equiprobabili?',
        'How many bits for one of 16 equally likely outcomes?',
      ),
      '2|8|4',
      t('Dimezza fino a uno.', 'Halve until one remains.'),
      t('16, 8, 4, 2, 1 richiede quattro risposte.', '16, 8, 4, 2, 1 takes four answers.'),
    ),
    quiz(
      0,
      t(
        'Quale prodotto ottieni da (2, −1) e (3, 4)?',
        'What is the dot product of (2, −1) and (3, 4)?',
      ),
      '2|6|10',
      t('Somma i prodotti elemento per elemento.', 'Sum componentwise products.'),
      t('Moltiplica 2 per 3 e sottrai 4.', 'Multiply 2 by 3 and subtract 4.'),
    ),
    quiz(
      1,
      t(
        'Con due piogge su otto e prior uniforme, quale previsione ottieni?',
        'Two rainy days in eight with a uniform prior. What do you predict?',
      ),
      '2/8|3/10|3/9',
      t('Aggiungi un caso per esito.', 'Add one count per outcome.'),
      t(
        'Tre piogge e sette giorni asciutti danno 3/10.',
        'Three rainy and seven dry days give 3/10.',
      ),
    ),
    quiz(
      0,
      t(
        'Quale passo fa oscillare w fra 1 e 5 per L = (w−3)²/2?',
        'Which step makes w alternate between 1 and 5 for L = (w−3)²/2?',
      ),
      '2|1|4',
      t('Lo scarto deve cambiare solo segno.', 'The error must change sign only.'),
      t(
        'Lo scarto si moltiplica per 1 − η. Imporre −1 dà η = 2.',
        'The error is multiplied by 1 − η. Setting that factor to −1 gives η = 2.',
      ),
    ),
  ],
};
