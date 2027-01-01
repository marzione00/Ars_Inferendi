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
        'Con p = 1/2, quanti bit costa osservare pioggia?',
        'At p = 1/2, how many bits does observing rain cost?',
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
        'The network gives rain a probability of 3/4. It stays dry. How many bits do you pay?',
      ),
      '0|1|2',
      t('Guarda il complemento.', 'Consider the complement.'),
      t(
        'L’esito osservato aveva probabilità 1/4. Il costo è −log₂(1/4) = 2.',
        'The observed outcome had probability 1/4. Its cost is −log₂(1/4) = 2.',
      ),
    ),
    quiz(
      0,
      t(
        'Con x₁ nullo, quanto vale la derivata della perdita rispetto a W₁₁?',
        'When x₁ is zero, what is the derivative of the loss with respect to W₁₁?',
      ),
      '0|1|−1',
      t('Considera il prodotto con x₁.', 'Consider the factor x₁.'),
      t(
        'L’ingresso moltiplica la derivata del nodo. Un ingresso nullo annulla questo contributo anche se la previsione è sbagliata.',
        'The input multiplies the derivative at the node. A zero input cancels this contribution even for a poor forecast.',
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
        'Per passare dai bit alle unità naturali si moltiplica la perdita per ln 2. La stessa costante moltiplica il gradiente.',
        'To convert the loss from bits to nats, multiply by ln 2. The same factor multiplies its gradient.',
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
      t(
        'Quattro risposte dimezzano i casi da 16 a 8, poi a 4, a 2 e infine a 1.',
        'Four answers halve the possibilities from 16 to 8, then to 4, 2 and finally 1.',
      ),
    ),
    quiz(
      0,
      t(
        'Qual è il prodotto scalare di (2, −1) e (3, 4)?',
        'What is the dot product of (2, −1) and (3, 4)?',
      ),
      '2|6|10',
      t('Somma i prodotti elemento per elemento.', 'Sum componentwise products.'),
      t('Moltiplica 2 per 3 e sottrai 4.', 'Multiply 2 by 3 and subtract 4.'),
    ),
    quiz(
      1,
      t(
        'Con due giorni di pioggia su otto e una distribuzione a priori uniforme, quale probabilità di pioggia prevedi per domani?',
        'Given two rainy days in eight and a uniform prior, what probability of rain do you predict for tomorrow?',
      ),
      '2/8|3/10|3/9',
      t('Aggiungi un caso per esito.', 'Add one count per outcome.'),
      t(
        'Aggiungendo un caso per esito si passa da due giorni di pioggia e sei asciutti a tre e sette. La previsione è 3/10.',
        'Adding one count per outcome changes two rainy days and six dry ones to three and seven. The forecast is 3/10.',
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
