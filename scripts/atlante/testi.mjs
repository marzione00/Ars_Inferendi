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
      'Con reinserimento e mescolamento, blu seguito da oro vale 0,3 × 0,7. Anche l’ordine inverso vale 0,21. I due casi si escludono, quindi sommiamo e otteniamo 0,42. Nessun blu vale 0,49 e due blu 0,09.',
      'With replacement and mixing, blue followed by gold has probability 0.3 × 0.7. The reverse order also gives 0.21. The cases are mutually exclusive, so we add them to get 0.42. No blues has probability 0.49 and two blues 0.09.',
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
    eq: '(p | k) ∼ Beta(k + 1, 9 − k) · E[p | k] = (k + 1)/10',
    math: t(
      'Partiamo da una densità uniforme su [0, 1]. Con sei piogge, la densità a posteriori è proporzionale a p⁶(1 − p)². La sua media è 7/10. Una pioggia domani costerebbe circa 0,515 bit.',
      'Start with a uniform density on [0, 1]. With six rainy days the posterior density is proportional to p⁶(1 − p)². Its mean is 7/10. Rain tomorrow would cost about 0.515 bits.',
    ),
    limit: t(
      'La probabilità predittiva è l’integrale di p pesato dalla densità a posteriori. Una prior Beta(a, b) darebbe (k + a)/(8 + a + b). Se cambia la stagione, il parametro comune può essere un’ipotesi peggiore di qualunque scelta fra queste prior.',
      'The predictive probability integrates p against its posterior density. A Beta(a, b) prior gives (k + a)/(8 + a + b). When seasons change, a shared parameter can be a more consequential assumption than the choice among these priors.',
    ),
  },

  svm: {
    title: t('SVM · La zona di sicurezza', 'SVM · A safety margin'),
    lead: t(
      'Quattro frutti hanno punteggi 0, 2, 4 e 6. I primi due sono mele, gli altri pere. Una soglia a 2,1 separa le classi, ma basta un piccolo errore del sensore per cambiare il verdetto sulla seconda mela. Una macchina a vettori di supporto cerca spazio libero su entrambi i lati.',
      'Four pieces of fruit score 0, 2, 4 and 6. The first two are apples and the others pears. A threshold of 2.1 separates the classes, yet a small sensor error can flip the second apple. A support vector machine looks for room on both sides.',
    ),
    try: t(
      'Avvicina il confine a una pera. Quale punto determina ora il margine?',
      'Move the boundary toward a pear. Which point now sets the margin?',
    ),
    eq: 'd(b) = min(b − 2, 4 − b) ≤ 1',
    math: t(
      'Le due distanze sommano a due. La minore non può superare la media, uno. Il confine a tre raggiunge il limite. Solo i punti due e quattro toccano i bordi della fascia. Questi sono i vettori di supporto.',
      'The distances add to two. The smaller cannot exceed their mean, one. The boundary at three attains this bound. Only points two and four touch the edges of the band. These are the support vectors.',
    ),
    limit: t(
      'In più dimensioni normalizza il classificatore f(x) = wᵀx + c imponendo yᵢ f(xᵢ) ≥ 1 con yᵢ pari a ±1. La distanza minima è allora almeno 1/‖w‖. Minimizzare ‖w‖²/2 massimizza il margine per dati separabili. Per misurare sorpresa serve anche una probabilità calibrata.',
      'In higher dimensions normalize f(x) = wᵀx + c by requiring yᵢ f(xᵢ) ≥ 1 with yᵢ equal to ±1. The minimum distance is then at least 1/‖w‖. Minimizing ‖w‖²/2 maximizes the margin on separable data. Measuring surprise also requires a calibrated probability.',
    ),
  },
  foresta: {
    title: t('Random Forest · Tre giudizi', 'Random forest · Three judgements'),
    lead: t(
      'Tre alberi hanno imparato soglie diverse sulla lunghezza. Chiedi a ciascuno di classificare lo stesso frutto e conta i voti. In una foresta casuale la diversità nasce tipicamente da campioni estratti con reinserimento e da sottoinsiemi casuali delle caratteristiche candidate a ogni divisione.',
      'Three trees learned different length thresholds. Ask each to classify the same fruit and count the votes. In a random forest diversity typically comes from bootstrap samples and random subsets of candidate features at each split.',
    ),
    try: t(
      'Confronta 6 e 7 cm. Segui il frutto in ciascun albero a un solo bivio.',
      'Compare 6 and 7 cm. Follow the fruit through each single-split tree.',
    ),
    eq: 'v(x) = [𝟙(x > 5) + 𝟙(x > 6) + 𝟙(x > 8)] / 3',
    math: t(
      'A 7 cm votano pera i primi due alberi. Il terzo vota mela. Se usassi 2/3 come probabilità, una pera costerebbe circa 0,585 bit e una mela 1,585. Questi costi dipendono da come traduci i voti in previsioni.',
      'At 7 cm the first two trees vote pear. The third votes apple. Using 2/3 as a probability would cost about 0.585 bits for a pear and 1.585 for an apple. Those costs depend on how votes become forecasts.',
    ),
    limit: t(
      'Qui osserviamo la previsione con tre soglie fissate. Gli indicatori 𝟙 valgono uno se la condizione è vera, zero altrimenti. Se T stime hanno varianza comune σ² e correlazione a coppie ρ, la varianza della media è σ²[ρ + (1 − ρ)/T]. Lo ottieni sommando T varianze e T(T − 1) covarianze e dividendo per T². Copiare lo stesso albero non riduce la varianza.',
      'Here we inspect prediction with three fixed thresholds. Each indicator 𝟙 is one if the condition holds and zero otherwise. For T estimates with equal variance σ² and pairwise correlation ρ, the variance of their mean is σ²[ρ + (1 − ρ)/T]. Sum T variances and T(T − 1) covariances and divide by T². Duplicating the same tree leaves variance unchanged.',
    ),
  },
  boosting: {
    title: t('Gradient boosting · Il prossimo errore', 'Gradient boosting · The next error'),
    lead: t(
      'Ora gli alberi entrano uno alla volta. Un primo punteggio F dà la probabilità p tramite la sigmoide. Un altro albero riceve l’incarico di prevedere le correzioni necessarie. Ogni foglia raggruppa esempi che riceveranno la stessa correzione.',
      'Now trees enter one at a time. An initial score F gives probability p through a sigmoid. Another tree learns to predict the corrections needed. Each leaf groups examples that will receive the same correction.',
    ),
    try: t(
      'Segui una foglia con una sola pera, y = 1. Perché la terza correzione è più piccola della prima con η = 1?',
      'Follow a leaf with a single pear, y = 1. Why is the third correction smaller than the first at η = 1?',
    ),
    eq: 'F′ = F + η(y − p) · p = σ(F)',
    math: t(
      'A F = 0 la probabilità è 1/2. Con passo uno aggiungi 1/2. Ora σ(0,5) ≈ 0,622 e la sorpresa scende da 1 a circa 0,684 bit. La prossima correzione è circa 0,378.',
      'At F = 0 the probability is 1/2. With step size one add 1/2. Now σ(0.5) ≈ 0.622 and surprise falls from 1 to about 0.684 bits. The next correction is about 0.378.',
    ),
    limit: t(
      'Derivando la perdita logistica in logaritmi naturali rispetto a F si ottiene p − y. L’albero si adatta al suo opposto. Visualizziamo il costo in bit dividendo per ln 2. Con più esempi la foglia può stimare la media dei residui. L’errore sul campione può scendere mentre quello su nuovi frutti sale.',
      'Differentiating logistic loss in natural logs with respect to F gives p − y. The tree fits its negative. We report cost in bits by dividing by ln 2. With multiple cases a leaf can estimate their mean residual. Training error may fall while error on new fruit rises.',
    ),
  },
  pca: {
    title: t('PCA · L’ombra più lunga', 'PCA · The longest shadow'),
    lead: t(
      'Per ogni pacco misuri altezza e larghezza e sottrai le medie. Il registro ha spazio per un solo numero per pacco. Proietta i punti su una retta. Il destinatario, che conosce retta e medie, può usare l’ombra come ricostruzione.',
      'Measure the height and width of each parcel and subtract their means. The log has room for one number per parcel. Project the points onto a line. A recipient who knows the line and means can use each shadow as a reconstruction.',
    ),
    try: t(
      'Passa da 45° a −45°. Guarda le distanze tra punti e ombre.',
      'Switch from 45° to −45°. Watch the distances between points and shadows.',
    ),
    eq: 'z = uᵀx · x̂ = zu · ‖x − x̂‖² = ‖x‖² − z²',
    math: t(
      'I punti sono ±(2, 1) e ±(1, 2). Ciascuno ha norma al quadrato cinque. A 45° proietti su u = (1, 1)/√2. Il quadrato dell’ombra vale 9/2, quindi conservi il 90% della varianza totale. L’errore quadratico medio per pacco è 1/2.',
      'The points are ±(2, 1) and ±(1, 2). Each has squared norm five. At 45° the axis is u = (1, 1)/√2. Each squared projection is 9/2, so you retain 90% of the total variance. Mean squared distance per parcel is 1/2.',
    ),
    limit: t(
      'Per il teorema di Pitagora il residuo è ortogonale alla proiezione. Massimizzare la media di z² equivale a minimizzare la perdita di ricostruzione. La matrice di covarianza ha diagonale 2,5 e termini misti 2. Le direzioni a 45° e −45° ne sono gli assi principali, con autovalori 4,5 e 0,5. Sono le varianze massima e minima. Il 90% della varianza non specifica quanti bit servano per scrivere z.',
      'The residual is perpendicular to the projection. By Pythagoras, maximizing mean z² minimizes reconstruction loss. The covariance matrix has diagonal entries 2.5 and off-diagonal entries 2. The directions at 45° and −45° are its principal axes, with eigenvalues 4.5 and 0.5. These are the maximum and minimum variances. Retaining 90% of variance says nothing about the bits needed to store z.',
    ),
  },
  miscela: {
    title: t('Una casa fra due quartieri', 'A house between neighbourhoods'),
    lead: t(
      'Sulla strada ci sono due quartieri. Le distanze dei residenti dal centro del proprio quartiere seguono, con segno, una campana gaussiana. Vedendo una casa al chilometro cinque vorresti sapere a quale quartiere appartiene. Una miscela gaussiana lascia aperte entrambe le possibilità.',
      'Two neighbourhoods lie along a road. Residents’ signed distances from their respective centres follow bell-shaped Gaussian distributions. For a house at kilometre five you would like to know its neighbourhood. A Gaussian mixture keeps both possibilities open.',
    ),
    try: t(
      'Confronta la casa a metà strada con una al chilometro otto.',
      'Compare a house halfway between the centres with one at kilometre eight.',
    ),
    eq: 'rᵦ = πᵦ fᵦ(x) / [πₐ fₐ(x) + πᵦ fᵦ(x)]',
    math: t(
      'I centri sono 2 e 8 km, i pesi π sono uguali e la deviazione standard è 2 km. Al chilometro cinque le densità f coincidono. La responsabilità di B è 1/2 e l’incertezza sul quartiere vale un bit. A otto il rapporto A/B scende a exp(−36/8).',
      'Centres are at 2 and 8 km, weights π are equal and standard deviation is 2 km. At kilometre five both densities f agree. The responsibility of B is 1/2 and neighbourhood uncertainty is one bit. At eight the A/B ratio falls to exp(−36/8).',
    ),
    limit: t(
      'Questo è il passo E dell’algoritmo EM. Nel passo M il nuovo centro di B è la somma delle posizioni pesate per rᵦ divisa per la somma dei pesi di responsabilità. Con uguali varianze che tendono a zero e centri distinti, lontano dai pareggi prevale il centro più vicino. Ritrovi l’assegnazione di K-means.',
      'This is the E step of EM. In the M step, the new B centre is the sum of positions weighted by rᵦ divided by the sum of responsibilities. With equal variances shrinking to zero and distinct centres, the nearest centre dominates away from ties. This recovers the K-means assignment.',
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
  resnet: {
    title: t('ResNet · Un percorso diretto', 'ResNet · A direct path'),
    lead: t(
      'Una restauratrice conserva una copia della fotografia e disegna soltanto le correzioni su un foglio trasparente. Un blocco residuo aggiunge una trasformazione F alla copia dell’ingresso. Quando la correzione è nulla, la fotografia passa intatta.',
      'A restorer keeps a copy of the photograph and draws corrections on a transparent sheet. A residual block adds a transformation F to a copy of its input. When the correction vanishes, the photograph passes through intact.',
    ),
    try: t(
      'Metti k a zero, poi a −1. Segui prima il ramo della correzione e poi la somma.',
      'Set k to zero and then to −1. Trace the correction branch and then the sum.',
    ),
    eq: 'y = x + F(x) · dy/dx = 1 + F′(x)',
    math: t(
      'Qui c’è un solo valore x = 2 e F(x) = kx. Con k = −0,5 il ramo restituisce −1 e la somma è 1. Una piccola variazione dell’ingresso viene dimezzata in uscita.',
      'Here we have one value x = 2 and F(x) = kx. At k = −0.5 the branch returns −1 and the sum is 1. A small input change is halved at the output.',
    ),
    limit: t(
      'Per vettori della stessa dimensione il gradiente di ritorno attraversa la trasposta di I + J(F), dove J(F) raccoglie le derivate di F. Il percorso diretto facilita il flusso. Con k = −1 i termini si cancellano esattamente. Una scorciatoia da sola non garantisce di preservare informazione o gradiente.',
      'For vectors of the same size the backward gradient passes through the transpose of I + J(F), where J(F) collects the derivatives of F. The direct path helps flow. At k = −1 the terms cancel exactly. A shortcut alone cannot guarantee preservation of information or gradients.',
    ),
  },
  autoencoder: {
    title: t('Autoencoder · Un collo di bottiglia', 'Autoencoder · A bottleneck'),
    lead: t(
      'Devi inviare due intensità, ma il cavo porta un solo valore. Il codificatore invia la media e il decodificatore la ripete due volte. Un autoencoder impara entrambe le trasformazioni riducendo la distanza tra originali e ricostruzioni.',
      'You must send two intensities but the cable carries one value. The encoder transmits their mean and the decoder repeats it twice. A trained autoencoder would learn both transformations by reducing the distance between originals and reconstructions.',
    ),
    try: t(
      'Porta il secondo pixel a 2. Quando è sufficiente un solo numero?',
      'Set the second pixel to 2. When is a single number enough?',
    ),
    eq: 'z = (a + b)/2 · x̂ = (z, z) · MSE = (a − b)²/4',
    math: t(
      'Con (2, 6) invii 4 e ricostruisci (4, 4). Entrambi gli scarti al quadrato sono 4. Se scambi l’ordine dei pixel il codice resta uguale. Nessun decodificatore che riceve soltanto z può sempre recuperare l’ordine.',
      'With (2, 6) you send 4 and recover (4, 4). Both squared errors are 4. Swapping the pixels leaves the code unchanged. No decoder receiving only z can always recover the order.',
    ),
    limit: t(
      'La perdita media per pixel è minima sulla diagonale per z uguale alla media. La derivata della perdita rispetto a z è 2z − a − b. Per parlare di compressione in bit devi anche quantizzare il codice e specificare con quale distribuzione lo descrivi.',
      'On the diagonal, mean loss per pixel is minimized at the mean because its derivative with respect to z is 2z − a − b. To discuss compression in bits you must also quantize the code and specify a distribution to encode it.',
    ),
  },
  vae: {
    title: t('VAE · Un codice con incertezza', 'VAE · An uncertain code'),
    lead: t(
      'Per disegnare una foglia nuova vorresti spostarti fra esempi già visti. Un autoencoder variazionale associa a ciascun esempio una distribuzione di codici q(z|x). Il decodificatore impara a ricostruire da codici estratti da quella distribuzione. Per generare puoi partire dalla distribuzione di riferimento p(z).',
      'To draw a new leaf you would like to move between familiar examples. A variational autoencoder assigns each example a distribution of codes q(z|x). The decoder learns to reconstruct from draws from that distribution. To generate you can start from the reference distribution p(z).',
    ),
    try: t(
      'Cambia la media. Osserva tre possibili valori di ε, scelti per il confronto.',
      'Move the mean. Inspect three possible values of ε chosen for comparison.',
    ),
    eq: 'z = μ + σε · KL₂(N(μ, 1) ‖ N(0, 1)) = μ² / (2 ln 2)',
    math: t(
      'Qui σ = 1 e il riferimento è la normale standard. Se μ = 1 e ε = −1 il codice estratto vale zero. La divergenza resta circa 0,721 bit perché confronta le intere distribuzioni. In addestramento ε viene campionato da una normale standard.',
      'Here σ = 1 and the reference is standard normal. At μ = 1 and ε = −1 the sampled code is zero. Divergence stays near 0.721 bits because it compares whole distributions. In training ε is sampled from a standard normal.',
    ),
    limit: t(
      'Per dati discreti, il negativo del limite inferiore sull’evidenza (ELBO) in bit somma E_q[−log₂ p(x|z)] e KL₂(q(z|x) ‖ p(z)). Supera o eguaglia −log₂ p(x) perché la differenza è KL₂(q(z|x) ‖ p(z|x)). Il diagramma isola il secondo costo. Ridurlo da solo può rendere il codice indipendente dall’ingresso.',
      'For discrete data the negative evidence lower bound (ELBO) in bits adds E_q[−log₂ p(x|z)] to KL₂(q(z|x) ‖ p(z)). It upper-bounds −log₂ p(x) because the gap is KL₂(q(z|x) ‖ p(z|x)). The diagram isolates the second cost. Minimizing it alone may make the code independent of the input.',
    ),
  },
  gan: {
    title: t('GAN · Due apprendisti', 'GAN · Two learners'),
    lead: t(
      'Un falsario mostra una foglia disegnata a un esperto. L’esperto impara a distinguere esempi reali e prodotti. Il falsario riceve un segnale attraverso il giudizio dell’esperto. In una GAN si alternano gli aggiornamenti di due reti, generatore e discriminatore.',
      'An illustrator shows a synthetic leaf to an expert. The expert learns to distinguish real and generated examples. The illustrator receives a signal through the expert’s judgement. A GAN alternates updates of two networks, a generator and a discriminator.',
    ),
    try: t(
      'Ferma il discriminatore e sposta il solo punto generato. Quale direzione riduce il costo?',
      'Freeze the discriminator and move the single generated point. Which direction reduces cost?',
    ),
    eq: 'D(θ) = σ(θ) · L = −log₂ D(θ) · dL/dθ = (D − 1)/ln 2',
    math: t(
      'Qui il generatore emette θ e il discriminatore applica una sigmoide. Con θ = 0 assegna 1/2 alla classe reale. Il generatore paga un bit con la perdita non saturante. Aumentando θ migliora il giudizio di questo discriminatore.',
      'Our generator emits θ and the discriminator applies a sigmoid. At θ = 0 it assigns 1/2 to the real class. The generator pays one bit under the non-saturating loss. Increasing θ improves this discriminator’s judgement.',
    ),
    limit: t(
      'Con classi bilanciate, massimizzando punto per punto p_dati log D + p_G log(1 − D) si trova D* = p_dati/(p_dati + p_G) dove la somma è positiva. Se le distribuzioni coincidono il giudizio ottimo è 1/2. Anche un giudice incapace potrebbe rispondere così. Questo costo di classificazione non misura la lunghezza di un codice per la foglia.',
      'With balanced classes, pointwise maximization of p_data log D + p_G log(1 − D) yields D* = p_data/(p_data + p_G) wherever the sum is positive. Matching distributions give optimal judgement 1/2. A poor judge might also give that answer. This classification cost does not measure a code length for the leaf.',
    ),
  },
  diffusione: {
    title: t('Diffusione · Recuperare un segnale', 'Diffusion · Recovering a signal'),
    lead: t(
      'Immagina di aggiungere nebbia a una fotografia in tanti piccoli passi. Durante l’addestramento conosci la fotografia iniziale e il rumore aggiunto. Una rete può imparare a stimare il rumore da un’immagine alterata e dal livello di rumore. In generazione si parte da rumore e si applicano transizioni inverse apprese.',
      'Imagine adding fog to a photo in many small steps. During training you know the original and the noise added. A network can learn to estimate noise from a corrupted image and the noise level. Generation starts from noise and applies learned reverse transitions.',
    ),
    try: t(
      'Confronta l’errore finale con stima esatta e con una piccola imprecisione.',
      'Compare the final error for an exact estimate and a slightly inaccurate one.',
    ),
    eq: 'xₜ = √ᾱ x₀ + √(1 − ᾱ) ε · x̂₀ = (xₜ − √(1 − ᾱ) ε̂)/√ᾱ',
    math: t(
      'Tieni fissi il pixel x₀ = 2 e un rumore ε = −1. Con ᾱ = 0,2 un errore +0,2 sulla stima del rumore diventa −0,4 sul pixel. Il rumore pesa il doppio del segnale.',
      'Hold pixel x₀ = 2 and noise ε = −1 fixed. At ᾱ = 0.2 an error of +0.2 in the noise estimate becomes −0.4 on the pixel. Noise has twice the signal coefficient.',
    ),
    limit: t(
      'Sostituendo la prima formula nella seconda si ottiene un errore −√((1 − ᾱ)/ᾱ)(ε̂ − ε). Ogni fotogramma usa la formula marginale con lo stesso rumore per isolare questo effetto. Una traiettoria di diffusione campionerebbe incrementi successivi. La stima del rumore sotto perdita quadratica tende alla media condizionata.',
      'Substitution gives error −√((1 − ᾱ)/ᾱ)(ε̂ − ε). Each frame uses the marginal formula with shared noise to isolate this effect. A diffusion trajectory would sample successive increments. Squared-error noise prediction targets the conditional mean.',
    ),
  },
  qlearning: {
    title: t('Q-learning · Il valore di una strada', 'Q-learning · The value of a road'),
    lead: t(
      'Un corriere ha due strade. Una consegna vicina dà un punto oggi e lascia il mezzo davanti al prossimo cliente. Per valutarla serve anche il valore delle opzioni future. Q(s,a) stima il ritorno scontato di una scelta nello stato s, proseguendo in modo ottimale.',
      'A courier has two routes. One delivery gives a point today and leaves the van near the next customer. Its value includes future options. Q(s,a) estimates the discounted return for a choice in state s followed by optimal actions.',
    ),
    try: t(
      'Azzera lo sconto γ. Quanto conta ora il cliente successivo?',
      'Set discount γ to zero. How much does the next customer matter now?',
    ),
    eq: 'δ = r + γ maxₐ Q(s′, a) − Q(s, a) · Q′(s, a) = Q(s, a) + αδ',
    math: t(
      'Qui r = 1 e il migliore valore successivo resta 3. Con γ = 1/2 il bersaglio è 2,5. Partendo da zero e correggendo metà dello scarto, i primi due valori sono 1,25 e 1,875.',
      'Here r = 1 and the best next value stays at 3. With γ = 1/2 the target is 2.5. Starting at zero and correcting half the gap gives 1.25 and 1.875 in the first two updates.',
    ),
    limit: t(
      'α regola la parte di scarto da correggere, γ il peso del futuro. Con bersaglio fisso lo scarto si moltiplica per 1 − α a ogni visita. Nella pratica anche il valore successivo cambia. Alla fine di un episodio il futuro vale zero. Il massimo usa l’azione migliore stimata anche se durante l’esplorazione si è seguita una strada diversa.',
      'α controls the fraction of the gap to correct and γ the weight of the future. With a fixed target the gap is multiplied by 1 − α at every visit. In practice the next value changes too. At a terminal state future value is zero. The maximum uses the estimated best action even when exploration took a different route.',
    ),
  },
  policy: {
    title: t('Policy gradient · Cambiare abitudine', 'Policy gradient · Changing habits'),
    lead: t(
      'Invece di assegnare un valore a ogni strada, puoi imparare direttamente quanto spesso sceglierla. Una politica π associa allo stato una distribuzione sulle azioni. Una consegna buona rispetto alle attese suggerisce di ripetere più spesso la scelta.',
      'You can learn how often to pick each route directly. A policy π assigns a distribution over actions to each state. A delivery that goes better than expected suggests taking that action more often.',
    ),
    try: t(
      'Assegna un vantaggio negativo alla strada A. Che cosa succede alla sorpresa di sceglierla di nuovo?',
      'Give route A a negative advantage. What happens to the surprise of taking it again?',
    ),
    eq: 'p = σ(θ) · ∂ ln p / ∂θ = 1 − p · θ′ = θ + η Aₜ(1 − p)',
    math: t(
      'Parti da θ = 0 e osserva l’azione A. Con vantaggio 2 e passo 1, il nuovo parametro è 1. La probabilità di A sale da 1/2 a circa 0,731. Il suo costo ideale scende da 1 a circa 0,452 bit.',
      'Start from θ = 0 and observe action A. With advantage 2 and step size 1, the new parameter is 1. The probability of A rises from 1/2 to about 0.731. Its ideal cost falls from 1 to about 0.452 bits.',
    ),
    limit: t(
      'Per un riferimento b che dipende solo dallo stato, la media di b∇ ln π è b∇Σπ = 0. Sottrarlo al ritorno può ridurre la varianza senza spostare la media del gradiente. Nell’RLHF classico un modello di ricompensa deriva da preferenze umane e una penalità KL può limitare lo scostamento dalla politica iniziale. Il premio non equivale alla verità.',
      'For a baseline b depending only on the state, the mean of b∇ ln π is b∇Σπ = 0. Subtracting it from the return can reduce variance without shifting the mean gradient. In classic RLHF a reward model learns from human preferences and a KL penalty can limit drift from the initial policy. Reward does not imply truth.',
    ),
  },
};
