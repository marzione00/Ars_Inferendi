import { links } from '../common/fonti.js';
import { localize as t } from '../i18n/locale.js';
import { escapeText } from '../common/diagram.js';

const books = [
  ['MacKay', links.indiceMacKay],
  ['Murphy I', links.murphy1],
  ['Murphy II', links.murphy2],
];
export function readings(chapters) {
  return chapters
    .flatMap((number, index) => {
      if (!number) return [];
      const [author, url] = books[index];
      return [`<a href="${url}">${author} · ${t('cap.', 'ch.')} ${number}</a>`];
    })
    .join(' · ');
}

// Le domande precedono il conto. I capitoli indicano il principio matematico
// da riprendere, anche quando il caso moderno è un'applicazione originale.
const note = (chapters, it, en) => ({ chapters, copy: t(it, en) });
const notes = {
  bit: note(
    [2, 6],
    [
      'Il costo di una risposta affermativa',
      'Se chiediamo subito se la chiave si trovi nel sesto cassetto, la risposta affermativa ha probabilità ⅛ e vale tre bit. Quella negativa lascia ancora sette cassetti da esaminare e vale appena 0,193 bit. Il vantaggio occasionale di trovare subito la chiave si paga con una riduzione dell’informazione media.',
    ],
    [
      'The cost of an affirmative answer',
      'If we ask straight away whether the key is in the sixth drawer, a yes has probability ⅛ and carries three bits. A no leaves seven drawers to examine and carries only 0.193 bits. The occasional advantage of finding the key immediately comes at the expense of the average information gained.',
    ],
  ),
  entropia: note(
    [4, 6],
    [
      'Mille giorni a Helion-9',
      'Per mille giornate indipendenti a Helion-9 il totale atteso è dieci volte la sorpresa della pioggia più novecentonovanta volte quella del sole, circa 81 bit. Questa cifra riguarda la media su tutti i diari possibili. Un particolare diario può discostarsene sensibilmente.',
    ],
    [
      'A thousand days at Helion-9',
      'For a thousand independent days at Helion-9 the expected total is ten times the surprise of rain plus nine hundred and ninety times the surprise of sunshine, about 81 bits. This is an average over all possible diaries. An individual record may depart considerably from it.',
    ],
  ),
  bayes: note(
    [3, 2],
    [
      'Quanto vale un indizio?',
      'Se, tenuto conto degli indizi già raccolti, un nuovo segnale è quattro volte più probabile sotto A che sotto B, moltiplica per quattro il rapporto A/B. Sulla scala log₂ aggiungi due bit di evidenza. Con rapporti iniziali 1 a 8 arrivi solo a 1 a 2.',
    ],
    [
      'How much is a clue worth?',
      'If, given the clues already collected, a new signal is four times as likely under A as under B, multiply the odds A/B by four. On a log₂ scale add two bits of evidence. Starting at 1 to 8, you still only reach 1 to 2.',
    ],
  ),
  compressione: note(
    ['5–6', 6],
    [
      'Un quarto di bit si può spedire?',
      'Una previsione di 0,84 costa circa un quarto di bit quando si avvera. In un codice aritmetico restringi l’intervallo al suo 84%. Solo alla fine scegli abbastanza cifre binarie per indicare un intervallo binario che vi stia tutto dentro.',
    ],
    [
      'Can you send a quarter bit?',
      'A forecast of 0.84 costs about a quarter bit when it comes true. An arithmetic code narrows the interval to 84% of its width. Only at the end do you choose enough binary digits to specify a binary interval that fits entirely inside it.',
    ],
  ),
  canale: note(
    [9, 6],
    [
      'Perché ripetere costa?',
      'Tre copie portano un solo bit utile ogni tre usi del canale. Con errori indipendenti al 10%, il voto riduce l’errore al 2,8%. Se il disturbo inverte sempre le copie insieme, il voto non migliora nulla.',
    ],
    [
      'Why does repetition cost something?',
      'Three copies carry one useful bit per three channel uses. With independent 10% errors, voting lowers the error to 2.8%. If the noise always flips copies together, voting gains nothing.',
    ],
  ),
  mutua: note(
    [8, 6],
    [
      'Un sensore sempre al contrario è inutile?',
      'Con un ingresso equo, una lettura sempre invertita lascia zero dubbi una volta nota la regola. Trasmette un bit. Un sensore che sbaglia a caso metà delle volte ne trasmette zero.',
    ],
    [
      'Is an upside-down sensor useless?',
      'With fair input, a reading that is always reversed leaves no doubt once you know the rule. It conveys one bit. A sensor that flips independently half the time conveys zero.',
    ],
  ),
  regressione: note(
    [41, 11],
    [
      'Quando un quadrato diventa un costo in bit?',
      'Supponi che il rumore segua una campana di Gauss con scarto tipico σ costante. Rispetto al centro, uno scarto di σ aggiunge 1/(2 ln 2) ≈ 0,72 bit. A due σ il sovraccosto quadruplica.',
    ],
    [
      'When does a square become a bit cost?',
      'Assume Gaussian noise with fixed standard deviation σ. Compared with the centre, an error of one σ adds 1/(2 ln 2) ≈ 0.72 bits. At two σ the extra cost quadruples.',
    ],
  ),
  classificazione: note(
    [2, 6],
    [
      'A parità di accuratezza, chi comprime meglio?',
      'Per una scheda salva le due previsioni del 60% e del 99% costano 0,737 e 0,014 bit. Per una scheda perduta salgono a 1,322 e 6,644 bit. Nel conto entrano tutte e dieci le schede.',
    ],
    [
      'At equal accuracy, who compresses better?',
      'For a saved card the two predictions of 60% and 99% cost 0.737 and 0.014 bits. For a lost card the costs rise to 1.322 and 6.644 bits. All ten cards count.',
    ],
  ),
  alberi: note(
    [8, 18],
    [
      'Basta una foglia pura?',
      'Otto esempi, quattro per classe. Isolare un solo positivo lascia sette esempi con rapporto 3 a 4. Il guadagno vale 1 − (7/8)H₂(3/7) ≈ 0,138 bit. Pesa ogni foglia per la sua frequenza.',
    ],
    [
      'Is one pure leaf enough?',
      'Take eight examples, four per class. Isolating a single positive leaves seven examples split 3 to 4. Gain is 1 − (7/8)H₂(3/7) ≈ 0.138 bits. Weight each leaf by its frequency.',
    ],
  ),
  gruppi: note(
    [20, 21],
    [
      'Quanto costa il nome del gruppo?',
      'Con quattro gruppi equiprobabili l’etichetta costa due bit. Se raddoppi i centri e restano equiprobabili ne spendi tre. Per giustificare la scelta devi considerare anche il costo dei centri e dei residui.',
    ],
    [
      'What does a cluster name cost?',
      'With four equally likely groups the label costs two bits. Double the centres and keep equal frequencies and it costs three. To justify the choice also account for encoding the centres and residuals.',
    ],
  ),
  grafi: note(
    [16, 3],
    [
      'Due indizi valgono il doppio?',
      'Una copia esatta della lettura S ha H(copia ∣ S) = 0. Contarla due volte come prova indipendente raddoppia artificialmente il logaritmo del rapporto di verosimiglianza. Cerca il genitore comune.',
    ],
    [
      'Do two clues count twice?',
      'An exact copy of reading S has H(copy ∣ S) = 0. Counting it twice as independent evidence artificially doubles the log likelihood ratio. Look for the common parent.',
    ],
  ),
  complessita: note(
    [28, 6],
    [
      'Quando si ripaga una regola?',
      'Inviare una regola costa 80 bit. Se fa risparmiare in media 0,2 bit per nuovo simbolo, a 400 simboli pareggi. Devi includere nel conto anche la regola scelta dopo aver visto i dati.',
    ],
    [
      'When does a rule pay for itself?',
      'Sending a rule costs 80 bits. If it saves 0.2 bits per new symbol on average, you break even at 400. Include the rule you selected after seeing the data in the bill.',
    ],
  ),
  rete: note(
    [44, 13],
    [
      'Cosa indica il segno del gradiente?',
      'Per un esito positivo con probabilità q = 1/4 paghi due bit. La derivata della perdita rispetto al logit è (q − 1)/ln 2, negativa. Aumentare il logit di poco riduce il costo.',
    ],
    [
      'What does the gradient sign tell you?',
      'A positive outcome at q = 1/4 costs two bits. The derivative of loss with respect to the logit is (q − 1)/ln 2, which is negative. Raising the logit slightly reduces the cost.',
    ],
  ),
  generazione: note(
    [6, 15, 22],
    [
      'Quanto è rara una sequenza?',
      'Tre scelte con probabilità condizionate 1/2, 1/4 e 1/2 danno 1/16. Basta sommare 1 + 2 + 1 bit. Le scelte possono dipendere dal passato.',
    ],
    [
      'How rare is a sequence?',
      'Three choices with conditional probabilities 1/2, 1/4 and 1/2 yield 1/16. Just add 1 + 2 + 1 bits. Each choice can depend on the past.',
    ],
  ),
  ngrammi: note(
    [8, 15],
    [
      'Quanto aiuta l’ultima parola?',
      'Se un verbo passa da 1/8 a 1/2 dopo il nome risparmi due bit su quel caso. Con probabilità vere, la media dei risparmi su tutte le coppie è l’informazione mutua.',
    ],
    [
      'How much does the last word help?',
      'If a verb rises from 1/8 to 1/2 after the noun you save two bits on that case. With true probabilities the mean saving over all pairs is mutual information.',
    ],
  ),
  smoothing: note(
    [3, 4, 3],
    [
      'Quanto costa lasciare una porta aperta?',
      'Assegnare l’1% a un esito mai visto porta la sua sorpresa a circa 6,64 bit. Se moltiplichi tutte le vecchie probabilità per 0,99, ogni vecchio esito paga circa 0,0145 bit in più.',
    ],
    [
      'What does leaving a door open cost?',
      'Giving an unseen outcome 1% brings its surprise to about 6.64 bits. Scaling all previous probabilities by 0.99 adds about 0.0145 bits to each old outcome.',
    ],
  ),
  bpe: note(
    [5, 1],
    [
      'Meno token significa meno bit?',
      'Dieci token da due bit costano quanto cinque da quattro. Confronta i bit totali a parità di testo e conta il dizionario se il destinatario non lo conosce.',
    ],
    [
      'Do fewer tokens mean fewer bits?',
      'Ten two-bit tokens cost as much as five four-bit tokens. Compare total bits on identical text and include the dictionary if the recipient lacks it.',
    ],
  ),
  matrici: note(
    [8, 7],
    [
      'Due indici restano distinguibili?',
      'Scegli a caso fra due indici equiprobabili. Il vettore one-hot rivela un bit sulla scelta. Se le due righe di E sono uguali, il vettore in uscita rivela zero bit.',
    ],
    [
      'Do two indices remain distinguishable?',
      'Choose between two equally likely indices. The one-hot vector reveals one bit about the choice. If the two rows of E match, the output vector reveals zero bits.',
    ],
  ),
  duplicati: note(
    [8, 4],
    [
      'Quanti esempi nuovi hai davvero?',
      'Due copie esatte di un documento casuale X hanno insieme entropia H(X), perché H(X ∣ X) = 0. Se una entra nel test e l’altra nell’addestramento, il punteggio può premiare il ricordo.',
    ],
    [
      'How many fresh examples do you really have?',
      'Two exact copies of a random document X have joint entropy H(X), since H(X ∣ X) = 0. If one enters the test set and the other the training set, the score may reward recall.',
    ],
  ),
  perplessita: note(
    [4, 6, 22],
    [
      'Da otto a quattro, quanto hai guadagnato?',
      'La perplessità dimezzata corrisponde a un bit in meno per token. Su mille token risparmi mille bit ideali. Tieni fissi testo, vocabolario e segmentazione.',
    ],
    [
      'From eight to four, what did you gain?',
      'Halving perplexity saves one bit per token. Over a thousand tokens that saves a thousand ideal bits. Keep text, vocabulary and tokenisation fixed.',
    ],
  ),
  derivata: note(
    ['44', '8'],
    [
      'Quali unità ha una pendenza?',
      'Se la perdita è in bit e la derivata vale −2, aumentare il peso di 0,01 fa risparmiare circa 0,02 bit al primo ordine. Verifica dimezzando il passo.',
    ],
    [
      'What are the units of slope?',
      'For a loss in bits with derivative −2, adding 0.01 to a weight saves about 0.02 bits to first order. Check by halving the step.',
    ],
  ),
  xor: note(
    ['8', '13'],
    [
      'Due indizi inutili da soli possono bastare?',
      'Due bit equi indipendenti danno uno XOR equo. Conoscere solo il primo lascia un bit di dubbio. Conoscerli entrambi lo elimina. Il guadagno dipende da ciò che già sai.',
    ],
    [
      'Can two individually useless clues suffice?',
      'Two independent fair bits have a fair XOR. Knowing the first leaves one bit of doubt. Knowing both removes it. Gain depends on what you already know.',
    ],
  ),
  mlp: note(
    ['8', '13'],
    [
      'Cosa si perde quando si azzerano i negativi?',
      'Su ingressi equiprobabili −2, −1, 1, 2 una ReLU produce 0, 1, 2 con frequenze 1/2, 1/4, 1/4. Restano 1,5 dei due bit. Il segno è ancora riconoscibile.',
    ],
    [
      'What is lost by zeroing negatives?',
      'On equally likely inputs −2, −1, 1, 2 a ReLU produces 0, 1, 2 with frequencies 1/2, 1/4, 1/4. It retains 1.5 of the two bits. The sign is still identifiable.',
    ],
  ),
  softmax: note(
    ['2', '10'],
    [
      'Quanto valgono due logit distanti ln 2?',
      'Il rapporto delle probabilità vale due. Il candidato favorito costa un bit in meno dell’altro se si verifica, anche in presenza di altri candidati.',
    ],
    [
      'What does a logit gap of ln 2 buy?',
      'The probability ratio is two. Observing the favourite costs one bit less than observing the other, even with more candidates.',
    ],
  ),
  ottimizzatori: note(
    ['44', '8'],
    [
      'Dove misuri il beneficio di un passo?',
      'Un calo di 0,03 bit per esempio vale tre bit su cento esempi. Ripeti il conto su dati esclusi dall’aggiornamento. Il segno del guadagno può cambiare.',
    ],
    [
      'Where do you measure a step’s benefit?',
      'A drop of 0.03 bits per example saves three bits on a hundred examples. Repeat on data excluded from the update. The sign of the gain can change.',
    ],
  ),
  vettori: note(
    ['8', '15'],
    [
      'Quando due parole diventano indistinguibili?',
      'Se due parole equiprobabili hanno lo stesso vettore, dal solo vettore resta un bit di dubbio. Se predicono gli stessi contesti, fonderle può lasciare invariato il costo predittivo.',
    ],
    [
      'When do two words become indistinguishable?',
      'Two equally likely words mapped to one vector leave one bit of doubt given only the vector. If they predict identical contexts, merging them can leave predictive cost unchanged.',
    ],
  ),
  rnn: note(
    ['8', '15'],
    [
      'Una traccia piccola significa poca informazione?',
      'Due stati +0,001 e −0,001 distinguibili ed equiprobabili codificano ancora un bit. Arrotondali a due decimali. Entrambi diventano zero e quel bit scompare.',
    ],
    [
      'Does a tiny trace mean little information?',
      'Two distinguishable, equally likely states +0.001 and −0.001 still encode a bit. Round to two decimals. Both become zero and that bit vanishes.',
    ],
  ),
  bptt: note(
    ['44', '15'],
    [
      'Un gradiente dimezzato perde un bit?',
      'Dopo sei fattori 1/2 la sensibilità è 1/64. Questo è un rapporto fra derivate. Per misurare memoria predittiva confronta la sorpresa con e senza l’indizio remoto.',
    ],
    [
      'Does halving a gradient lose a bit?',
      'After six factors of 1/2 sensitivity is 1/64. This is a derivative ratio. To measure predictive memory compare surprise with and without the distant clue.',
    ],
  ),
  lstm: note(
    ['8', '15'],
    [
      'La porta dimentica il 10% dei bit?',
      'Con f = 0,9 e nessuna nuova scrittura, dopo dieci passi resta il 35% circa dell’ampiezza. Per contare i bit chiedi quanti stati iniziali sono ancora distinguibili alla precisione scelta.',
    ],
    [
      'Does the gate forget 10% of the bits?',
      'With f = 0.9 and no new writes, about 35% of the amplitude remains after ten steps. To count bits ask which starting states remain distinguishable at the chosen precision.',
    ],
  ),
  gru: note(
    ['8', '15'],
    [
      'Una media conserva la provenienza?',
      'Mescola a metà vecchio stato e candidato. Le coppie (0, 1) e (1, 0) producono entrambe 1/2. Se sono equiprobabili, l’uscita lascia un bit di dubbio sull’ordine.',
    ],
    [
      'Does averaging preserve origin?',
      'Mix old state and candidate equally. Pairs (0, 1) and (1, 0) both give 1/2. If equally likely, the output leaves one bit of doubt about order.',
    ],
  ),
  encoder: note(
    ['8', '15'],
    [
      'Quando un riassunto è sufficiente?',
      'Se al nome «cane» seguono «nero» e «bianco» con pari frequenza, il nome da solo lascia un bit d’incertezza sul colore. Un codice che conserva anche il colore elimina quel bit. La sufficienza dipende dalla domanda.',
    ],
    [
      'When is a summary sufficient?',
      'If “cane” is followed equally often by “nero” and “bianco”, the noun alone leaves one bit of uncertainty about colour. A code retaining colour removes that bit. Sufficiency depends on the question.',
    ],
  ),
  additiva: note(
    ['8', '15'],
    [
      'Come confronti due allineamenti?',
      'Due pesi 1/2 e 1/2 danno un bit sulla posizione. Con 0,9 e 0,1 scendi a 0,469 bit. Per giudicare la traduzione misura separatamente la probabilità della parola giusta.',
    ],
    [
      'How do you compare alignments?',
      'Weights 1/2 and 1/2 give one bit over positions. At 0.9 and 0.1 this drops to 0.469 bits. To judge translation separately measure the correct word’s probability.',
    ],
  ),
  qkv: note(
    ['8', '15'],
    [
      'Quattro indirizzi, un solo messaggio?',
      'Se quattro posizioni hanno lo stesso valore V, qualsiasi media pesata restituisce V. Con punteggi finiti e senza maschera l’entropia dei pesi può variare da quasi zero a due bit senza spostare l’uscita.',
    ],
    [
      'Four addresses, one message?',
      'If four positions share value V, any weighted average returns V. With finite scores and no mask the entropy of the weights can vary from nearly zero to two bits without changing the output.',
    ],
  ),
  attenzione: note(
    ['8', '15'],
    [
      'Quante posizioni contano davvero?',
      'Con pesi 1/2, 1/4, 1/4 l’entropia vale 1,5 bit. La distribuzione equivale per entropia a circa 2,83 posizioni uniformi. Non indica quante parole siano necessarie alla risposta.',
    ],
    [
      'How many positions really count?',
      'Weights 1/2, 1/4, 1/4 have entropy 1.5 bits. That matches about 2.83 equally weighted positions. It does not say how many words the answer needs.',
    ],
  ),
  causalita: note(
    ['6', '15', '22'],
    [
      'Perché nascondere la risposta?',
      'Mostrare il token da prevedere permette in teoria di copiarlo a costo zero. Un destinatario che deve decodificarlo conosce solo il passato. Chiedi se può ricostruire la stessa previsione.',
    ],
    [
      'Why hide the answer?',
      'Showing the target would in principle allow copying at zero cost. A recipient decoding it knows only the past. Can they reconstruct the same prediction?',
    ],
  ),
  teste: note(
    ['8', '15'],
    [
      'Due teste danno due volte l’informazione?',
      'Se sono copie, la seconda non aggiunge informazioni data la prima. Spegnerne una può comunque cambiare il risultato, perché la proiezione finale somma contributi appresi.',
    ],
    [
      'Do two heads give twice the information?',
      'For identical copies the second adds no information given the first. Switching one off can still change the result because the output projection combines learned contributions.',
    ],
  ),
  blocco: note(
    ['8', '15'],
    [
      'Il residuo salva sempre l’ingresso?',
      'Se F(x) = −x, la somma x + F(x) vale sempre zero. Per un ingresso binario equo perdi un bit anche con un collegamento diretto. Cerca le collisioni.',
    ],
    [
      'Does a residual always save the input?',
      'If F(x) = −x, the sum x + F(x) is always zero. For fair binary input a bit is lost despite the skip path. Look for collisions.',
    ],
  ),
  famiglie: note(
    ['8', '15'],
    [
      'Puoi confrontare due perdite con indizi diversi?',
      'Se sono possibili soltanto due token equiprobabili, senza contesto ciascuno costa un bit. Se la parola seguente lo ripete, leggerla azzera il dubbio. Il completamento di un buco e la previsione causale rispondono a domande diverse.',
    ],
    [
      'Can you compare losses with different clues?',
      'With only two equally likely tokens, each costs one bit without context. If the next word repeats it, reading that word removes all doubt. Filling a gap and causal prediction answer different questions.',
    ],
  ),
  lessico: note(
    ['5', '15'],
    [
      'Quanto costa un indice?',
      'Per 26 simboli servono cinque bit a lunghezza fissa. Il modello uniforme costa log₂ 26 ≈ 4,70 bit per simbolo in media ideale. La differenza è log₂(32/26), perché sei dei 32 codici binari restano inutilizzati.',
    ],
    [
      'How much does an index cost?',
      'For 26 symbols a fixed field needs five bits. A uniform model costs an ideal log₂ 26 ≈ 4.70 bits per symbol. The gap is log₂(32/26), since six of the 32 binary codes go unused.',
    ],
  ),
  bersagli: note(
    ['6', '15', '22'],
    [
      'Il punto finale conta?',
      'Se dopo il verbo il punto ha probabilità 1/4, ometterlo dal conto risparmia artificialmente due bit. Decidi prima quali token valuti e mantienili uguali nei confronti.',
    ],
    [
      'Does the full stop count?',
      'If a full stop after the verb has probability 1/4, skipping it artificially saves two bits. Fix the scored tokens in advance and keep them identical in comparisons.',
    ],
  ),
  forward: note(
    ['44', '15'],
    [
      'Se tutti i punteggi salgono, il modello migliora?',
      'Aggiungi 10 a tutti i logit. Numeratore e denominatore della softmax si moltiplicano per lo stesso fattore. Probabilità e costo in bit restano uguali.',
    ],
    [
      'If all scores rise, does prediction improve?',
      'Add 10 to every logit. Softmax numerator and denominator scale by the same factor. Probabilities and bit cost stay the same.',
    ],
  ),
  addestramento: note(
    ['41', '8'],
    [
      'Quanto ha imparato dopo cinque passi?',
      'Sottrai il costo finale da quello iniziale sugli stessi token di controllo. Un guadagno di mezzo bit per token moltiplica per √2 la media geometrica delle probabilità assegnate alle risposte.',
    ],
    [
      'What changed after five steps?',
      'Subtract the final cost from the initial cost on the same validation tokens. Saving half a bit per token multiplies the geometric mean probability assigned to answers by √2.',
    ],
  ),
  campionamento: note(
    ['2', '15', '22'],
    [
      'Quanto rischi escludendo un candidato?',
      'Se tronchi la lista a due parole e quella vera è terza, la nuova distribuzione le dà probabilità zero. La sua sorpresa è infinita. Distingui la regola di estrazione dal modello valutato.',
    ],
    [
      'What is the risk of dropping a candidate?',
      'If you keep two words and the actual one ranks third, the new distribution gives it zero probability. Its surprise is infinite. Distinguish the sampling rule from the model being scored.',
    ],
  ),
  completa: note(
    ['6', '15', '22'],
    [
      'Un verbo giusto basta?',
      'Indovinare il verbo con probabilità 0,51 o 0,99 dà lo stesso successo. Il primo costa circa 0,97 bit, il secondo 0,0145. Controlla anche gli errori ad alta fiducia.',
    ],
    [
      'Is getting the verb right enough?',
      'A correct verb at 0.51 or 0.99 counts as the same success. The first costs about 0.97 bits, the second 0.0145. Check confident errors too.',
    ],
  ),
  dimensioni: note(
    ['28', '6'],
    [
      'Più pesi valgono più conoscenza?',
      'Un milione di parametri a 16 bit richiede due milioni di byte senza metadati. Per stimare il beneficio misura a parte quanti bit risparmi sui dati esclusi dall’addestramento.',
    ],
    [
      'Do more weights mean more knowledge?',
      'One million parameters at 16 bits take two million bytes without metadata. Separately measure the benefit in bits saved on held-out data.',
    ],
  ),
  rope: note(
    ['8', '7'],
    [
      'Una rotazione cancella informazioni?',
      'Una rotazione di 90° si annulla con una di −90°. Su un insieme discreto e in aritmetica esatta le probabilità vengono solo riordinate. L’entropia resta uguale.',
    ],
    [
      'Does a rotation erase information?',
      'A 90° turn is undone by a turn of −90°. For a discrete set in exact arithmetic this merely rearranges probabilities. Entropy stays constant.',
    ],
  ),
  cache: note(
    ['8', '15'],
    [
      'Salvare la cache riduce la sorpresa?',
      'A parità di posizioni e pesi, riusare i risultati esatti lascia la stessa distribuzione. Raddoppiare i byte memorizzati può risparmiare calcoli con zero bit di guadagno predittivo.',
    ],
    [
      'Does caching reduce surprise?',
      'At fixed positions and weights, reusing exact results preserves the distribution. Doubling stored bytes may save computation with zero bits of predictive gain.',
    ],
  ),
  gqa: note(
    ['8', '15'],
    [
      'Condividere dimezza anche l’informazione?',
      'Passare da quattro a due gruppi KV dimezza quella memoria a dimensioni fisse. Se le coppie erano identiche puoi conservarne una copia senza perdita. Misura la variazione della log-loss quando differiscono.',
    ],
    [
      'Does sharing halve information too?',
      'Changing from four KV groups to two halves that memory at fixed dimensions. Identical pairs need only one copy without loss. Measure log-loss changes when they differ.',
    ],
  ),
  esperti: note(
    ['8', '13'],
    [
      'Il router usa tutti gli esperti?',
      'Con una scelta fra quattro esperti l’entropia delle destinazioni vale due bit per uso uniforme e zero se vince sempre lo stesso. È una misura del traffico, distinta dalla qualità del testo.',
    ],
    [
      'Does routing use all experts?',
      'Choosing one of four experts gives two bits of routing entropy under uniform use and zero when one always wins. It measures traffic separately from text quality.',
    ],
  ),
  quantizzazione: note(
    ['28', '6'],
    [
      'Quando conviene comprimere i pesi?',
      'Mille bit risparmiati una volta sono compensati da 0,1 bit in più per token su un testo di diecimila token. Questo confronto richiede che entrambe le versioni codifichino lo stesso testo.',
    ],
    [
      'When is weight compression worth it?',
      'A thousand bits saved once are offset by an extra 0.1 bits per token over ten thousand tokens. Both versions must encode the same text.',
    ],
  ),
  sft: note(
    ['41', '10'],
    [
      'Cosa insegna una dimostrazione?',
      'Portare una risposta dal 25% al 50% risparmia un bit su quella dimostrazione. Se era sbagliata, la perdita scende comunque. Misura separatamente la correttezza.',
    ],
    [
      'What does a demonstration teach?',
      'Moving an answer from 25% to 50% saves one bit on that demonstration. Even a wrong demonstration lowers loss this way. Measure correctness separately.',
    ],
  ),
  lora: note(
    ['28', '7'],
    [
      'Quanto costa una correzione?',
      'Per una matrice 100 × 100 una modifica di rango uno usa due vettori da 100 numeri. A 16 bit sono 3.200 bit da inviare se la base è condivisa. Resta da valutare la perdita.',
    ],
    [
      'How much does a correction cost?',
      'For a 100 × 100 matrix a rank-one change uses two 100-element vectors. At 16 bits this requires sending 3,200 bits given a shared base. You still need to evaluate loss.',
    ],
  ),
  rlhf: note(
    ['8', '6', '35'],
    [
      'Come leggi la distanza dalla politica iniziale?',
      'Con due risposte inizialmente equiprobabili, sceglierne sempre una dà KL di un bit rispetto alla base. Se l’obiettivo usa logaritmi naturali, lo stesso valore è ln 2 nat.',
    ],
    [
      'How far from the starting policy?',
      'With two initially equiprobable answers, always choosing one gives a KL of one bit from the baseline. With natural logs the same value is ln 2 nats.',
    ],
  ),
  dpo: note(
    ['3', '10'],
    [
      'Di quanto si sposta una preferenza?',
      'Se il rapporto fra le risposte passa da 1 a 4, il logaritmo del rapporto cresce di due bit. Per ottenere il punteggio naturale prima della scala β moltiplica per ln 2.',
    ],
    [
      'How far does preference move?',
      'If the odds between answers move from 1 to 4, log odds rise by two bits. Multiply by ln 2 to get the natural-log score before scaling by β.',
    ],
  ),
  rag: note(
    ['8', '6'],
    [
      'Quanto vale una fonte?',
      'Se la fonte porta la probabilità della risposta vera da 1/5 a 4/5, su quel caso risparmi due bit. Per parlare di informazione mutua condizionata occorrono le probabilità vere e la media su domande, fonti e risposte.',
    ],
    [
      'What is a source worth?',
      'If the source raises the probability of the right answer from 1/5 to 4/5, it saves two bits on that case. Conditional mutual information requires the true probabilities and an average over questions, sources and answers.',
    ],
  ),
  verifica: note(
    ['3', '5'],
    [
      'Quando chiedere conferma?',
      'Due previsioni con rischio d’errore 1% hanno la stessa entropia binaria. Se un errore costa cento volte di più, la scelta di chiedere conferma può cambiare. Specifica anche le conseguenze.',
    ],
    [
      'When should you ask for confirmation?',
      'Two predictions with 1% error risk have identical binary entropy. If one mistake costs a hundred times more the decision to ask can change. Specify the consequences too.',
    ],
  ),
  ieri: note(
    ['11', '3', '29'],
    [
      'Quanto si risparmia in un anno?',
      'Con il 60% di scarto residuo la lettura precedente vale 0,322 bit, e in un anno se ne risparmiano 117,5. Con il 90% se ne risparmiano 437. Con la valvola bloccata il livello non è più stazionario e questo conto non vale.',
    ],
    [
      'How much is saved in a year?',
      'With 60% of the deviation left the previous reading is worth 0.322 bits, and in a year 117.5 are saved. With 90% the saving is 437. With the valve stuck the level is no longer stationary and this calculation no longer applies.',
    ],
  ),
  estranee: note(
    ['8', '3'],
    [
      'Quanti bit porta una somiglianza?',
      'Trattando le cento coppie di livelli come indipendenti e gaussiane, dalla correlazione osservata di 0,708 si stimerebbero 0,503 bit al giorno, 50 in tutto. Sulle 99 coppie di variazioni la stessa formula ne dà 0,34 in tutto. Le due cisterne sono indipendenti e l’informazione mutua vera è nulla.',
    ],
    [
      'How many bits does a likeness carry?',
      'Treating the hundred pairs of levels as independent Gaussian draws, the observed correlation of 0.708 would suggest 0.503 bits a day, 50 in all. For the 99 pairs of daily changes the same formula gives 0.34 bits in all. The two cisterns are independent and their true mutual information is zero.',
    ],
  ),
  frazione: note(
    ['11', '3', '29'],
    [
      'Quanto aggiunge il passato lontano?',
      'Con d = 0,4 il giorno precedente vale da solo 0,424 bit. L’intero passato ne vale 0,525. Tutti gli altri giorni insieme aggiungono dunque 0,101 bit, un poco ciascuno.',
    ],
    [
      'How much does the distant past add?',
      'With d = 0.4 the day before is worth 0.424 bits by itself. The whole past is worth 0.525. All the other days together therefore add 0.101 bits, a little each.',
    ],
  ),
  orizzonte: note(
    ['8', '3', '29'],
    [
      'Quanto lontano arriva una lettura?',
      'La valvola lascia 0,100 bit a due giorni e 0,034 a tre. Una serie con d = 0,4 ne conserva 0,143 a dieci passi e 0,053 a cento. A cento passi la memoria lunga prevede ancora quanto la valvola fra il secondo e il terzo giorno.',
    ],
    [
      'How far does a reading reach?',
      'The valve leaves 0.100 bits at two days and 0.034 at three. A series with d = 0.4 keeps 0.143 at ten steps and 0.053 at a hundred. At a hundred steps long memory still predicts as well as the valve does between the second and the third day.',
    ],
  ),
  avanti: note(
    ['25', '3', '9'],
    [
      'Perché il terzo scatto di fila sorprende meno?',
      'A giorni indipendenti ogni scatto costa 2,737 bit. Nel nastro 0010111000 il quinto, il sesto e il settimo giorno ne costano 2,669, 2,431 e 2,301. Ogni scatto prepara il successivo, perché rende più probabile che piova ancora.',
    ],
    [
      'Why is the third signal in a row less surprising?',
      'With independent days every signal costs 2.737 bits. In the tape 0010111000 the fifth, sixth and seventh days cost 2.669, 2.431 and 2.301. Every signal prepares the next, because it makes it more probable that it is still raining.',
    ],
  ),
  indietro: note(
    ['25', '3', '9'],
    [
      'Quanto pesa ciò che venne dopo?',
      'La sera del quarto giorno, tenuto conto delle probabilità iniziali e dei segni ricevuti, il vantaggio dell’asciutto era di 1,155 bit. I sei giorni seguenti ne danno 1,811 a favore della pioggia. La differenza, 0,656 bit, corrisponde al 61,2%. I bit del passato e quelli del futuro si sommano.',
    ],
    [
      'How much does what came later weigh?',
      'On the fourth evening, taking into account the prior and the marks received, dry weather had an advantage of 1.155 bits. The six following days give 1.811 in favour of rain. The difference, 0.656 bits, corresponds to 61.2%. The bits of the past and those of the future add up.',
    ],
  ),
  cammino: note(
    ['25', '3', '9'],
    [
      'Perché vince la storia asciutta?',
      'Nel nastro 0010111000 quattro scatti e sei silenzi danno 4,164 bit a favore di dieci giorni di pioggia. Prima di leggere il nastro, però, una pioggia di dieci giorni era sfavorita di 4,848. La storia asciutta vince per 0,683 bit. Le storie intermedie pagano in più i passaggi.',
    ],
    [
      'Why does the dry story win?',
      'On tape 0010111000 four signals and six silences give 4.164 bits in favour of ten days of rain. Before the tape was read, however, ten days of rain were at a disadvantage of 4.848. The dry story wins by 0.683 bits. The stories in between pay for the passages as well.',
    ],
  ),
  regimi: note(
    ['22', '8', '29'],
    [
      'Quanto costa un solo cambiamento?',
      'A regolazione compiuta la catena paga 4,798 bit per passare al livello basso e 1,426 per i ventisette anni in cui poteva farlo e non l’ha fatto, 6,224 in tutto. Indicare l’anno fra i 99 possibili ne costerebbe 6,629. Il costo della data è dunque compreso in quello dei passaggi.',
    ],
    [
      'What does a single change cost?',
      'When the tuning is complete the chain pays 4.798 bits to pass to the low level and 1.426 for the twenty-seven years in which it could have done so and did not, 6.224 in all. To name the year among the 99 possible ones would cost 6.629. The cost of the date is thus included in the cost of the transitions.',
    ],
  ),
  fusione: note(
    ['11', '3', '8'],
    [
      'Quanto vale la centesima antenna?',
      'Con errori indipendenti di scarto tipico 1 km, una lettura porta 1,161 bit, due letture 1,585, quattro 2,044 e cento 4,324. La centesima ne aggiunge appena ½ log₂(401/397) ≈ 0,007. Raddoppiando il numero delle letture il guadagno tende a mezzo bit.',
    ],
    [
      'What is the hundredth antenna worth?',
      'With independent errors of standard deviation 1 km, one reading brings 1.161 bits, two readings 1.585, four 2.044 and a hundred 4.324. The hundredth adds only ½ log₂(401/397) ≈ 0.007 bits. The gain from doubling the number of readings approaches half a bit.',
    ],
  ),
  guadagno: note(
    ['11', '3', '8'],
    [
      'Quanto si impara a ogni passo?',
      'A regime ogni lettura porta −½ log₂ (1 − K) bit. Sono 0,076 con K = 0,1, 0,694 con K = 0,618 e uno esatto con K = 0,75. Fra una lettura e l’altra lo spostamento ne cancella altrettanti, e l’incertezza resta la stessa.',
    ],
    [
      'How much is learned at every step?',
      'In the steady state every reading brings −½ log₂ (1 − K) bits. They are 0.076 with K = 0.1, 0.694 with K = 0.618 and exactly one with K = 0.75. Between one reading and the next the drift cancels as many, and the uncertainty stays the same.',
    ],
  ),
  navetta: note(
    ['11', '3', '8'],
    [
      'Quanto costano quattro minuti di silenzio?',
      'L’incertezza della distanza passa da 2,37 a 4,70 km, cioè 0,991 bit perduti. La prima lettura che ritorna ne restituisce 0,545 in rapporto a quel massimo. Le successive recuperano il resto in pochi minuti.',
    ],
    [
      'What do four minutes of silence cost?',
      'The uncertainty of the distance goes from 2.37 to 4.70 km, that is, 0.991 bits lost. The first reading to return gives back 0.545 of them in relation to that maximum. The later ones recover the rest in a few minutes.',
    ],
  ),
  particelle: note(
    ['29', '11', '13'],
    [
      'Quale eco decide il lato?',
      'Il lato è un bit intero dopo la prima eco. La seconda lo riduce a 0,998, la terza a 0,645, la quarta a 0,198. La seconda eco insegna quasi nulla perché 3,6 km sta fra i 2,4 attesi da ponente e i 4,4 attesi da levante.',
    ],
    [
      'Which echo decides the side?',
      'The side is a whole bit after the first echo. The second reduces it to 0.998, the third to 0.645, the fourth to 0.198. The second echo teaches almost nothing because 3.6 km lies between the 2.4 expected from the west and the 4.4 expected from the east.',
    ],
  ),
  credenza: note(
    ['33', '5'],
    [
      'Quanto costa una certezza sbagliata?',
      'Se, vista la lampada accesa, la guardiana si dicesse certa dell’aria asciutta, pagherebbe tre bit, uno di sorpresa e due di distanza. La certezza opposta ne costa 1,415. Nessuna delle due vale la credenza a tre quarti, che si ferma a un bit.',
    ],
    [
      'What does a wrong certainty cost?',
      'If, having seen the lamp lit, the keeper declared herself certain of dry air, she would pay three bits, one of surprise and two of distance. The opposite certainty costs 1.415. Neither equals the belief at three quarters, which stops at one bit.',
    ],
  ),
  parete: note(
    ['8', '6'],
    [
      'Quanto sa una copia della copia?',
      'Con errori indipendenti di probabilità 10% a ogni passaggio, la lettura porta 0,531 bit, il quaderno 0,320 e una terza copia 0,198. Dopo dieci passaggi ne restano 0,008. Ciascuna copia basta a coprire la precedente, e nessuna può restituire ciò che la precedente ha perduto.',
    ],
    [
      'How much does a copy of the copy know?',
      'With independent errors at a rate of 10% per step, the reading carries 0.531 bits, the notebook 0.320 and a third copy 0.198. After ten steps 0.008 are left. Each copy is enough to cover the one before, and none can give back what the one before has lost.',
    ],
  ),
  omeostasi: note(
    ['4', '6'],
    [
      'Quanto costa una settimana senza legna?',
      'A regime ogni mattina con la stufa spenta costa in media 1,596 bit, contro 0,544 con la stufa sempre pronta. In sette mattine sono 7,369 bit di sorpresa in più. Il conto suppone che senza stufa le mattine umide siano già tornate a essere una su due.',
    ],
    [
      'What does a week without wood cost?',
      'In the long run every morning with the stove unlit costs on average 1.596 bits, against 0.544 with the stove always ready. Over seven mornings that is 7.369 bits of extra surprise. The calculation assumes that, without the stove, half the mornings are damp again.',
    ],
  ),
  indizio: note(
    ['36', '5'],
    [
      'Quanto dice il registro a chi è quasi sicuro?',
      'Con fiducia del 90% il registro toglie ancora 0,469 bit di dubbio. Andare dritti a levante ne toglie altrettanti, e rende in media 4,8 bit di preferenza contro 3. Un documento può essere istruttivo e tuttavia non valere una tappa.',
    ],
    [
      'What does the register tell someone almost sure?',
      'With 90% confidence the register still removes 0.469 bits of doubt. Going straight east removes as many, and yields on average 4.8 bits of preference against 3. A document can be instructive and still not be worth a stage.',
    ],
  ),
  almanacco: note(
    ['36', '6'],
    [
      'Quante date bastano a distrarre?',
      'Con una pagina che vale 3 bit, l’almanacco è alla pari con il registro quando elenca otto date equiprobabili, perché log₂ 8 = 3. Dalla nona in poi la messaggera curiosa cambia strada.',
    ],
    [
      'How many dates are enough to distract?',
      'With a page worth 3 bits, the almanac is level with the register when it lists eight equally probable dates, since log₂ 8 = 3. From the ninth on the curious messenger changes her way.',
    ],
  ),
  abitudine: note(
    ['3', '4'],
    [
      'Quanto sorprende il primo viaggio a vuoto?',
      'Dopo sedici mattine uguali la messaggera assegna al ponente un quarto. Un nastro trovato là vale 2 bit di sorpresa, ma la messaggera consulta ancora il registro e si risparmia il viaggio a vuoto. Dopo trentadue mattine assegna al ponente un sesto e il primo viaggio a vuoto vale 2,585 bit.',
    ],
    [
      'How surprising is the first wasted journey?',
      'After sixteen mornings alike the messenger gives the west one chance in four. Finding the tape there is worth 2 bits of surprise, but she still consults the register and saves herself a wasted journey. After thirty-two mornings she gives the west one chance in six and the first wasted journey is worth 2.585 bits.',
    ],
  ),
  neuroni: note(
    ['44', '13'],
    [
      'Lo stesso cielo può dare due gradienti?',
      'Se alla pioggia si assegna il 75%, un giorno di pioggia costa 0,415 bit e uno asciutto 2. Il segno della correzione cambia col diario. Il peso di ogni caso nella media dipende dalla frequenza vera.',
    ],
    [
      'Can one sky yield two gradients?',
      'With a 75% forecast probability of rain, a rainy day costs 0.415 bits and a dry one 2. The correction changes sign with the diary. The true frequency determines each case’s weight in the mean.',
    ],
  ),
  probabilita: note(
    ['2', '2'],
    [
      'Che cosa perdi contando solo i successi?',
      'Due lanci indipendenti di una moneta equa danno due bit. Il numero di teste ha probabilità 1/4, 1/2, 1/4 ed entropia 1,5 bit. Se c’è una sola testa, dal conteggio non sai a quale lancio sia uscita.',
    ],
    [
      'What is lost by counting successes alone?',
      'Two independent tosses of a fair coin give two bits. The number of heads has probabilities 1/4, 1/2, 1/4 and entropy 1.5 bits. With just one head the count cannot tell you on which toss it came up.',
    ],
  ),
  matrice: note(
    ['8', '7'],
    [
      'Somma e differenza conservano i dati?',
      'Da s = a + b e d = a − b ritrovi a = (s + d)/2 e b = (s − d)/2. Su ingressi discreti e senza arrotondare, l’incertezza residua è zero. Verifica cosa accade tenendo solo s.',
    ],
    [
      'Do sum and difference preserve the data?',
      'From s = a + b and d = a − b recover a = (s + d)/2 and b = (s − d)/2. For discrete inputs without rounding, residual uncertainty is zero. Try keeping only s.',
    ],
  ),
  gradiente: note(
    ['44', '8'],
    [
      'E se cambi base al logaritmo?',
      'Una perdita in nat divisa per ln 2 diventa una perdita in bit. Anche il gradiente si moltiplica per circa 1,443. Riduci il passo dello stesso fattore per ottenere lo stesso aggiornamento SGD.',
    ],
    [
      'What if you change the base of the logarithm?',
      'Dividing a loss in nats by ln 2 gives bits. The gradient also grows by a factor of about 1.443. Reduce the step by the same factor for the same SGD update.',
    ],
  ),
  ottimizzazione: note(
    ['44', '8'],
    [
      'Un passo grande migliora sempre il codice?',
      'Se misuri il costo della parabola in bit, partendo da 1 hai un eccesso di due bit. Con η = 1/2 ne resta mezzo. Con η = 2 ne restano due. Osserva la distanza dal minimo dopo il salto.',
    ],
    [
      'Does a big step always improve the code?',
      'If the cost on the parabola is measured in bits, starting at 1 gives an excess cost of two bits. A step size of 1/2 leaves half a bit. With η = 2 both bits remain. Watch the distance from the minimum after the jump.',
    ],
  ),
  logaritmi: note(
    ['2', '6'],
    [
      'Perché scegliere il logaritmo?',
      'Due domande che dimezzano ogni volta le possibilità lasciano un quarto dei casi. Il logaritmo trasforma il prodotto 1/2 × 1/2 nella somma dei costi 1 + 1 bit.',
    ],
    [
      'Why a logarithm?',
      'Two questions that each halve the possibilities leave a quarter of the cases. The logarithm turns the product 1/2 × 1/2 into the sum of costs 1 + 1 bits.',
    ],
  ),
  statistica: note(
    ['3', '4'],
    [
      'Zero successi significa probabilità zero?',
      'Con una distribuzione a priori uniforme, dopo otto insuccessi la probabilità di successo alla prova seguente è 1/10. Se arriva un successo paghi 3,32 bit. La frequenza grezza gli avrebbe dato costo infinito.',
    ],
    [
      'Do zero successes imply zero probability?',
      'With a uniform prior, after eight failures the probability of success on the next trial is 1/10. If it happens you pay 3.32 bits. Raw frequency would give infinite cost.',
    ],
  ),
  svm: note(
    ['41', '17'],
    [
      'Un margine è una probabilità?',
      'Raddoppiare tutti i punteggi non cambia il lato della frontiera. Per misurare la sorpresa occorre trasformarli in probabilità calibrate su dati separati. Con una probabilità dell’80% un successo costa 0,322 bit.',
    ],
    [
      'Is a margin a probability?',
      'Doubling all scores preserves the side of the boundary. To measure surprise convert them to probabilities calibrated on separate data. At 80% a success costs 0.322 bits.',
    ],
  ),
  foresta: note(
    ['8', '18'],
    [
      'Tre voti sono tre prove indipendenti?',
      'Due sì e un no danno 0,918 bit di entropia sul voto di un albero scelto a caso. Alberi addestrati su campioni simili possono sbagliare insieme. La frequenza dei sì richiede verifica prima di usarla come probabilità.',
    ],
    [
      'Are three votes independent evidence?',
      'Two yes votes and a no give 0.918 bits of entropy for a randomly chosen tree’s vote. Trees trained on similar samples can err together. Check the yes fraction before using it as a probability.',
    ],
  ),
  boosting: note(
    ['44', '18'],
    [
      'Quale esempio richiede la correzione maggiore?',
      'Con y = 1 una previsione 0,1 costa 3,32 bit e dà residuo 0,9. A 0,9 costa 0,152 bit e il residuo è 0,1. L’errore sicuro spinge di più.',
    ],
    [
      'Which example needs the larger correction?',
      'For y = 1 a prediction of 0.1 costs 3.32 bits and yields residual 0.9. At 0.9 it costs 0.152 bits and the residual is 0.1. The confident error pushes harder.',
    ],
  ),
  pca: note(
    ['8', '20'],
    [
      'La direzione più variabile è la più utile?',
      'Un’asta guasta si riconosca soltanto dal segno della differenza fra le due letture, con segni ugualmente frequenti e indipendenti dal livello. La somma conserva il 90% della varianza e non dà alcuna informazione sul guasto. Il bit intero si trova nella direzione che si era scartata.',
    ],
    [
      'Is the most variable direction the most useful?',
      'Let a faulty gauge be recognised only by the sign of the difference between the two readings, with signs equally frequent and independent of the level. The sum keeps 90% of the variance and tells us nothing about the fault. The whole bit lies in the direction that was discarded.',
    ],
  ),
  oja: note(
    [null, '20'],
    [
      'Quanti bit occorrono per dire l’asse e il verso?',
      'L’ombra ha lo stesso significato per chi scrive e per chi legge soltanto se entrambi conoscono l’asse. Con 720 posizioni equiprobabili, una ogni mezzo grado sull’intero giro, costa 9,492 bit una volta per tutte. Se il neurone cambia direzione a ogni marea la spesa si ripete, a meno che il gemello non riceva le stesse maree.',
    ],
    [
      'How many bits does it take to specify the axis and its orientation?',
      'The shadow means the same to writer and reader only if both know the axis. With 720 equally likely positions, half a degree apart over the full turn, it costs 9.492 bits once and for all. If the neuron changes direction at every tide the expense is repeated, unless its twin receives the same tides.',
    ],
  ),
  miscela: note(
    ['22', '21'],
    [
      'Quanto è incerta l’assegnazione?',
      'A 5 gradi le due stazioni hanno un mezzo ciascuna e resta un bit di dubbio. A 7 gradi la seconda ha il 95,3% e il dubbio scende a 0,275 bit. La media su tutte le schede misura l’incertezza che la temperatura non toglie.',
    ],
    [
      'How uncertain is the assignment?',
      'At 5 degrees the two stations have one half each and one bit of doubt remains. At 7 degrees the second has 95.3% and the doubt falls to 0.275 bits. The mean over all the cards measures the uncertainty that temperature does not remove.',
    ],
  ),
  cnn: note(
    ['8', '14'],
    [
      'Il filtro riconosce la luminosità assoluta?',
      'Aggiungi una costante a tutti i pixel senza saturarli. Le differenze restano uguali. Fra due versioni equiprobabili dello stesso profilo rimane un bit di incertezza sulla luminosità.',
    ],
    [
      'Can the filter detect absolute brightness?',
      'Add a constant to all pixels without clipping. Differences stay fixed. Between two equally likely versions of a profile one bit of uncertainty about brightness remains.',
    ],
  ),
  resnet: note(
    ['8', '14'],
    [
      'Una scorciatoia raddoppia l’informazione?',
      'Se F(x) = x, l’uscita vale 2x. Su ingressi discreti e senza saturazione è reversibile. Un bit equo resta un bit anche se l’ampiezza raddoppia.',
    ],
    [
      'Does a shortcut double information?',
      'If F(x) = x the output is 2x. For discrete inputs without saturation this is reversible. A fair bit stays one bit even if amplitude doubles.',
    ],
  ),
  autoencoder: note(
    ['8', '20'],
    [
      'Quali coppie diventano uguali?',
      'Le coppie (0, 2) e (2, 0) hanno entrambe media 1. Se sono le sole possibili e sono equiprobabili, il codice lascia un bit di dubbio sull’originale. La distorsione misura un’altra proprietà.',
    ],
    [
      'Which pairs become identical?',
      'Pairs (0, 2) and (2, 0) both average to 1. If these are the only possibilities and are equally likely, the code leaves one bit of doubt about the original. Distortion measures a different property.',
    ],
  ),
  vae: note(
    ['33', null, '21'],
    [
      'Quanto costa spostare la media?',
      'Con varianza unitaria spostare la media da 0 a 1 costa circa 0,721 bit di KL rispetto alla normale standard. A 2 costa quattro volte tanto. Confronta il guadagno in ricostruzione.',
    ],
    [
      'What does shifting the mean cost?',
      'With unit variance moving the mean from 0 to 1 costs about 0.721 bits of KL from a standard normal. At 2 it costs four times as much. Compare the reconstruction gain.',
    ],
  ),
  gan: note(
    ['8', null, '26'],
    [
      'Quando conviene al generatore sembrare reale?',
      'Se il giudice passa da 1/4 a 1/2 su un falso, il costo −log₂ D del generatore scende da due a un bit. Questo punteggio non è la probabilità del campione sotto il generatore.',
    ],
    [
      'When does looking real pay?',
      'If the judge moves from 1/4 to 1/2 on a fake, generator cost −log₂ D drops from two bits to one. This score is not the sample likelihood under the generator.',
    ],
  ),
  diffusione: note(
    ['9', null, '25'],
    [
      'Un’immagine rumorosa contiene più informazione?',
      'Per segnale e rumore gaussiani standard indipendenti, con potenze uguali, il canale conserva 1/2 log₂(1 + 1) = mezzo bit per coordinata. L’imprevedibilità del rumore non aiuta a ricostruire l’originale.',
    ],
    [
      'Does a noisy picture hold more information?',
      'For independent standard Gaussian signal and noise with equal powers, the channel retains 1/2 log₂(1 + 1) = half a bit per coordinate. Unpredictable noise does not help recover the original.',
    ],
  ),
  qlearning: note(
    ['8', null, '35'],
    [
      'Sapere la ricompensa rivela l’azione?',
      'Se entrambe le strade pagano sempre uno, osservare il premio non rivela la strada. Con premi distinti e due azioni equiprobabili la rivela per un bit intero. I valori Q misurano il ritorno atteso.',
    ],
    [
      'Does the reward reveal the action?',
      'If both roads always pay one, observing the reward reveals no route. Distinct rewards with two equally likely actions reveal a whole bit. Q values measure expected return.',
    ],
  ),
  corridoio: note(
    ['2', null, '35'],
    [
      'Quando arriva la notizia?',
      'Per i primi quattro viaggi il primo approdo vale zero, sia che il premio esista sia che non esista. Quel numero non dà alcun bit sull’esistenza del premio. Al quinto viaggio, se γ è positivo, il numero cambia solo se il premio c’è. Una domanda in bilico fra due ipotesi equiprobabili riceve in un colpo il suo bit.',
    ],
    [
      'When does the news arrive?',
      'For the first four voyages the first landing is worth zero, whether the prize exists or not. That number gives no information about the existence of the prize. On the fifth voyage, if γ is positive, the number changes only if the prize is there. A question poised between two equally likely hypotheses receives its bit at a stroke.',
    ],
  ),
  policy: note(
    ['2', null, '35'],
    [
      'Quanto resta da esplorare?',
      'Due azioni al 50% danno un bit di entropia della politica in quello stato. Al 99% contro 1% ne restano circa 0,081. Puoi misurare questa varietà anche quando le ricompense sono identiche.',
    ],
    [
      'How much exploration remains?',
      'Two actions at 50% give one bit of policy entropy in that state. At 99% versus 1% about 0.081 remain. This diversity can be measured even when rewards are identical.',
    ],
  ),
  popolazione: note(
    ['19'],
    [
      'Una popolazione di copie uguali quanti bit ha acquistato?',
      'Senza errori i nastri diventano tutti copie del migliore, che ha 43 posizioni giuste, e la formula segna 27,3 bit. Essa suppone però che la scelta buona abbia la stessa frequenza in ogni posizione. Qui in 43 posizioni la frequenza è uno, nelle altre è zero. Si è soltanto scelto un nastro fra 64, e questa scelta vale al più 6 bit.',
    ],
    [
      'How many bits has a population of equal copies acquired?',
      'Without errors the tapes all become copies of the best, which has 43 right positions, and the formula shows 27.3 bits. The formula assumes that the good choice has the same frequency at every position. Here the frequency is one at 43 positions and zero at the rest. A single tape among 64 has been chosen, and that choice is worth at most 6 bits.',
    ],
  ),
  incrocio: note(
    ['19'],
    [
      'Dove finisce la varietà?',
      'Alla partenza ogni posizione vale quasi un bit di entropia, e le 64 posizioni ne danno 63,1. Con l’incrocio senza errori, alla fine l’entropia è zero e i bit acquisiti sono 64. Il dubbio su quale scelta fosse nei nastri è diventato certezza su quale scelta sia la buona. Un sorteggio avrebbe consumato la stessa varietà senza acquistare nulla.',
    ],
    [
      'Where does the variety go?',
      'At the start every position is worth almost one bit of entropy, and the 64 positions give 63.1. With crossing and no errors, the final entropy is zero and the bits acquired are 64. The doubt about which choice was on the tapes has become certainty about which choice is the good one. A draw by lot would have used up the same variety without acquiring anything.',
    ],
  ),
};
export function lens(id, volume = '') {
  const key = id === 'vettori' && volume === 'mathematica' ? 'matrice' : id;
  const {
    chapters,
    copy: [question, answer],
  } = notes[key];
  return `<details class="bit-note"><summary><span>${t('In bit', 'In bits')}</span> ${escapeText(question)}</summary><p>${escapeText(answer)}</p><p class="reading">${t('Principi', 'Principles')} · ${readings(chapters)}</p></details>`;
}
