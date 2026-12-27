// Voci dei capitoli su alberi, reti, testo e memoria, nello stesso formato di voci-informazione.mjs.
export const structures = [
  [
    'supervisionato',
    ['Apprendimento supervisionato e non supervisionato', 'Supervised and unsupervised learning'],
    '(x, y) · x',
    'strutture#domanda strutture#gruppi',
    'albero kmeans rinforzo',
    [
      'Nel primo caso ogni esempio porta con sé la risposta giusta, e il modello impara a prevederla. Nel secondo le risposte mancano, e si cerca una struttura nei dati stessi.',
      'In the first case each example carries the right answer with it, and the model learns to predict it. In the second the answers are missing, and a structure is sought in the data themselves.',
    ],
    [
      'Le stesse schede con e senza il nome della stazione.',
      'The same cards with and without the name of the station.',
    ],
  ],
  [
    'guadagno',
    ['Guadagno di informazione', 'Information gain'],
    'G = H(Y) − H(Y ∣ R)',
    'strutture#guadagno',
    'albero mutua entropia-condizionata guadagno-kalman',
    [
      'Riduzione media dell’entropia delle classi dopo la risposta a una domanda. Un albero sceglie a ogni nodo la domanda per la quale è maggiore.',
      'The mean reduction of the entropy of the classes after the answer to a question. A tree chooses at each node the question for which it is greatest.',
    ],
    [
      'Otto schede fra due stazioni, un bit di dubbio. La domanda «sei tacche o più?» ne toglie 0,549.',
      'Eight cards between two stations, one bit of doubt. The question “six notches or more?” removes 0.549.',
    ],
  ],
  [
    'albero',
    ['Albero di decisione', 'Decision tree'],
    'x ≥ b',
    'strutture#laboratorio strutture#ramo',
    'guadagno foresta boosting overfitting',
    [
      'Successione di domande su una misura alla volta. La prima si chiama radice, i gruppi finali foglie. Ogni foglia risponde con le frequenze delle schede che vi sono cadute.',
      'A succession of questions about one measurement at a time. The first is called the root, the final groups leaves. Each leaf answers with the frequencies of the cards that fell into it.',
    ],
    [
      'Sotto le sei tacche tre schede di Helion-9. Dalle sei in su una di Helion-9 e quattro di Nereide-7.',
      'Below six notches three cards from Helion-9. From six upwards one from Helion-9 and four from Nereide-7.',
    ],
  ],
  [
    'kmeans',
    ['K-means', 'K-means'],
    'min ∑ ‖x − c‖²',
    'strutture#centri strutture#arresto strutture#quanti',
    'mse miscela em supervisionato',
    [
      'Procedimento che divide i dati in k gruppi, ripetendo due operazioni. Ogni dato va al centro più vicino, poi ogni centro si porta nella media dei propri dati. Il punto d’arresto dipende dai centri di partenza.',
      'A procedure that divides the data into k groups by repeating two operations. Each datum goes to the nearest centre, then each centre moves to the mean of its own data. The point where it stops depends on the initial centres.',
    ],
  ],
];
export const nets = [
  [
    'neurone',
    ['Neurone artificiale', 'Artificial neuron'],
    'σ(w · x + b)',
    'generazione#avanti strati#lettura',
    'percettrone sigmoide relu nascosto',
    [
      'Unità che somma gli ingressi, ciascuno moltiplicato per un peso, aggiunge un termine costante e passa il risultato per una funzione non lineare. Il nome ricorda l’origine dell’idea, e la somiglianza con la cellula si ferma presto.',
      'A unit that adds its inputs, each multiplied by a weight, adds a constant term and passes the result through a non-linear function. The name recalls the origin of the idea, and the likeness to the cell soon ends.',
    ],
    ['Tre ingressi, tre pesi e un’uscita.', 'Three inputs, three weights and one output.'],
  ],
  [
    'nascosto',
    ['Strato nascosto e rappresentazione', 'Hidden layer and representation'],
    'h',
    'strati#strati generazione#lettura strati#xor',
    'neurone relu xor autoencoder embedding',
    [
      'Uno strato è nascosto quando nessun dato ne prescrive i valori. I numeri che vi si formano sono la rappresentazione dell’ingresso, cioè la forma in cui la rete lo ha riscritto per rispondere.',
      'A layer is hidden when no datum prescribes its values. The numbers that form there are the representation of the input, that is, the form in which the network has rewritten it in order to answer.',
    ],
    [
      'Due ingressi, due domande intermedie, una risposta.',
      'Two inputs, two intermediate questions, one answer.',
    ],
  ],
  [
    'backprop',
    ['Propagazione all’indietro', 'Backpropagation'],
    'dL/dw = dL/dh · dh/dw',
    'generazione#errore generazione#laboratorio memoria#ritorno',
    'derivata grad jacobiana svanito',
    [
      'Calcolo ordinato delle derivate della perdita rispetto a tutti i pesi. Si parte dall’uscita e a ogni passaggio si moltiplica per la derivata locale, riutilizzando i conti già fatti.',
      'An ordered calculation of the derivatives of the loss with respect to all the weights. It starts from the output and at each passage multiplies by the local derivative, reusing the sums already done.',
    ],
  ],
  [
    'campionamento',
    ['Campionamento', 'Sampling'],
    'x ∼ Q',
    'generazione#ritmo gpt#scelta',
    'autoregressiva temperatura nucleo particelle',
    [
      'Scelta di un esito a sorte, con le probabilità stabilite da un modello. Un numero fra zero e uno cade in uno dei tratti in cui il segmento è stato diviso.',
      'The choice of an outcome at random, with the probabilities set by a model. A number between zero and one falls in one of the stretches into which the segment has been divided.',
    ],
    [
      'Lo zero occupa un ottavo del segmento. La ruota indica 0,42, e si scrive uno.',
      'Zero takes up an eighth of the segment. The wheel shows 0.42, and one is written.',
    ],
  ],
  [
    'autoregressiva',
    ['Generazione autoregressiva', 'Autoregressive generation'],
    '∏ P(xₜ ∣ x₁ … xₜ₋₁)',
    'generazione#ritmo gpt#bersaglio',
    'campionamento markov gpt ngramma autocorrelazione',
    [
      'Generazione nella quale ogni elemento prodotto rientra fra gli ingressi del passo seguente. Un errore resta scritto e influisce su tutto ciò che viene dopo.',
      'Generation in which each element produced goes back among the inputs of the next step. An error stays on record and affects all that follows.',
    ],
  ],
];
export const language = [
  [
    'ngramma',
    ['N-gramma', 'N-gram'],
    'P(w ∣ u, v)',
    'testo#laboratorio',
    'markov smoothing token autoregressiva',
    [
      'Gruppo di n parole consecutive. Un modello a n-grammi conta quante volte una parola abbia seguito le n − 1 precedenti, e ignora tutto ciò che sta prima.',
      'A group of n consecutive words. An n-gram model counts how many times a word has followed the n − 1 before it, and ignores all that lies further back.',
    ],
    [
      'Un trigramma vede «del vicino» e ha perduto il soggetto.',
      'A trigram sees “del vicino” and has lost the subject.',
    ],
  ],
  [
    'smoothing',
    ['Smoothing dei conteggi', 'Smoothing of counts'],
    '(c + α)/(N + α V)',
    'testo#ignoto testo#riserva',
    'ngramma good-turing perplessita prior',
    [
      'Correzione dei conteggi che riserva una parte di probabilità agli esiti mai osservati. Aggiungere una tacca a ogni voce equivale alla regola di Laplace.',
      'A correction of the counts that keeps part of the probability for outcomes never observed. Adding one tally to each entry is Laplace’s rule.',
    ],
  ],
  [
    'good-turing',
    ['Stima di Good e Turing', 'Good–Turing estimate'],
    'n₁/N',
    'testo#lettura testo#riserva',
    'smoothing ngramma',
    [
      'Stima della probabilità complessiva di ciò che non si è ancora incontrato. È la frequenza delle osservazioni comparse una volta sola.',
      'An estimate of the overall probability of what has not yet been met. It is the frequency of the observations that appeared once only.',
    ],
    [
      'Venti parole nei quattro dispacci. I quattro verbi vi compaiono una volta sola.',
      'Twenty words in the four dispatches. The four verbs appear there only once.',
    ],
  ],
  [
    'token',
    ['Token', 'Token'],
    'tᵢ ∈ {1 … V}',
    'testo#token',
    'bpe onehot embedding',
    [
      'Unità in cui un testo viene diviso prima di essere consegnato al modello. Può essere una parola, una sua parte o un segno. L’insieme dei token ammessi si chiama vocabolario.',
      'The unit into which a text is divided before it is handed to the model. It can be a word, a part of one or a mark. The set of the admitted tokens is called the vocabulary.',
    ],
    [
      'Le parole «cane» e «cani» composte con tre caratteri di piombo.',
      'The words “cane” and “cani” composed with three pieces of type.',
    ],
  ],
  [
    'bpe',
    ['BPE', 'BPE'],
    'c a → ca',
    'testo#token',
    'token ngramma onehot',
    [
      'Da byte pair encoding. Procedimento che costruisce il vocabolario fondendo ogni volta la coppia di segni vicini più frequente. Le parole comuni finiscono in un solo token, quelle rare restano divise.',
      'From byte pair encoding. A procedure that builds the vocabulary by merging each time the most frequent pair of adjacent signs. Common words end up in a single token, rare ones stay divided.',
    ],
  ],
  [
    'onehot',
    ['Vettore one-hot', 'One-hot vector'],
    '(0, …, 1, …, 0)',
    'testo#tabella',
    'vettore embedding token',
    [
      'Lista di zeri con un solo uno, nel posto che spetta alla parola. Moltiplicata per una tabella ne estrae la riga corrispondente.',
      'A list of zeros with a single one, in the place that belongs to the word. Multiplied by a table it extracts the corresponding row.',
    ],
    [
      'L’uno al secondo posto sceglie la seconda riga.',
      'The one in second place selects the second row.',
    ],
  ],
  [
    'vettore',
    ['Vettore', 'Vector'],
    'x ∈ ℝᵈ',
    'testo#tabella mathematica#vettori',
    'embedding jacobiana onehot attenzione',
    [
      'Lista ordinata di numeri. Si può sommare a un’altra di uguale lunghezza e moltiplicare per un numero, e si rappresenta con una freccia. Il prodotto scalare misura quanto due frecce concordino.',
      'An ordered list of numbers. It can be added to another of equal length and multiplied by a number, and it is drawn as an arrow. The dot product measures how far two arrows agree.',
    ],
    [
      'Tre passi lungo un asse e due lungo l’altro.',
      'Three steps along one axis and two along the other.',
    ],
  ],
  [
    'perplessita',
    ['Perplessità', 'Perplexity'],
    '2ᴸ',
    'testo#costo',
    'incrociata sorpresa gpt',
    [
      'Due elevato al costo medio per token. È il numero di alternative equiprobabili fra le quali si avrebbe la medesima incertezza.',
      'Two to the power of the mean cost per token. It is the number of equiprobable alternatives among which one would have the same uncertainty.',
    ],
    [
      'Due bit per token equivalgono a quattro alternative di uguale probabilità.',
      'Two bits per token are equivalent to four alternatives of equal probability.',
    ],
  ],
];
export const layers = [
  [
    'percettrone',
    ['Percettrone', 'Perceptron'],
    'w · x ≷ 0',
    'strati#lettura',
    'neurone xor svm',
    [
      'Macchina di Frank Rosenblatt che riconosceva figure regolando i propri pesi dopo ogni errore. Se una retta separa le due classi, in un numero finito di correzioni la trova.',
      'Frank Rosenblatt’s machine, which recognised figures by adjusting its own weights after each error. If a line separates the two classes, it finds one in a finite number of corrections.',
    ],
    [
      'Fotocellule, manopole mosse da motori e una lampada per la risposta.',
      'Photocells, knobs turned by motors and a lamp for the answer.',
    ],
  ],
  [
    'xor',
    ['XOR', 'XOR'],
    'x ⊕ y',
    'strati#xor strati#strati',
    'percettrone nascosto relu controllo',
    [
      'Operazione che vale uno quando i due ingressi sono diversi. Nessuna retta separa i due casi, e un solo neurone non può calcolarla. Con uno strato nascosto diventa possibile.',
      'An operation that is one when the two inputs differ. No line separates the two cases, and a single neuron cannot compute it. With a hidden layer it becomes possible.',
    ],
    [
      'Le due caselle alte stanno su una diagonale, le basse sull’altra.',
      'The two high squares lie on one diagonal, the low ones on the other.',
    ],
  ],
  [
    'relu',
    ['ReLU', 'ReLU'],
    'max(0, z)',
    'strati#strati',
    'nascosto neurone sigmoide',
    [
      'Da rectified linear unit. Funzione che lascia passare i numeri positivi e annulla i negativi. La sua derivata vale zero o uno, e attraverso le unità accese l’errore risale senza ridursi.',
      'From rectified linear unit. A function that lets positive numbers through and sets negative ones to zero. Its derivative is zero or one, and through the units that are on the error climbs back undiminished.',
    ],
    [
      'Piatta a sinistra dello zero, di pendenza uno a destra.',
      'Flat to the left of zero, with slope one to the right.',
    ],
  ],
  [
    'logit',
    ['Logit', 'Logit'],
    'zᵢ',
    'strati#softmax',
    'softmax sigmoide temperatura',
    [
      'Punteggio reale che precede la trasformazione in probabilità. Contano le differenze fra i punteggi, e aggiungere a tutti la stessa quantità non cambia nulla.',
      'A real score that comes before the transformation into a probability. What matters is the differences between the scores, and adding the same amount to them all changes nothing.',
    ],
    [
      'Quattro punteggi, due sopra lo zero e due sotto.',
      'Four scores, two above zero and two below.',
    ],
  ],
  [
    'softmax',
    ['Softmax', 'Softmax'],
    'exp(zᵢ) / ∑ exp(zⱼ)',
    'strati#softmax transformer#riga',
    'logit sigmoide temperatura attenzione',
    [
      'Funzione che converte una lista di punteggi in probabilità positive di somma uno. Con due soli punteggi si riduce alla sigmoide della loro differenza.',
      'A function that converts a list of scores into positive probabilities summing to one. With only two scores it reduces to the sigmoid of their difference.',
    ],
  ],
  [
    'sgd',
    ['Discesa stocastica e batch', 'Stochastic descent and batch'],
    'w − η ∇Lᵦ',
    'strati#ottimizzatore gpt#allenamento',
    'grad tasso adam',
    [
      'Discesa del gradiente nella quale ogni correzione usa soltanto alcuni esempi, il batch. La direzione è un poco incerta e in media è quella giusta. Il risparmio di calcolo permette molte più correzioni.',
      'Gradient descent in which each correction uses only a few examples, the batch. The direction is a little uncertain and on average is the right one. The saving in computation allows many more corrections.',
    ],
    [
      'Quattro dispacci e uno solo estratto per la correzione.',
      'Four dispatches and a single one drawn for the correction.',
    ],
  ],
  [
    'adam',
    ['Adam', 'Adam'],
    'm̂ / √v̂',
    'strati#ottimizzatore gpt#allenamento',
    'sgd tasso grad esponenziale',
    [
      'Metodo che tiene per ogni peso un lisciamento esponenziale del gradiente e uno del suo quadrato, e divide il primo per la radice del secondo. Pesi con gradienti molto diversi compiono così passi di grandezza simile.',
      'A method that keeps for each weight an exponential smoothing of the gradient and one of its square, and divides the first by the root of the second. Weights with very different gradients thus take steps of similar size.',
    ],
    [
      'Due gradienti di grandezza assai diversa e i passi che ne ricavano i due metodi.',
      'Two gradients of very different size and the steps that the two methods draw from them.',
    ],
  ],
  [
    'embedding',
    ['Embedding', 'Embedding'],
    'E ∈ ℝⱽˣᵈ',
    'strati#vettori gpt#calcolo',
    'vettore onehot token nascosto',
    [
      'Vettore imparato che rappresenta una parola. Parole usate in contesti simili ricevono vettori vicini, senza che alcuno abbia indicato la somiglianza.',
      'A learned vector that represents a word. Words used in similar contexts receive vectors close to one another, although no one has pointed out the likeness.',
    ],
    [
      'Tre parole su una mappa disegnata per esempio. «Cane» e «cucciolo» hanno ricevuto vettori vicini.',
      'Three words on a map drawn as an example. “Cane” and “cucciolo” have received vectors close together.',
    ],
  ],
  [
    'jacobiana',
    ['Matrice jacobiana', 'Jacobian matrix'],
    '∂yᵢ/∂xⱼ',
    'mathematica#gradiente visione#resnet',
    'derivata backprop vettore',
    [
      'Tabella delle derivate di ogni uscita rispetto a ogni ingresso. La jacobiana di due passaggi successivi è il prodotto delle due tabelle.',
      'The table of the derivatives of each output with respect to each input. The Jacobian of two successive passages is the product of the two tables.',
    ],
    [
      'Le uscite x + 2y e x + y hanno per jacobiana questa tabella.',
      'The outputs x + 2y and x + y have this table as their Jacobian.',
    ],
  ],
];
export const memories = [
  [
    'hopfield',
    ['Rete di Hopfield', 'Hopfield network'],
    'xᵢ ← sgn ∑ wᵢⱼ xⱼ',
    'memoria#lettura memoria#ricordi',
    'oja stato energia-libera',
    [
      'Rete nella quale ogni unità è collegata a tutte le altre con pesi simmetrici. I ricordi sono stati stabili, e da un frammento la rete può ritornare al ricordo intero.',
      'A network in which each unit is connected to all the others with symmetric weights. The memories are stable states, and from a fragment the network can go back to the whole memory.',
    ],
  ],
  [
    'rnn',
    ['Rete ricorrente', 'Recurrent network'],
    'hₜ = f(hₜ₋₁, xₜ)',
    'memoria#laboratorio',
    'stato svanito lstm gru',
    [
      'In sigla RNN. Rete che legge una sequenza un elemento alla volta e aggiorna ogni volta il medesimo appunto. I pesi sono gli stessi a tutti i passi.',
      'RNN for short. A network that reads a sequence one element at a time and updates the same note each time. The weights are the same at every step.',
    ],
    [
      'Quattro letture e l’appunto che passa dall’una all’altra.',
      'Four readings and the note that passes from one to the next.',
    ],
  ],
  [
    'stato',
    ['Stato nascosto', 'Hidden state'],
    'hₜ',
    'memoria#laboratorio catena#lettura',
    'rnn lstm markov nascosto hmm',
    [
      'In una rete ricorrente è la lista di numeri che riassume tutto ciò che essa ha letto. La sua lunghezza è fissa, qualunque sia quella del testo. In un modello di Markov nascosto la stessa espressione indica lo stato vero della catena, che nessuno osserva.',
      'In a recurrent network it is the list of numbers that sums up all that the network has read. Its length is fixed, whatever the length of the text. In a hidden Markov model the same expression denotes the true state of the chain, which nobody observes.',
    ],
    [
      'Un appunto riscritto cinque volte senza nuove letture. Ne resta meno di un quarto.',
      'A note rewritten five times with no new readings. Less than a quarter of it is left.',
    ],
  ],
  [
    'svanito',
    ['Gradiente che svanisce o esplode', 'Vanishing or exploding gradient'],
    '∏ fₜ',
    'memoria#ritorno visione#resnet',
    'backprop rnn lstm residua',
    [
      'Effetto delle molte moltiplicazioni che un errore subisce risalendo una rete profonda o una lunga sequenza. Con fattori minori di uno il segnale si estingue, con fattori maggiori diventa ingovernabile.',
      'The effect of the many multiplications that an error undergoes in climbing back through a deep network or a long sequence. With factors below one the signal dies out, with larger factors it becomes unmanageable.',
    ],
  ],
  [
    'lstm',
    ['LSTM', 'LSTM'],
    'cₜ = fₜ cₜ₋₁ + iₜ gₜ',
    'memoria#lstm',
    'gru svanito stato rnn',
    [
      'Da long short-term memory. Cella ricorrente che conserva una memoria separata dallo stato. Tre porte stabiliscono quanto dimenticare, quanto scrivere e quanto mostrare.',
      'From long short-term memory. A recurrent cell that keeps a memory separate from the state. Three gates decide how much to forget, how much to write and how much to show.',
    ],
    [
      'La memoria attraversa la cella sotto le tre porte.',
      'The memory crosses the cell beneath the three gates.',
    ],
  ],
  [
    'gru',
    ['GRU', 'GRU'],
    'hₜ = z hₜ₋₁ + (1 − z) gₜ',
    'memoria#gru',
    'lstm rnn stato',
    [
      'Da gated recurrent unit. Cella ricorrente con due porte e un solo stato. La porta di aggiornamento divide il nuovo appunto fra il vecchio contenuto e quello proposto.',
      'From gated recurrent unit. A recurrent cell with two gates and a single state. The update gate divides the new note between the old content and the one proposed.',
    ],
    [
      'Un solo stato e due porte, r per la rilettura e z per l’aggiornamento.',
      'A single state and two gates, r for the reset and z for the update.',
    ],
  ],
  [
    'encoder',
    ['Encoder e decoder', 'Encoder and decoder'],
    'x → h → y',
    'memoria#riassunto transformer#famiglie',
    'attenzione autoencoder transformer',
    [
      'La prima parte trasforma l’ingresso in una rappresentazione, la seconda ne ricava l’uscita un elemento alla volta. Se fra le due passa un solo vettore, una frase lunga vi entra a fatica.',
      'The first part turns the input into a representation, the second draws the output from it one element at a time. If a single vector passes between the two, a long sentence hardly fits into it.',
    ],
    [
      'Tutto ciò che il decoder riceve passa per h.',
      'All that the decoder receives passes through h.',
    ],
  ],
];
