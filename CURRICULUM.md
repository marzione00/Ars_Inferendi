# Piano del libro

Il filo del libro è il costo di descrivere ciò che si osserva quando si dispone di una conoscenza incompleta. Nella prima parte il lettore conosce la distribuzione degli esiti. Più avanti deve stimarla, trasmettere un messaggio attraverso un canale, giudicare un modello a partire dai dati e infine prevedere una parola sulla base delle precedenti.

L’[inventario](INVENTORY.md) assegna ogni pagina a una parte e ne conserva gli indirizzi in italiano e inglese. Questo è l’ordine di lavoro per la revisione del libro. La numerazione sul sito rimane quella delle pagine esistenti. Le colonne storiche descrivono problemi da ricostruire sulle fonti.

| Parte | Problema da cui muovere | Passaggio teorico | Risultato che il lettore deve saper ricostruire |
| --- | --- | --- | --- |
| I · Scelta e incertezza | Il repertorio dei messaggi che un apparato distingue | Dalle scelte equiprobabili alla sorpresa e alla sua media | Calcolare separatamente la sorpresa della pioggia e l’incertezza del bollettino |
| II · Sorgenti e codici | Il costo della trasmissione di un testo con ripetizioni | Dall’entropia all’entropia condizionata e al costo per simbolo | Confrontare due sorgenti con le stesse frequenze e memoria diversa |
| III · Rumore e comunicazione | La ricostruzione di un segnale alterato | Dalla legge del canale all’informazione mutua, quindi alla capacità | Calcolare l’incertezza residua dopo la ricezione e il prezzo della ridondanza |
| IV · Inferenza e fisica statistica | Il rapporto fra i dati macroscopici e le configurazioni compatibili | Condizionamento, molteplicità, vincoli e distribuzione di Gibbs | Ricostruire un posteriore e specificare in quale problema si impone l’energia media |
| V · Apprendimento dai dati | La stima di una legge da misure imperfette | Verosimiglianza, entropia incrociata, divergenza e generalizzazione | Confrontare il costo di due previsioni sugli stessi dati indipendenti |
| VI · Reti e modelli generativi | La ricerca di rappresentazioni di segnali e immagini | Derivate, convoluzione, variabili latenti e processi di rumore | Separare ricostruzione, regolarizzazione e perdita di dettagli rilevanti |
| VII · Linguaggio e memoria | Il calcolo della probabilità di una continuazione | Regola della catena, stato ricorrente, attenzione e decoder causale | Ricavare i bit per token e misurare cosa cambia togliendo il soggetto |
| VIII · Scala, decisioni e assistenti | Il costo di conservare un modello e di servirsene per scegliere | Memoria, quantizzazione, utilità, preferenze e prove documentarie | Distinguere la previsione più probabile, l’azione preferibile e la risposta verificata |

## Dove introdurre un’idea

Il primo capitolo possiede la definizione operativa di bit, sorpresa ed entropia. Il capitolo sulla compressione riprende la media quando il messaggio ha memoria. La comunicazione introduce l’informazione mutua con una tabella congiunta. Nei quaderni di visione la stessa quantità misura l’informazione conservata rispetto a una variabile esplicitamente scelta. Si rinvia alla definizione e si svolge il nuovo conto sul posto.

Il capitolo pilota introduce microstati e molteplicità e anticipa il ruolo dei vincoli. Alla parte IV spetta la trattazione organica della meccanica statistica e dell’inferenza. Nella parte VI la si potrà richiamare per leggere le normalizzazioni esponenziali e il problema variazionale. La parte VIII richiede di distinguere costo di memorizzazione, perdita sul testo e adeguatezza della decisione. La macchina offre un confronto trasversale. Mathematica raccoglie i prerequisiti necessari nel punto in cui servono.

## Capitolo pilota

