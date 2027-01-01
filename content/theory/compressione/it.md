# lettura

### Prevedere e comprimere

Una successione di simboli $X_1, X_2, \ldots$ si può trasmettere un simbolo alla volta, e il costo di ciascuno dipende da ciò che si conosce dei precedenti. La [regola della catena](../informazione/#regola-catena) dà l’incertezza complessiva come somma,

$$H(X_1, \ldots, X_n) = \sum_{t=1}^{n} H(X_t ∣ X_1, \ldots, X_{t-1}).$$ {#catena-simboli}

Per una catena di Markov a regime ogni addendo dopo il primo è $H(X_2 ∣ X_1)$, l’entropia di una riga della tabella dei passaggi, mediata sulle righe. Nello spoglio di Markov vale 0,762 bit per lettera, contro i 0,987 di chi conosca la sola frequenza delle vocali.

L’esperimento di Shannon mostra che la previsione, da sola, è già una forma di compressione.

:::proposizione{#testo-ridotto} Il testo ridotto
Un lettore ordini a ogni passo i simboli possibili in un modo che dipende soltanto dal testo già scoperto, e si registri il posto $G_t$ occupato dal simbolo vero. La successione $G_1, \ldots, G_n$ determina il testo, e

$$H(X_1, \ldots, X_n) = H(G_1, \ldots, G_n) \le \sum_t H(G_t).$$ {#limite-tentativi}
:::

:::dimostrazione
Conoscendo i primi $t - 1$ simboli si può rifare l’ordinamento del lettore, e il posto $G_t$ indica il simbolo $X_t$. Procedendo dall’inizio si ricostruisce tutto il testo. Le due successioni sono dunque funzioni invertibili l’una dell’altra e hanno la stessa entropia. La disuguaglianza segue dalla (@catena-simboli) applicata ai $G_t$, poiché conoscere i precedenti non può aumentare l’incertezza media.
:::

La (@limite-tentativi) permise a Shannon di stimare l’entropia dell’inglese contando i tentativi, senza alcun modello esplicito della lingua. [MacKay (§ 6.1)]({{fonte:mackay}}) riprende il gioco come introduzione ai codici che dipendono dal contesto. L’ordine dei simboli contiene però soltanto una parte della previsione. Chi conosca anche le probabilità può spendere meno, e i paragrafi seguenti mostrano come.

# deposito

### Quante strisce con lo stesso totale

Una scheda che riporti soltanto il totale individua una classe di strisce. Per trovare quella vera occorre indicarne la posizione nella classe, e il numero delle cifre necessarie è il logaritmo del numero delle strisce.

:::teorema{#contare-misurare} Contare e misurare
Per $0 \le k \le n$, posto $f = k/n$,

$$n H_2(f) - \log_2 (n + 1) \le \log_2 \binom{n}{k} \le n H_2(f).$$ {#binomiale-entropia}
:::

:::dimostrazione
Si estraggano $n$ cifre indipendenti, ciascuna uguale a uno con probabilità $f$. Ogni striscia con $k$ uni ha probabilità $f^k (1 - f)^{n - k} = 2^{-n H_2(f)}$, e la probabilità che gli uni siano $k$ è $\binom{n}{k}\, 2^{-n H_2(f)}$. Essa non supera uno, da cui la seconda disuguaglianza. Fra gli $n + 1$ valori possibili del totale, $k = n f$ è il più probabile, e la sua probabilità è almeno $1/(n + 1)$, da cui la prima.
:::

Il conteggio e l’entropia delle frequenze coincidono dunque a meno di un logaritmo. Per le tre strisce $n = 12$ e $k = 6$. Il conteggio dà $\log_2 924 \approx 9{,}852$ bit, l’entropia 12, e la differenza non supera $\log_2 13 \approx 3{,}70$. Nessuno dei due numeri distingue la striscia alternata da quella mescolata, perché entrambi dipendono soltanto dal totale. Una regolarità nell’ordine si può sfruttare soltanto con un modello che guardi all’ordine.

# mesi

### Lo spazio delle parole

:::teorema{#spazio-occupato-parola} Disuguaglianza di Kraft
Le lunghezze $\ell_1, \ell_2, \ldots$ delle parole di un codice a prefisso soddisfano

$$\sum_i 2^{-\ell_i} \le 1.$$ {#somma-kraft}

Viceversa, per ogni elenco di lunghezze che soddisfi la (@somma-kraft) esiste un codice a prefisso con quelle lunghezze.
:::

:::dimostrazione
Si lanci una moneta finché i risultati, letti in ordine, non formino una parola del codice. La parola $i$ si presenta con probabilità $2^{-\ell_i}$, e poiché nessuna è l’inizio di un’altra gli eventi si escludono. La somma delle loro probabilità non supera uno. Per il viceversa si ordinino le lunghezze dalla minore alla maggiore e si dispongano sul segmento da zero a uno, uno di seguito all’altro, intervalli di ampiezza $2^{-\ell_i}$. L’intervallo $i$ comincia in un multiplo di $2^{-\ell_i}$, perché le ampiezze precedenti lo sono, e le prime $\ell_i$ cifre binarie del suo inizio ne formano la parola. Intervalli disgiunti danno parole delle quali nessuna è l’inizio di un’altra.
:::

La stessa disuguaglianza vale per ogni codice che si possa decifrare senza ambiguità, anche leggendo in anticipo ([Polyanskiy e Wu, teorema 10.11]({{fonte:polyanskiyWu}})), e limitarsi ai codici a prefisso non comporta alcuna rinuncia. Nel codice del contabile la somma è $2^{-1} + 30 \cdot 2^{-7} + 2^{30} \cdot 2^{-32} = 63/64$. Il sessantaquattresimo rimasto corrisponde ai due numeri di cinque cifre ai quali non spetta alcuna data.

:::teorema{#lunghezza-energia} La lunghezza media
Un codice a prefisso con somma di Kraft $Z$ sottintende la distribuzione $q_i = 2^{-\ell_i}/Z$. Se gli esiti hanno probabilità $p_i$ la lunghezza media è

$$\sum_i p_i \ell_i = H(p) + D(p \,\|\, q) - \log_2 Z \ge H(p),$$ {#lunghezza-divergenza}

e, limitandosi agli esiti di probabilità positiva e ammettendo la parola vuota per un unico esito certo, esiste un codice di lunghezza media minore di $H(p) + 1$.
:::

:::dimostrazione
Dalla definizione $\ell_i = -\log_2 q_i - \log_2 Z$. Mediando e aggiungendo e sottraendo $H(p)$ si ha la (@lunghezza-divergenza), dove la divergenza non è negativa e $Z \le 1$. Per la seconda parte si scelga $\ell_i$ uguale a $-\log_2 p_i$ arrotondato per eccesso. Allora $2^{-\ell_i} \le p_i$, la (@somma-kraft) è soddisfatta, e $\ell_i < 1 - \log_2 p_i$.
:::

La lunghezza ideale di una parola è la sorpresa dell’evento, e scegliere un codice equivale a dichiarare una distribuzione. È la distribuzione di Gibbs per livelli di energia proporzionali a $\ell_i$, con $\beta \varepsilon = \ln 2$ per ogni cifra ([capitolo primo](../informazione/#distribuzione-canonica-principio)). Nel codice dei mesi la media è 3,465 e l’entropia 2,424. Dell’eccedenza di 1,042 bit appena 0,023 dipendono dallo spazio inutilizzato, cioè da $-\log_2 (63/64)$, e il resto dalla divergenza fra il clima vero e quello sottinteso.

Possiamo ora saldare un debito del primo capitolo. Per il [diario](../informazione/#limite-lunghezza-media) la parola di codice descrive un blocco di giornate. Per la [chiusa](../informazione/#domande-decisione) raccoglie le risposte date al segretario fino alla decisione. In entrambi i casi nessuna parola completa può essere l’inizio di un’altra. Questo bastava per applicare il limite inferiore.

### Il codice migliore

:::teorema{#codice-huffman} Procedimento di Huffman
Si riuniscano le due voci meno probabili in una sola, si costruisca il codice migliore per l’elenco abbreviato, e si distinguano le due voci aggiungendo uno zero e un uno alla parola comune. Il codice ottenuto ha la minima lunghezza media fra quelli a prefisso.
:::

:::dimostrazione
In un codice migliore una voce meno probabile non può avere una parola più corta di una più probabile, altrimenti scambiandole la media diminuirebbe. Le parole più lunghe sono almeno due e a coppie differiscono nella sola ultima cifra, perché una parola senza compagna si potrebbe accorciare. Si può dunque supporre che le due voci meno probabili, di probabilità $a$ e $b$, abbiano parole compagne. Togliendo l’ultima cifra si ha un codice per l’elenco abbreviato, e la media diminuisce di $a + b$, qualunque sia il codice. Rendere minima l’una equivale a rendere minima l’altra.
:::

La costruzione è quella di [MacKay (§ 5.5)]({{fonte:mackay}}). Applicata ai tre inizi del contabile conduce alle stesse lunghezze, una cifra e due volte due, con una media di 1,260 cifre contro un’entropia di 0,979. Il difetto proviene dall’obbligo di usare almeno una cifra per i mesi sereni, la cui sorpresa è 0,435 bit. Codificando insieme due mesi la media per mese scende a 1,002, con tre a 0,997, con quattro a 0,990. Per il [@lunghezza-energia] applicato ai blocchi l’eccedenza per mese non supera $1/n$, ma le voci della tabella sono $3^n$, e ogni cambiamento delle probabilità obbliga a rifarla.

# memoria

### Prevedere con un taccuino vuoto

Questa è la [regola di successione](../inferenza/#regola-successione) già ottenuta ordinando le palle sul tavolo di Bayes. Qui la ricaviamo dalle probabilità per poter cambiare la distribuzione iniziale.

:::teorema{#previsione-taccuino-appena} La regola di Laplace
Le cifre siano indipendenti e uguali a uno con una probabilità ignota $\theta$, che prima dei dati si considera distribuita uniformemente fra zero e uno. Dopo $n$ cifre, delle quali $k$ uguali a uno, la probabilità che la successiva sia uno è

$$Q(1 ∣ k, n) = \frac{k + 1}{n + 2}.$$ {#regola-laplace}
:::

:::dimostrazione
Dopo i dati la densità di $\theta$ è proporzionale a $\theta^k (1 - \theta)^{n - k}$. La probabilità cercata è la media di $\theta$, cioè il rapporto fra gli integrali di $\theta^{k+1} (1 - \theta)^{n-k}$ e di $\theta^k (1 - \theta)^{n-k}$. Integrando per parti si trova che il secondo vale $k!\,(n - k)!/(n + 1)!$, e il primo $(k + 1)!\,(n - k)!/(n + 2)!$.
:::

La (@regola-laplace) equivale a scrivere in anticipo una tacca per ciascun esito. Un taccuino nuovo assegna un mezzo a entrambi, e nessuna previsione è mai zero, sicché nessun esito può avere un costo infinito. Le frequenze osservate, prese da sole, non hanno questa proprietà.

Il modello delle transizioni tiene un taccuino per ogni simbolo precedente. Con un contesto di $r$ simboli i taccuini sono $2^r$, e ciascuno impara dai soli esiti che lo riguardano. La condizione perché il destinatario possa seguire è che ogni previsione dipenda soltanto da cifre già trasmesse. La rispetta qualunque modello, per quanto complicato, purché sia calcolato nello stesso modo dalle due parti, e la stessa proprietà si ritroverà nei modelli del linguaggio.

# intervallo

### Un codice per qualunque previsione

:::teorema{#codifica-aritmetica} Codifica aritmetica
Un modello assegni a ogni cifra una probabilità che dipende dalle precedenti, e si divida ogni volta il tratto corrente in proporzione alle probabilità. Dopo $n$ cifre il tratto ha ampiezza

$$w = \prod_{t=1}^{n} Q(x_t ∣ x_1, \ldots, x_{t-1}) = Q(x_1, \ldots, x_n),$$ {#ampiezza-tratto}

e la striscia si può indicare con meno di $-\log_2 w + 2$ cifre binarie, tali che il loro intervallo sia contenuto nel tratto.
:::

:::dimostrazione
A ogni passo l’ampiezza si moltiplica per la probabilità della cifra, e il prodotto è la probabilità della striscia per la regola della catena. Sia $m$ il più piccolo intero con $2^{-m} \le w/2$. Fra i multipli di $2^{-m}$ il primo non minore dell’inizio del tratto ne dista meno di $2^{-m}$, e l’intervallo di ampiezza $2^{-m}$ che comincia da esso termina prima della fine del tratto, poiché $2 \cdot 2^{-m} \le w$. Le sue $m$ cifre bastano, e $m < -\log_2 w + 2$.
:::

L’arrotondamento si paga una volta sola per tutta la striscia, mentre i codici a parole separate lo pagano a ogni simbolo. Il teorema separa due compiti che nei codici di Huffman erano confusi. Il modello prevede, il codificatore trasforma le previsioni in cifre, e quest’ultimo è già quasi perfetto ([MacKay, § 6.2]({{fonte:mackay}})). Ogni progresso successivo riguarda perciò la previsione.

:::esempio{#prime-quattro-cifre} Le prime quattro cifre a mano
Lo zero iniziale conserva la metà sinistra. L’uno che segue è il primo esito del taccuino dello zero e conserva il tratto fra 1/4 e 1/2. La terza cifra è uno zero, inaugura il taccuino dell’uno e lascia il tratto fra 1/4 e 3/8. Per la quarta si torna al taccuino dello zero, nel quale è già registrato un passaggio verso l’uno, e le probabilità sono un terzo e due terzi. Arriva un uno, e l’estremo sinistro avanza di un terzo del tratto, fino a $1/4 + (3/8 - 1/4)/3 = 7/24$. L’ampiezza è $3/8 - 7/24 = 1/12$, uguale al prodotto delle quattro previsioni, $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{2}{3}$.
:::

# laboratorio

### Nessun codice accorcia tutto

:::teorema{#qualche-striscia-allungarsi} Qualche striscia deve allungarsi
Nessun codice che assegni parole diverse alle strisce di $n$ cifre può accorciarle tutte. Le strisce alle quali risparmia almeno $c$ cifre sono meno di una su $2^{c-1}$.
:::

:::dimostrazione
Le parole più corte di $n$ cifre, compresa quella vuota, sono $1 + 2 + \ldots + 2^{n-1} = 2^n - 1$, una meno delle strisce. Le parole di al più $n - c$ cifre sono $2^{n-c+1} - 1$, e la loro frazione rispetto a $2^n$ è minore di $2^{-(c-1)}$.
:::

Per dodici cifre le strisce sono 4.096 e le parole più corte 4.095. Meno di una striscia su sedici può risparmiare cinque cifre o più, come accade a quella di Nereide-7. Un compressore riesce perché le strisce che si presentano davvero sono poche fra tutte quelle possibili, e perché il suo modello le ha previste. Su strisce estratte a caso nessun procedimento può guadagnare in media.

:::esempio{#nereide-7-bastano} Perché per Nereide-7 bastano sette cifre
Per la striscia alternata il tratto va da circa 0,317123 a 0,329028. Il codice 0101001 vale 41 in base dieci, e i suoi confini, 41/128 e 42/128, ossia 0,3203125 e 0,328125, cadono entrambi nel tratto. Con sei cifre l’intervallo sarebbe ampio 1/64, più dell’1/84 disponibile. Il destinatario prende il punto medio dell’intervallo ricevuto e ripete le divisioni del mittente. A ogni passo il lato in cui cade il punto rivela una cifra, con la quale aggiorna i taccuini. Per successioni lunghe occorre ingrandire periodicamente il tratto, altrimenti gli estremi finirebbero per coincidere entro la precisione del calcolo.
:::

Per la striscia di Nereide-7 le cifre spedite sono sette, contro i 6,392 bit di sorpresa. Per il [@codifica-aritmetica] la differenza complessiva resta minore di due cifre a ogni lunghezza, e su una successione lunga i due valori si confondono.

# conto

### Quanto costa imparare

:::teorema{#costo-taccuino} Il costo di un taccuino
Moltiplicando le previsioni della regola di Laplace, un taccuino con $n$ esiti di cui $k$ uguali a uno assegna alla successione la probabilità $k!\,(n - k)!/(n + 1)!$, in qualunque ordine siano gli esiti. Il costo è

$$\log_2 (n + 1) + \log_2 \binom{n}{k}.$$ {#due-parti-taccuino}
:::

:::dimostrazione
Al numeratore delle successive (@regola-laplace) compaiono, per gli uni, i numeri $1, 2, \ldots, k$, per gli zeri $1, 2, \ldots, n - k$, al denominatore $2, 3, \ldots, n + 1$. L’ordine non conta. Dividendo e moltiplicando per $n!$ si separano i due termini.
:::

Il primo addendo della (@due-parti-taccuino) è il costo di comunicare quale fra gli $n + 1$ valori di $k$ si sia verificato, il secondo quello di indicare la striscia fra quelle con lo stesso totale. Per Nereide-7 il taccuino dello zero contribuisce con 1/7 e quello dell’uno con 1/6. Con la prima cifra si ha $\frac{1}{2} \cdot \frac{1}{7} \cdot \frac{1}{6} = \frac{1}{84}$, cioè 6,392 bit. Per la striscia mescolata $\frac{1}{2} \cdot \frac{1}{140} \cdot \frac{1}{60} = \frac{1}{16800}$, e 14,036 bit.

:::proposizione{#prezzo-apprendimento} Il prezzo dell’apprendimento
Il costo di un taccuino supera quello di chi avesse conosciuto fin dall’inizio la frequenza $k/n$ di una quantità compresa fra zero e $\log_2 (n + 1)$.
:::

:::dimostrazione
Chi conosce la frequenza $f = k/n$ spende $n H_2(f)$ bit. Per la (@binomiale-entropia) il secondo addendo della (@due-parti-taccuino) non supera quel valore e gli è inferiore al più di $\log_2 (n + 1)$.
:::

La spesa supplementare cresce con il logaritmo della durata e, divisa per $n$, tende a zero. Un modello che impara mentre trasmette costa a lungo andare quanto uno già istruito. Su 720 letture regolari il costo complessivo è di 17,988 bit, 0,025 per lettura.

:::esempio{#mezza-tacca-ciascun} Mezza tacca per ciascun esito
Krichevsky e Trofimov proposero di dimezzare le tacche iniziali, $Q(1 ∣ k, n) = (k + \frac{1}{2})/(n + 1)$. La striscia di Nereide-7 costa allora 5,171 bit in luogo di 6,392, e le 720 letture regolari 11,142 in luogo di 17,988. La striscia mescolata costa 15,093, uno in più del conto precedente. L’eccedenza rispetto a chi conosca la frequenza non supera $\frac{1}{2} \log_2 n + 1$, e nel caso peggiore nessuna regola può crescere più lentamente di $\frac{1}{2} \log_2 n$ ([Polyanskiy e Wu, §§ 13.4 e 13.5]({{fonte:polyanskiyWu}})).
:::

La metà di un logaritmo è il prezzo di un parametro ignoto, e si ritroverà ogni volta che si debba decidere [quanti pesi scrivere](../serie/#prezzo-peso).

# regola

### La descrizione più breve

:::definizione{#def-mdl} Descrizione in due parti
Dato un insieme di modelli, ciascuno con una parola $L(M)$ di un codice a prefisso e una distribuzione sui dati, la lunghezza in due parti di un insieme di dati è $L(M) + L(\text{dati} ∣ M)$, dove il secondo termine è $-\log_2 P(\text{dati} ∣ M)$. Il criterio della minima descrizione sceglie il modello che la rende minima.
:::

:::teorema{#mdl-bayes} Descrizioni e probabilità
Se si attribuisce a ogni modello la probabilità iniziale $P(M) = 2^{-L(M)}$, il modello con la descrizione più breve è quello più probabile dopo i dati. La differenza fra due lunghezze è il logaritmo del rapporto fra le probabilità finali. Il codice che usa la media di tutti i modelli non è mai più lungo della migliore descrizione in due parti.
:::

:::dimostrazione
Per la regola di Bayes $P(M ∣ \text{dati})$ è proporzionale a $P(M)\, P(\text{dati} ∣ M) = 2^{-L(M) - L(\text{dati} ∣ M)}$, e ciò dimostra le prime due affermazioni. La media dei modelli assegna ai dati la probabilità $\sum_M 2^{-L(M)} P(\text{dati} ∣ M)$, che non è minore di alcuno dei suoi addendi.
:::

Le probabilità iniziali sono ammissibili grazie alla (@somma-kraft), che ne limita la somma. Il primo termine della descrizione impedisce la scappatoia di un modello che sappia a memoria la striscia, perché la sua parola dovrebbe contenerla ([MacKay, § 28.3]({{fonte:mackay}})).

:::esempio{#soglia-dipende-codice} La soglia dipende dal codice
Con $k$ lampade spente la regola costa una cifra per il metodo, quattro per ogni posizione e quattro per la chiusura, la memoria sempre tredici. I due metodi pareggiano quando $1 + 4k + 4 = 13$, cioè per $k = 2$. Con un solo strumento fermo la regola costa quattro cifre meno della memoria, e secondo le probabilità sottintese dai due codici è sedici volte più credibile. Se il destinatario sapesse già che gli strumenti fermi sono esattamente uno, la chiusura diverrebbe superflua e basterebbe la posizione. Il confronto riguarda sempre una coppia di codici ben precisa.
:::

# prova

### Che cosa garantisce una descrizione breve

La descrizione più breve di un quadro può essere una guida cattiva per il quadro successivo, come accadde alla trascrizione. Vi è tuttavia un legame fra brevità e capacità di prevedere, e lo si può enunciare con precisione.

:::proposizione{#guadagno-improbabile} Un risparmio improbabile
Se i dati provengono dalla distribuzione $P$, la probabilità che un altro codice a prefisso, fissato in anticipo, li descriva con almeno $c$ bit in meno di $-\log_2 P$ non supera $2^{-c}$.
:::

:::dimostrazione
Sia $q$ la distribuzione sottintesa dal codice, con somma al più uno. L’evento richiede $q(x) \ge 2^c P(x)$. La somma di $P(x)$ su tali $x$ non supera quella di $2^{-c} q(x)$, che è al più $2^{-c}$.
:::

Un modello che risparmi venti bit su una serie di letture ne spiega quindi una regolarità, oppure si è verificato un caso di probabilità inferiore a uno su un milione. La clausola «fissato in anticipo» è indispensabile. Dopo aver visto i dati si trova sempre un codice che li descriva in una cifra, e il suo costo va aggiunto alla descrizione.

:::teorema{#rasoio-occam} Un limite per le regole brevi
Ogni regola di un certo insieme abbia una parola di $L$ cifre in un codice a prefisso stabilito prima di vedere gli esempi. Con probabilità almeno $1 - \delta$, ogni regola che non sbagli alcuno di $n$ esempi indipendenti ha una probabilità di errore, su nuovi esempi della stessa specie, minore di

$$\frac{L \ln 2 + \ln (1/\delta)}{n}.$$ {#limite-occam}
:::

:::dimostrazione
Sia $\varepsilon$ la probabilità di errore di una regola. La probabilità che non sbagli alcun esempio è $(1 - \varepsilon)^n \le e^{-n \varepsilon}$. Se $\varepsilon$ non è minore della (@limite-occam), il secondo membro non supera $\delta\, 2^{-L}$. Sommando su tutte le regole cattive, per la (@somma-kraft) la probabilità che almeno una di esse superi la prova non supera $\delta$.
:::

Una regola di cinque cifre che non sbagli cento esempi ha, con sicurezza del 95%, un errore inferiore al 6,5%. Per la trascrizione di un quadro con dodici lampade, lunga tredici cifre, lo stesso conto su dodici esempi dà un limite del 100%, cioè nessuna informazione. La brevità non rende vera una regola. Riduce il numero delle regole altrettanto semplici fra le quali si sarebbe potuto pescare per caso, e perciò rende più significativo l’accordo con i dati. L’ipotesi che i nuovi esempi siano della stessa specie resta affidata a chi conosce gli strumenti.
