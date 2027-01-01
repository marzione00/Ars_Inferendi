# Piano del libro

Il filo del libro è il costo di descrivere ciò che si osserva quando si dispone di una conoscenza incompleta. Nella prima parte il lettore conosce la distribuzione degli esiti. Più avanti deve stimarla, trasmettere un messaggio attraverso un canale, giudicare un modello a partire dai dati e infine prevedere una parola sulla base delle precedenti.

## Parti tematiche

L’[inventario](INVENTORY.md) assegna ogni pagina a una parte e ne conserva gli indirizzi in italiano e inglese. Le parti raggruppano gli argomenti. L’ordine di lettura è quello della numerazione dei capitoli.

| Parte | Problema da cui muovere | Passaggio teorico | Risultato che il lettore deve saper ricostruire |
| --- | --- | --- | --- |
| I · Scelta e incertezza | Il repertorio dei messaggi che un apparato distingue | Dalle scelte equiprobabili alla sorpresa e alla sua media | Calcolare separatamente la sorpresa della pioggia e l’incertezza del bollettino |
| II · Sorgenti e codici | Il costo della trasmissione di un testo con ripetizioni | Dall’entropia all’entropia condizionata e al costo per simbolo | Confrontare due sorgenti con le stesse frequenze e memoria diversa |
| III · Rumore e comunicazione | La ricostruzione di un segnale alterato | Dalla legge del canale all’informazione mutua, quindi alla capacità | Calcolare l’incertezza residua dopo la ricezione e il prezzo della ridondanza |
| IV · Inferenza e fisica statistica | Il rapporto fra i dati macroscopici e le configurazioni compatibili | Condizionamento, molteplicità, vincoli e distribuzione di Gibbs | Ricostruire un posteriore e specificare in quale problema si impone l’energia media |
| V · Apprendimento dai dati | La stima di una legge da misure imperfette | Verosimiglianza, entropia incrociata, divergenza e generalizzazione | Confrontare il costo di due previsioni sugli stessi dati indipendenti |
| VI · Misure nel tempo | La previsione di una grandezza letta a intervalli regolari | Autocorrelazione, differenze, stati nascosti, guadagno | Dire quanto vale l’ultima lettura, che cosa resta quando manca e quanto costa ciascuna spiegazione |
| VII · Reti e modelli generativi | La ricerca di rappresentazioni di segnali e immagini | Derivate, convoluzione, variabili latenti e processi di rumore | Separare ricostruzione, regolarizzazione e perdita di dettagli rilevanti |
| VIII · Linguaggio e memoria | Il calcolo della probabilità di una continuazione | Regola della catena, stato ricorrente, attenzione e decoder causale | Ricavare i bit per token e misurare cosa cambia togliendo il soggetto |
| IX · Scala, decisioni e assistenti | Il costo di conservare un modello e di servirsene per scegliere | Memoria, quantizzazione, utilità, preferenze, prove documentarie e valore di un’osservazione | Distinguere la previsione più probabile, l’azione preferibile e la risposta verificata, e dire quando convenga cercare ancora |

## Dove introdurre un’idea

Il primo capitolo possiede la definizione operativa di bit, sorpresa ed entropia. Il capitolo sulla compressione riprende la media quando il messaggio ha memoria. La comunicazione introduce l’informazione mutua con una tabella congiunta. Nei quaderni di visione la stessa quantità misura l’informazione conservata rispetto a una variabile esplicitamente scelta. Si rinvia alla definizione e si svolge il nuovo conto sul posto.

Il primo capitolo introduce microstati e molteplicità e anticipa il ruolo dei vincoli. Alla parte IV spetta la trattazione organica della meccanica statistica e dell’inferenza. Nella parte VII la si potrà richiamare per leggere le normalizzazioni esponenziali e il problema variazionale. La parte IX richiede di distinguere costo di memorizzazione, perdita sul testo e adeguatezza della decisione. La macchina offre un confronto trasversale. Mathematica raccoglie i prerequisiti necessari nel punto in cui servono.

## Il primo capitolo come modello