Il [capitolo 01](https://marzione00.github.io/Ars_Inferendi/informazione/) segue due fili storici, il calore e la trasmissione dei segnali. Il banco di quattro magneti distingue l’informazione acquistata leggendo il quadrante dall’incertezza residua sulle singole frecce. Lo stesso conto si ritrova nella misura di un segnale ricevuto attraverso una linea rumorosa. Il diario prepara il passaggio ai codici e alla previsione di una parola.

Le revisioni successive conserveranno questa regola di lavoro. Si sostituiscono i paragrafi interessati mantenendo i rimandi ai laboratori. Ogni figura deve essere leggibile al punto in cui compare. Si rileggono entrambe le edizioni su carta, si rifanno gli esempi senza il simulatore e si controllano i riferimenti storici con le fonti originali. Una futura storia delle idee potrà raccogliere i rimandi alle premesse già scritte nei capitoli.

## Programma dei prossimi capitoli

I capitoli 01–04 sono stati riscritti e rinviano ai libri nel punto in cui se ne adopera un risultato. Restano da rifare i capitoli 05–14 e i quaderni. Si procede nell’ordine della lettura, perché ogni capitolo raccoglie la difficoltà lasciata aperta dal precedente. Ciascuna riscrittura comprende l’edizione italiana, quella inglese e una decina di figure, e conserva i laboratori con i loro identificatori.

### L’uso dei libri

Un rinvio ai libri accompagna il passaggio che sostiene e indica una sezione, poiché la paginazione cambia con le edizioni. Il ragionamento si espone con parole ed esempi nostri. Ogni numero si ricalcola prima di stamparlo, anche quando proviene da una fonte autorevole. Per la storia si risale al documento originale, secondo la [guida storica](HISTORY.md). Nelle tabelle seguenti M1 e M2 sono i due volumi di Murphy, PW è il manoscritto di Polyanskiy e Wu, FM il libro di Floreano e Mattiussi.

### Le letture già collocate

| Capitolo | Aggiunta | Fonte |
| --- | --- | --- |
| 01 | I diari tipici di Helion-9 | MacKay, § 4.4 |
| 02 | I deciban di Bletchley Park e la regola per smettere di provare | MacKay, § 18.3 · PW, § 16.3 |
| 03 | Il codice di Huffman, la mezza tacca nei taccuini, la descrizione breve come confronto bayesiano | MacKay, §§ 5.5 e 28.3 · PW, §§ 13.4 e 13.5 |
| 04 | Il prezzo del rimescolamento, i due livelli sul filo, l’energia minima per bit | MacKay, § 11.4 · FM, § 1.16 · PW, § 21.1 |

### Dal vento alle reti

| Capitolo | Problema storico da ricostruire | Passaggio da rendere calcolabile | Letture |
| --- | --- | --- | --- |
| 05 · Apprendimento | Legendre nel 1805 e Gauss nel 1809 combinano misure discordanti con i minimi quadrati | Dagli scarti al gradiente, poi dalla retta alla probabilità di un esito | MacKay, §§ 39.3 e 41.1 · M1, §§ 8.2.2, 10.2 e 11.2 · FM, §§ 3.8 e 3.8.2 |
| 06 · Strutture | Lloyd, nel 1957, cerca i livelli migliori per rappresentare un segnale con poche cifre | Il guadagno di una domanda e l’alternanza fra assegnazioni e centri | MacKay, § 20.1 · M1, §§ 18.1, 21.3 e 21.3.7 · PW, § 24.1 · FM, § 3.7.3 |
| 07 · Generazione | Rumelhart, Hinton e Williams, nel 1986, assegnano una parte dell’errore ai neuroni intermedi | Una derivata che percorre la rete a ritroso, su tre numeri scritti a mano | MacKay, § 44.1 · M1, § 13.3 · M2, § 2.6 · FM, § 3.8.1 |
| 08 · Testo | Good, nel 1953, pubblica un’idea di Turing sulla frequenza delle specie mai osservate | La probabilità da riservare a una parola nuova e il costo in bit della riserva | MacKay, § 18.2 · M1, §§ 1.5.4 e 6.1.5 · M2, § 3.7.3 · PW, § 10.2 |
| 09 · Strati | Rosenblatt costruisce il Mark I Perceptron, con pesi regolati da motori elettrici | Quali tabelle un solo neurone sa realizzare, e perché lo XOR ne richiede altri | MacKay, §§ 39.3 e 40.3 · M1, §§ 10.3, 13.2.1 e 20.5.2 · FM, §§ 3.3, 3.5 e 3.11 |

La vicenda di Eidra prosegue dalla fine del capitolo 04. Il contabile dispone degli errori di un anno e della forza del vento annotata dalla vedetta. Nel capitolo 05 ne ricava una regola, e l’esempio attuale del ritardo in minuti lascia il posto a questi dati. I capitoli 07 e 09 parlano entrambi di derivate. Al primo spetta il calcolo a ritroso su una rete minima, al secondo ciò che uno strato aggiunge alle risposte possibili.

### Dalla memoria agli assistenti

| Capitolo | Problema storico da ricostruire | Passaggio da rendere calcolabile | Letture |
| --- | --- | --- | --- |
| 10 · Memoria | Hopfield, nel 1982, ricostruisce un ricordo da una copia alterata. Elman, nel 1990, fa leggere a una rete una parola alla volta | Quanti ricordi trattiene una rete, e che cosa sopravvive dopo molti passi | MacKay, § 42.7 · M1, §§ 15.2.5, 15.2.6, 15.2.7 e 15.4 · FM, §§ 3.4 e 3.7.5 |
| 11 · Transformer | La traduzione di frasi lunghe con un solo vettore, da Bahdanau (2014) a Vaswani (2017) | Pesi, medie e maschera su quattro parole | M1, §§ 15.4, 15.5.1, 15.5.2 e 15.5.3 |
| 12 · GPT | Il lettore gemello di Shannon, incontrato nel capitolo 03, diventa un programma | Lo stesso conto letto come previsione e come compressione | MacKay, §§ 6.1 e 6.2 · M1, § 15.7.2 · M2, § 22.4.1 · PW, § 13.1 |
| 13 · Scala | Lo spazio e il tempo richiesti dalla memoria di un calcolatore, da scegliere fra documenti degli anni Quaranta | Byte dei pesi, byte della cache e perdita in bit per token | MacKay, § 28.3 · M1, §§ 13.6.2 e 15.6 · PW, § 24.1 |
| 14 · Assistente | Un circuito evoluto da Thompson funziona soltanto alle temperature in cui era stato premiato | La distanza fra ciò che si misura e ciò che si desidera, poi il costo di una decisione | MacKay, § 36.1 · M1, §§ 5.1 e 15.7.2 · M2, § 35.3.4 · FM, §§ 1.6, 1.19.3 e 6.6.3 |

Per le posizioni rotanti, le query raggruppate, la cache, LoRA, DPO, il recupero dei documenti e il campionamento nucleus i cinque libri non offrono una trattazione. Nei capitoli 12, 13 e 14 si lavora sugli articoli originali.

### I quaderni

| Quaderno | Da rafforzare | Letture |
| --- | --- | --- |
| Confini | Margine, voto fra alberi e correzione degli scarti | M1, §§ 17.3, 18.4 e 18.5.5 |
| Proiezioni | La regola di Oja, con cui un neurone trova la prima componente principale | M1, §§ 20.1 e 21.4 · MacKay, § 22.2 · FM, § 3.7.1 |
| Visione | I campi recettivi nella corteccia e nella rete | M1, §§ 14.2.1 e 14.3.4 · FM, §§ 3.5 e 3.7.2 |
| Sintesi | Il gioco fra generatore e giudice accanto alla coevoluzione competitiva, come confronto dell’autore | M2, §§ 21.2, 25.2 e 26.3 · FM, § 7.6.3 |
| Azioni | Il merito di una scelta quando il premio arriva tardi | M2, §§ 35.2.5 e 35.3.2 · FM, §§ 3.9 e 6.6.1 |
| Selezione, nuovo | Quanti bit acquista una popolazione sottoposta a selezione | FM, §§ 1.3–1.9 · MacKay, § 19.4 |

Il nuovo quaderno segue «Azioni». Una popolazione di stringhe binarie viene selezionata e mutata. Il lettore regola la mutazione e confronta tre curve, l’idoneità media, l’entropia di ciascuna posizione e i bit acquisiti. Nel modello di MacKay i bit crescono circa due volte più in fretta dell’idoneità, e la simulazione deve ritrovare questo rapporto prima della pubblicazione.

### Ordine di lavoro

1. Capitoli 05 e 06, che chiudono la parte sui dati e fissano il lessico dell’errore.
2. Capitoli 07, 08 e 09, da progettare insieme per ripartire derivate, corpus e vettori.
3. Capitoli 10, 11 e 12, con il piccolo GPT come punto di arrivo.
4. Capitoli 13 e 14, sugli articoli originali.
5. Quaderni, a cominciare da «Proiezioni», e infine «Selezione».

Le date e le attribuzioni della seconda colonna sono un punto di partenza. Prima di entrare in un capitolo vanno riscontrate sul documento originale e registrate nella guida storica.
