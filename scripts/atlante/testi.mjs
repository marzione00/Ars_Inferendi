import { localize as t } from '../../assets/i18n/locale.js';

export const lessons = {
  probabilita: {
    title: t('Probabilità e distribuzioni', 'Probability and distributions'),
    lead: t(
      'Pensa a dieci palline ugualmente facili da pescare. Tre sono blu. Un singolo numero, 3/10, basta a descrivere la possibilità di pescare blu. Per contare i blu in due estrazioni ci servono invece tre probabilità, una per ciascun conteggio possibile. Insieme formano una distribuzione.',
      'Imagine ten balls, all equally easy to draw. Three are blue. A single number, 3/10, describes the chance of drawing blue. To describe the number of blues in two draws we need three probabilities, one for each possible count. Together they form a distribution.',
    ),
    try: t(
      'Prima di avanzare, scegli il conteggio più probabile. Poi porta le palline blu a cinque.',
      'Predict the most likely count before stepping forward. Then set the number of blue balls to five.',
    ),
    eq: 'P(X = 1) = p(1 − p) + (1 − p)p',
    math: t(
      'Con reinserimento e mescolamento, blu seguito da verde vale 0,3 × 0,7. Anche l’ordine inverso vale 0,21. I due casi si escludono, quindi sommiamo e otteniamo 0,42. Nessun blu vale 0,49 e due blu 0,09.',
      'With replacement and mixing, blue followed by green has probability 0.3 × 0.7. The reverse order also gives 0.21. The cases are mutually exclusive, so we add them to get 0.42. No blues has probability 0.49 and two blues 0.09.',
    ),
    limit: t(
      'Senza reinserimento, dopo un blu ne restano due su nove. La probabilità di due blu si riduce a (3/10)(2/9). È la regola del prodotto con una probabilità condizionata. Anche prevedendo il prossimo token dobbiamo specificare che cosa sappiamo già.',
      'Without replacement, after one blue there are two left out of nine. The probability of two blues drops to (3/10)(2/9). This is the product rule with a conditional probability. When predicting the next token we must also specify what we already know.',
    ),
  },
  vettori: {
    title: t('Vettori e matrici', 'Vectors and matrices'),
    lead: t(
      'Due microfoni catturano una voce. La somma dei segnali rafforza ciò che arriva uguale, la differenza isola ciò che cambia fra i due canali. Disponi i due numeri in una colonna, un vettore. Scrivi i pesi di ogni operazione su una riga di una matrice.',
      'Two microphones pick up a voice. Adding their signals reinforces what arrives equally at both. Subtracting isolates what differs. Stack the two numbers in a column, a vector. Write the weights of each operation in a row of a matrix.',
    ),
    try: t(
      'Fissa il primo microfono a 2. Quando scompare la differenza?',
      'Keep the first microphone at 2. When does the difference vanish?',
    ),
    eq: 'A = [[1, 1], [1, −1]] · Ax = (2 + b, 2 − b)ᵀ',
    math: t(
      'Con b = 1, il prodotto scalare della seconda riga per la colonna è 1 × 2 + (−1) × 1 = 1. La prima riga dà 3. Anche uno strato denso calcola un prodotto scalare per neurone.',
      'With b = 1, the dot product of the second row with the column is 1 × 2 + (−1) × 1 = 1. The first row gives 3. A dense layer also computes one dot product per neuron.',
    ),
    limit: t(
      'Sommando le due uscite ritrovi due volte il primo ingresso. Sottraendole ritrovi due volte il secondo. Qui A² = 2I, quindi la trasformazione è invertibile. Se invii soltanto la somma, (2, 1) e (1, 2) diventano indistinguibili.',
      'Adding the outputs gives twice the first input. Subtracting gives twice the second. Here A² = 2I, so the transformation is invertible. If you send only the sum, (2, 1) and (1, 2) become indistinguishable.',
    ),
  },
  gradiente: {
    title: t('Derivate e gradienti', 'Derivatives and gradients'),
    lead: t(
      'Immagina che il valore giusto sia tre. Paghi metà del quadrato dello scarto. L’altezza della curva indica quanto sbagli. La pendenza locale risponde a un’altra domanda. Di quanto cambierebbe il costo se aumentassi appena il peso?',
      'Suppose the right value is three. You pay half the squared difference. The height of the curve tells you how far off you are. The local slope answers another question. How would the cost change if you increased the weight just a little?',
    ),
    try: t(
      'Confronta 1 e 5. Hanno la stessa perdita. Osserva il verso della tangente.',
      'Compare 1 and 5. They have the same loss. Watch the slope of the tangent.',
    ),
    eq: '[L(w + ε) − L(w)] / ε = w − 3 + ε/2',
    math: t(
      'Espandi il quadrato e cancella i termini uguali. Per ε che tende a zero rimane w − 3. A uno la derivata vale −2. A cinque vale +2. Con più pesi raccogli le derivate parziali in un vettore, il gradiente.',
      'Expand the square and cancel matching terms. As ε approaches zero, w − 3 remains. At one the derivative is −2. At five it is +2. With several weights, collect the partial derivatives into a vector, the gradient.',
    ),
    limit: t(
      'Se w influenza h e h influenza L, una piccola variazione attraversa due conversioni. Moltiplica dL/dh per dh/dw. Se ci sono più percorsi verso la stessa perdita, somma i contributi. È la regola della catena che userai nella rete.',
      'If w affects h and h affects L, a small change goes through two conversions. Multiply dL/dh by dh/dw. If multiple paths lead to the same loss, add their contributions. This is the chain rule used in the network.',
    ),
  },
  ottimizzazione: {
    title: t('Quanto deve essere lungo un passo?', 'How far should we step?'),
    lead: t(
      'Un escursionista sa in quale direzione scende il sentiero. Se allunga troppo il passo può superare il fondo della valle e risalire sull’altro versante. Il tasso di apprendimento η traduce la pendenza in una distanza.',
      'A hiker knows which way the trail descends. Too long a stride may overshoot the bottom and climb the opposite slope. The learning rate η turns a slope into a distance.',
    ),
    try: t(
      'Prova η = 1, poi 2 e infine 2,5. Segui il punto di arrivo.',
      'Try η = 1, then 2 and finally 2.5. Watch where you land.',
    ),
    eq: 'w′ = w − η(w − 3) · L(w′) = (1 − η)² L(w)',
    math: t(
      'Partendo da 1 con η = 1,5 ottieni 4. Superi il minimo ma il costo cala da 2 a 0,5. Il segno dello scarto si inverte e la sua grandezza si dimezza.',
      'Starting at 1 with η = 1.5 gives 4. You overshoot the minimum but cost falls from 2 to 0.5. The error changes sign and its magnitude halves.',
    ),
    limit: t(
      'Sottrai 3 da entrambi i lati della regola. Lo scarto si moltiplica per 1 − η. Per questa parabola converge da ogni partenza se e solo se |1 − η| è minore di uno. Cambiando curvatura cambia anche l’intervallo utile.',
      'Subtract 3 from both sides of the rule. The error is multiplied by 1 − η. For this parabola every starting point converges exactly when |1 − η| is less than one. Changing the curvature changes the useful range.',
    ),
  },
  logaritmi: {
    title: t('Logaritmi e quantità di informazione', 'Logarithms and information'),
    lead: t(
      'Cerca una chiave tra otto cassetti equiprobabili. Ogni risposta dimezza il gruppo rimasto. Contare i dimezzamenti equivale a chiedere a quale esponente elevare due per ottenere otto.',
      'Find a key among eight equally likely drawers. Each answer halves the remaining group. Counting halvings is the same as asking what power of two gives eight.',
    ),
    try: t(
      'Aggiungi una domanda. Di quanto aumenta il numero iniziale di cassetti?',
      'Add one question. How much does the initial number of drawers grow?',
    ),
    eq: 'I(pq) = −log₂(pq) = I(p) + I(q)',
    math: t(
      'Una prima scelta su otto costa tre bit. Una seconda scelta su quattro ne costa due. Per una coppia equiprobabile fra 32 servono cinque bit. Il logaritmo trasforma prodotti in somme.',
      'Choosing one of eight costs three bits. A second choice among four costs two. One equiprobable pair among 32 costs five bits. The logarithm turns products into sums.',
    ),
    limit: t(
      'Con esiti dipendenti, q deve essere la probabilità del secondo esito dato il primo. Un costo ideale può essere frazionario. Per esempio log₂ 3 vale circa 1,585. Nessun singolo ramo di un codice binario usa una frazione di cifra.',
      'For dependent outcomes, q must be the probability of the second given the first. An ideal cost may be fractional. For instance log₂ 3 is about 1.585. No single branch of a binary code uses part of a digit.',
    ),
  },
  statistica: {
    title: t('Dal campione alla previsione', 'From samples to predictions'),
    lead: t(
      'Un diario di otto giorni registra sei piogge. La frazione 6/8 descrive il passato. Per predire domani ipotizziamo giorni indipendenti dato un unico parametro di pioggia sconosciuto. La nostra incertezza sul parametro conta.',
      'An eight-day diary records six rainy days. The fraction 6/8 describes the past. To predict tomorrow we assume independent days given one unknown rain parameter. Our uncertainty about that parameter matters.',
    ),
    try: t(
      'Porta le piogge a zero e confronta le previsioni per una pioggia inattesa.',
      'Set the rain count to zero and compare forecasts for an unexpected shower.',
    ),
    eq: '(p ∣ k) ∼ Beta(k + 1, 9 − k) · E[p ∣ k] = (k + 1)/10',
    math: t(
      'Partiamo da una densità uniforme su [0, 1]. Con sei piogge, la densità a posteriori è proporzionale a p⁶(1 − p)². La sua media è 7/10. Una pioggia domani costerebbe circa 0,515 bit.',
      'Start with a uniform density on [0, 1]. With six rainy days the posterior density is proportional to p⁶(1 − p)². Its mean is 7/10. Rain tomorrow would cost about 0.515 bits.',
    ),
    limit: t(
      'La probabilità predittiva è l’integrale di p pesato dalla densità a posteriori. Una prior Beta(a, b) darebbe (k + a)/(8 + a + b). Se cambia la stagione, il parametro comune può essere un’ipotesi peggiore di qualunque scelta fra queste prior.',
      'The predictive probability integrates p against its posterior density. A Beta(a, b) prior gives (k + a)/(8 + a + b). When seasons change, a shared parameter can be a more consequential assumption than the choice among these priors.',
    ),
  },

  cnn: {
    title: t('CNN · Dove finisce l’ombra?', 'CNN · Where does the shadow end?'),
    lead: t(
      'Un sensore fotografa il bordo di una finestra. A sinistra c’è ombra, a destra luce. Cerchiamo una variazione locale anche quando la finestra si sposta. Una rete convoluzionale può imparare un piccolo filtro e riusarlo in ogni posizione.',
      'A sensor photographs a window edge. The left side is dark and the right side bright. We want to detect a local change even as the window moves. A convolutional network can learn a small filter and reuse it at every location.',
    ),
    try: t(
      'Sposta il bordo cambiando il numero di colonne scure. Prevedi quale uscita si accenderà.',
      'Move the edge by changing the number of dark columns. Predict which output will light up.',
    ),
    eq: 'uⱼ = −xⱼ + xⱼ₊₁',
    math: t(
      'In ogni riga leggi sei pixel, per esempio 0 0 0 1 1 1. Il filtro [−1, +1] produce cinque differenze, 0 0 1 0 0. Le quattro righe sono identiche. Il disegno mostra una sola riga di uscita. I coefficienti sono fissati a mano.',
      'Read six pixels per row, for instance 0 0 0 1 1 1. The filter [−1, +1] produces five differences, 0 0 1 0 0. All four rows are identical. The figure shows one output row. The coefficients are hand-picked.',
    ),
    limit: t(
      'Come nelle librerie di reti neurali usiamo la correlazione incrociata, senza ribaltare il filtro. Con passo uno e senza riempimento, traslare il bordo di una colonna trasla la risposta finché il bordo resta interno. Una luminosità costante aggiunta a tutta la riga sparisce nelle differenze. Per ricostruire serve anche un livello di partenza.',
      'We use the cross-correlation convention common in neural networks, with no kernel flip. At stride one without padding, shifting an interior edge one column shifts the response. Adding constant brightness to the entire row has no effect on differences. Reconstruction also needs a starting level.',
    ),
  },
};