Il [capitolo 01](https://marzione00.github.io/Ars_Inferendi/informazione/) segue due fili storici, il calore e la trasmissione dei segnali. Il banco di quattro magneti distingue l’informazione acquistata leggendo il quadrante dall’incertezza residua sulle singole frecce. Lo stesso conto si ritrova nella misura di un segnale ricevuto attraverso una linea rumorosa. Il diario prepara il passaggio ai codici e alla previsione di una parola.

Ogni revisione segue la stessa regola di lavoro. Si sostituiscono i paragrafi interessati mantenendo i rimandi ai laboratori. Ogni figura deve essere leggibile al punto in cui compare. Si rileggono entrambe le edizioni su carta, si rifanno gli esempi senza il simulatore e si controllano i riferimenti storici con le fonti originali.

## Capitoli, quaderni e letture

I diciotto capitoli rinviano ai libri nel punto in cui se ne adopera un risultato. Ciascuno raccoglie la difficoltà lasciata aperta dal precedente, e il diciassettesimo ritorna alla data chiesta dai delegati nel primo. Il diciottesimo chiede perché sia convenuto andare a cercarla, e chiude il libro sulla sorpresa con la quale si era aperto. I sei quaderni riprendono un argomento e si leggono da soli. Una modifica riguarda insieme l’edizione italiana, quella inglese e le figure, e conserva gli identificatori dei laboratori.

### L’uso dei libri

Un rinvio ai libri accompagna il passaggio che sostiene e indica una sezione, poiché la paginazione cambia con le edizioni. Il ragionamento si espone con parole ed esempi nostri. Ogni numero si ricalcola prima di stamparlo, anche quando proviene da una fonte autorevole. Per la storia si risale al documento originale, secondo la [guida storica](HISTORY.md). Nelle tabelle seguenti M1 e M2 sono i due volumi di Murphy, PW è il manoscritto di Polyanskiy e Wu, FM il libro di Floreano e Mattiussi, PPF quello di Parr, Pezzulo e Friston.

### Le letture dei capitoli

| Capitolo | Passaggi sostenuti dalle letture | Fonte |
| --- | --- | --- |
| 01 | I diari tipici di Helion-9 | MacKay, § 4.4 |
| 02 | I deciban di Bletchley Park e la regola per smettere di provare | MacKay, § 18.3 · PW, § 16.3 |
| 03 | Il codice di Huffman, la mezza tacca nei taccuini, la descrizione breve come confronto bayesiano | MacKay, §§ 5.5 e 28.3 · PW, §§ 13.4 e 13.5 |
| 04 | Il prezzo del rimescolamento, i due livelli sul filo, l’energia minima per bit | MacKay, § 11.4 · FM, § 1.16 · PW, § 21.1 |
| 05 | La correzione serale, la lunghezza del passo, la regressione logistica sul vento, le sere di validazione | MacKay, §§ 39.3 e 41.1 · M1, §§ 4.5.5, 8.2.2, 10.2 e 11.2 · FM, §§ 3.8 e 3.8.2 |
| 06 | Il guadagno dovuto al caso, due domande che da sole tacciono, il numero dei centri, i livelli di Lloyd per una campana | MacKay, §§ 20.1 e 20.2 · M1, §§ 18.1, 21.3 e 21.3.7 · PW, § 24.1 · FM, § 3.7.3 |
| 07 | L’ordine dei modelli scelto con la lunghezza della descrizione. ARIMA e FARIMA mancano quasi del tutto dai libri di riferimento, e il capitolo rinvia agli articoli | M2, § 29.12 · MacKay, § 28.3 |
| 08 | Il conto esatto sul reticolo, il percorso migliore, i conteggi frazionari, le durate | MacKay, cap. 25 · M2, §§ 9.2 e 29.2–29.5 |
| 09 | La previsione e la correzione, il percorso a ritroso, le misure non proporzionali allo stato, le particelle | M2, §§ 8.2–8.4, 13.2, 29.6 e 29.7 · MacKay, §§ 11.1 e 29.2 |
| 10 | Il costo del calcolo a ritroso, due apparecchi indistinguibili, l’esperimento della simmetria ripetuto, il compressore letto al contrario | MacKay, §§ 6.3 e 44.1 · M1, § 13.3 · M2, § 2.6 · FM, § 3.8.1 |
| 11 | La riserva di Turing provata sui sette capitoli, il costo di una parola nuova, la riserva che dipende dal contesto | MacKay, § 18.2 · M1, §§ 1.5.4 e 6.1.5 · M2, § 3.7.3 · PW, § 10.2 |
| 12 | Le tabelle fuori della portata di un neurone, la capacità di due bit per peso, la differenza fra esprimere e trovare, il credito fra parole simili | MacKay, §§ 39, 40.2 e 40.3 · M1, §§ 10.2.5, 13.2 e 20.5.2 · FM, §§ 3.5, 3.8 e 3.11 |
| 13 | La capienza del quadro ripetuta su cento e quattrocento lampade, i bit che restano in un appunto disturbato, la concordanza fra soggetto e verbo a otto, sedici e trentadue nomi di distanza | MacKay, §§ 42.7 e 42.8 · M1, §§ 15.2.5–15.2.7 e 15.4 · FM, §§ 3.4 e 3.7.5 |
| 14 | L’addestramento senza maschera e il suo costo la sera, il divisore provato a cinque dimensioni, i pesi letti nella prima testa | M1, §§ 15.4, 15.5 e 15.7 · M2, §§ 16.2.7 e 16.3.5 |
| 15 | Le quattro frasi di prova spedite con 43 cifre, il prezzo del modello, l’esperimento sul posto dell’ultima parola | MacKay, §§ 6.1 e 6.2 · M1, § 15.7.2 · M2, § 22.4.1 · PW, § 13.1 |
| 16 | Il piccolo GPT misurato sulla memoria del 1946, la lunghezza alla quale la cache raggiunge i pesi, tutte le tabelle arrotondate da otto a due cifre | MacKay, § 28.3 · M1, §§ 13.6.2 e 15.6 · PW, § 24.1 |
| 17 | L’effetto dello stesso giudice su una domanda nota e su una ignota, la soglia per astenersi, il valore del nastro | MacKay, cap. 36 · M1, §§ 5.1 e 15.7.2 · M2, § 35.3.4 · FM, §§ 1.19.3 e 6.6.3 |
| 18 | Quanto dell’aria arriva al quaderno attraverso la coperta di Markov, la sorpresa media di una stanza tenuta asciutta, il labirinto con l’indizio ricalcolato in bit, la soglia che la curiosità non sposta, l’almanacco che distrae, i viaggi a vuoto dovuti all’abitudine | PPF, §§ 2.5–2.8, 3.2, 3.3, 7.3, 10.7 e 10.10 · MacKay, § 33.1 e cap. 36 |

Per le posizioni rotanti, le query raggruppate, la cache, LoRA, DPO, il recupero dei documenti e il campionamento nucleus i libri di riferimento non offrono una trattazione. I capitoli 15, 16 e 17 rinviano agli articoli originali.

### I quaderni

| Quaderno | Contenuto | Letture |
| --- | --- | --- |
| Confini | I due fasci del capitolo 06 ripresi con un margine, con tutti i sacchetti possibili e con sessanta correzioni. Contando gli errori i due fasci non distinguono le regole, contando i bit sì | M1, §§ 17.3 e 18.2–18.5 |
| Proiezioni | La regola di Oja, il risparmio in cifre dovuto alla rotazione, i granchi di Pearson ricalcolati a turno | M1, §§ 20.1 e 21.4 · MacKay, §§ 22.2, 22.4 e 28.3 · FM, § 3.7.1 · PW, § 26.1.2 |
| Visione | Il vetrino di Hubel e Wiesel, il filtro che si forma da solo, le reti troppo profonde provate in piccolo, la posizione di una nave come codice | M1, §§ 13.4.4, 14.2, 14.3 e 20.3.1 · FM, §§ 3.5 e 3.7.2 |
| Sintesi | Il gioco fra generatore e giudice accanto ai parassiti di Hillis, il falsario che imita una stazione sola, la nebbia risalita in sessanta passi | M2, §§ 21.2, 21.4, 25.2, 26.2.2 e 26.3 · MacKay, § 33.1 · FM, §§ 7.6.2 e 7.6.3 |
| Azioni | Le scatole di Michie simulate, la notizia che risale cinque approdi con un laboratorio proprio, quattro modi di esplorare, l’errore di previsione | M2, §§ 34.4, 34.6.1, 35.2 e 35.3 · FM, §§ 3.9 e 6.6.1 |
| Selezione | Quanti bit acquista una popolazione sottoposta a selezione, con due laboratori sulla mutazione e sull’incrocio | MacKay, cap. 19 · FM, §§ 1.7 e 1.9 |

«Selezione» segue «Azioni». Una popolazione di nastri binari viene copiata, mescolata e selezionata. Il lettore regola gli errori di copia e confronta tre curve, il merito medio, la varietà delle posizioni e i bit acquisiti. La simulazione ritrova il rapporto di due fra bit e merito indicato da MacKay, le generazioni proporzionali a √G con l’incrocio e la quota alla quale selezione ed errori si pareggiano. Il controllo si trova in `tests/quaderni.mjs`.

### I manoscritti dei quaderni

I testi si trovano in `content/notebooks`, una pagina per lingua, e adoperano le direttive dei capitoli. «Confini» continua il racconto del capitolo 06. «Sintesi» comincia dal giudice, perché la sua omissione porta al codice e la sfocatura del codice porta alla nebbia. Ogni numero stampato è calcolato di nuovo da `tests/quaderni.mjs`.

### Riscontri delle fonti

La [guida storica](HISTORY.md) distingue in ogni caso il documento consultato, il passo utilizzato e la ricostruzione dell’esempio. Per il Mark I si dispone di una trascrizione del manuale. Per le cifre manoscritte si sono confrontati il § 4 e la figura 3 dell’articolo di Boser, Guyon e Vapnik. La distinzione fra le due coperte si legge nel § 2.5 di Bruineberg e colleghi. Il rinvio alla stanza buia è a Friston, Thornton e Clark (2012).

Per rivedere un capitolo si leggono insieme il manoscritto e gli inserti teorici, poi la pagina composta nelle due lingue. Si includono suggerimenti, spiegazioni dei simboli, didascalie e descrizioni delle figure. Le prove in `tests/edition.mjs` riguardano le etichette dei fotogrammi, il plurale delle unità e le virgolette inglesi.
