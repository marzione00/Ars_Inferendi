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
  confini: [
    quiz(
      0,
      t(
        'I punti di supporto sono 3 e 9. Quale soglia massimizza il margine?',
        'Support points are 3 and 9. Which threshold maximizes the margin?',
      ),
      '6|4|8',
      t('Cerca distanze uguali.', 'Look for equal distances.'),
      t(
        'A 6 entrambi distano tre. Ogni spostamento accorcia almeno una distanza.',
        'At 6 both distances are three. Any move shortens one.',
      ),
    ),
    quiz(
      1,
      t('Quanti alberi votano pera a 8 cm?', 'How many trees vote pear at 8 cm?'),
      '1|2|3',
      t('La disuguaglianza è stretta.', 'The inequality is strict.'),
      t(
        'Otto supera cinque e sei, ma è uguale a otto.',
        'Eight exceeds five and six but equals eight.',
      ),
    ),
    quiz(
      2,
      t(
        'Con p = 3/4 e y = 0 quale residuo adatti?',
        'With p = 3/4 and y = 0, which residual do you fit?',
      ),
      '1/4|3/4|−3/4',
      t('Sottrai la previsione al bersaglio.', 'Subtract prediction from target.'),
      t(
        'Lo zero osservato richiede una correzione negativa di 3/4.',
        'The observed zero calls for a negative correction of 3/4.',
      ),
    ),
    quiz(
      1,
      t(
        'Quale frazione della varianza resta con quattro stime indipendenti di uguale varianza mediate?',
        'What fraction of variance remains when you average four independent estimates of equal variance?',
      ),
      '1/2|1/4|1',
      t('La correlazione è zero.', 'Correlation is zero.'),
      t(
        'La somma ha varianza quadrupla. Dividere per quattro riduce la varianza della somma di un fattore sedici.',
        'The sum has four times the variance. Dividing by four scales the variance of that sum by one sixteenth.',
      ),
    ),
  ],
  proiezioni: [
    quiz(
      1,
      t(
        'Quante coordinate invii per punto sulla retta condivisa?',
        'How many coordinates do you send per point on the shared line?',
      ),
      '0|1|2',
      t('L’asse è già noto.', 'The axis is known.'),
      t(
        'Basta la coordinata con segno lungo l’asse.',
        'The signed coordinate along the axis suffices.',
      ),
    ),
    quiz(
      2,
      t(
        'Con varianza totale 5 e proiettata 2, quanta ne perdi?',
        'Total variance is 5, projected variance 2. How much is lost?',
      ),
      '2|7|3',
      t('Usa Pitagora.', 'Use Pythagoras.'),
      t(
        'La componente perpendicolare contribuisce 5 − 2 = 3.',
        'The perpendicular component contributes 5 − 2 = 3.',
      ),
    ),
    quiz(
      0,
      t(
        'Densità uguali e prior di B pari a 3/4. Qual è la sua responsabilità?',
        'Equal densities and prior weight 3/4 for B. What is its responsibility?',
      ),
      '3/4|1/2|1',
      t('Elimina il fattore comune.', 'Cancel the common factor.'),
      t(
        'Il dato è ugualmente plausibile. Le quote restano quelle iniziali.',
        'The observation is equally plausible. The weights stay at their prior values.',
      ),
    ),
    quiz(
      1,
      t(
        'Posizioni 2 e 8, responsabilità 1/4 e 3/4. Nuovo centro?',
        'Locations 2 and 8, responsibilities 1/4 and 3/4. New centre?',
      ),
      '5|13/2|6',
      t('Calcola la media pesata.', 'Compute the weighted mean.'),
      t(
        'I pesi sommano a uno. Il numeratore è 2/4 + 24/4.',
        'Weights sum to one. The numerator is 2/4 + 24/4.',
      ),
    ),
  ],
  visione: [
    quiz(
      2,
      t(
        'Otto pixel, filtro largo due, passo uno e nessun riempimento. Quante uscite?',
        'Eight pixels, width two, stride one and no padding. How many outputs?',
      ),
      '8|4|7',
      t('Dove può iniziare l’ultima coppia?', 'Where can the last pair start?'),
      t(
        'La settima finestra legge i pixel sette e otto.',
        'Window seven reads pixels seven and eight.',
      ),
    ),
    quiz(
      0,
      t('Cosa restituisce [−1, +1] su (4, 1)?', 'What does [−1, +1] return on (4, 1)?'),
      '−3|3|5',
      t('Conta il verso del salto.', 'Direction matters.'),
      t('Il secondo valore meno il primo dà 1 − 4.', 'Second minus first gives 1 − 4.'),
    ),
    quiz(
      1,
      t(
        'Se F′ = 2, quanto vale la derivata del blocco residuo?',
        'For F′ = 2, what is the residual block derivative?',
      ),
      '2|3|1',
      t('Considera il percorso diretto.', 'Include the direct path.'),
      t('La derivata di x + F(x) è 1 + 2.', 'The derivative of x + F(x) is 1 + 2.'),
    ),
    quiz(
      0,
      t(
        'Quale MSE per (1, 7) ricostruito dalla media?',
        'What is the MSE for (1, 7) reconstructed from its mean?',
      ),
      '9|18|3',
      t('Dividi per il numero di pixel.', 'Divide by pixel count.'),
      t(
        'La media vale 4. Entrambi gli scarti al quadrato valgono 9.',
        'The mean is 4. Both squared differences are 9.',
      ),
    ),
  ],
  sintesi: [
    quiz(
      1,
      t(
        'Quanto vale la KL fra due normali identiche?',
        'What is the KL between identical normal distributions?',
      ),
      '1|0|∞',
      t('Considera il rapporto delle densità.', 'Consider the density ratio.'),
      t(
        'Il logaritmo del rapporto unitario è zero ovunque.',
        'The log of a unit ratio is zero everywhere.',
      ),
    ),
    quiz(
      2,
      t(
        'Quanto paga il generatore con D = 1/4 nella perdita mostrata, in bit?',
        'How many bits does the generator pay at D = 1/4 under the displayed loss?',
      ),
      '4|1|2',
      t('Quanti dimezzamenti?', 'How many halvings?'),
      t('−log₂(1/4) equivale a due bit.', '−log₂(1/4) equals two bits.'),
    ),
    quiz(
      0,
      t(
        'Se μ passa da 1 a 2 con σ = 1, di quanto si moltiplica la KL del VAE?',
        'When μ moves from 1 to 2 with σ = 1, by what factor does the VAE KL change?',
      ),
      '4|2|1',
      t('Guarda l’esponente.', 'Check the exponent.'),
      t(
        'Il costo dipende da μ². Il denominatore resta invariato.',
        'Cost depends on μ². The denominator stays fixed.',
      ),
    ),
    quiz(
      1,
      t(
        'Con ᾱ = 1/2 e sovrastima del rumore di 1, quale errore ha x̂₀?',
        'With ᾱ = 1/2 and noise overestimated by 1, what is the error in x̂₀?',
      ),
      '1|−1|0',
      t('Il rumore viene sottratto.', 'Noise is subtracted.'),
      t(
        'I coefficienti sono uguali. Sottrarre uno in più produce un errore di −1.',
        'The coefficients match. Subtracting one extra gives error −1.',
      ),
    ),
  ],
  azioni: [
    quiz(
      2,
      t('Quale bersaglio Q per γ = 0 e premio 2?', 'What is the Q target for γ = 0 and reward 2?'),
      '0|1|2',
      t('Cancella il contributo futuro.', 'Remove the future term.'),
      t('Resta solo il premio immediato.', 'Only the immediate reward remains.'),
    ),
    quiz(
      1,
      t(
        'Con Q = 2, bersaglio 6 e α = 1/4 quale nuovo Q ottieni?',
        'With Q = 2, target 6 and α = 1/4 what is the new Q?',
      ),
      '1|3|4',
      t('Applica il passo allo scarto.', 'Apply the step to the gap.'),
      t('Somma a 2 un quarto di 4.', 'Add one quarter of 4 to 2.'),
    ),
    quiz(
      0,
      t(
        'Con vantaggio nullo e nessun altro termine quale variazione di θ ottieni?',
        'With zero advantage and no other term how much does θ change?',
      ),
      '0|1|−1',
      t('Controlla i fattori del prodotto.', 'Inspect the factors.'),
      t(
        'Il contributo al gradiente è nullo perché è moltiplicato per il vantaggio.',
        'The gradient contribution vanishes because it is multiplied by advantage.',
      ),
    ),
    quiz(
      2,
      t(
        'Se P(A) scende da 1/2 a 1/8, come cambia la sorpresa di A in bit?',
        'If P(A) falls from 1/2 to 1/8, how does the surprise of A change in bits?',
      ),
      '−2|+3|+2',
      t('Calcola la differenza dei costi.', 'Subtract the two costs.'),
      t(
        'Da un bit passi a tre. Il premio potrebbe avere unità del tutto diverse.',
        'One bit becomes three. Reward could have completely different units.',
      ),
    ),
  ],
};
