# lettura

### Prevedere e comprimere

Una successione di simboli $X_1, X_2, \ldots$ si può trasmettere un simbolo alla volta, e il costo di ciascuno dipende da ciò che si conosce dei precedenti. La [regola della catena](../informazione/#regola-catena) dà l’incertezza complessiva come somma,

$$H(X_1, \ldots, X_n) = \sum_{t=1}^{n} H(X_t ∣ X_1, \ldots, X_{t-1}).$$ {#catena-simboli}

Per una catena di Markov del primo ordine a regime ogni addendo dopo il primo è $H(X_2 ∣ X_1)$, l’entropia di una riga della tabella dei passaggi, mediata sulle righe col peso delle rispettive frequenze di visita. Nello spoglio di Markov vale 0,762 bit per lettera, contro i 0,987 di chi conosca la sola frequenza delle vocali.

Con l’esperimento di Shannon si vede come mettere le previsioni al servizio del contabile. Al posto della lettera basta scrivere a quale tentativo la si è indovinata. Resta da trovare un modo economico di scrivere quei numeri.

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

Una scheda che riporti soltanto il totale individua una classe di strisce. Per trovare quella vera occorre indicarne la posizione nella classe, e a ciascuna delle 924 strisce spetterebbero idealmente $\log_2 924 \approx 9{,}852$ bit. Per numerarle tutte con parole di uguale lunghezza occorrono dieci cifre.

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
Si lanci ripetutamente una moneta equa, con lanci indipendenti. La serie comincia con la parola $i$ con probabilità $2^{-\ell_i}$, e poiché nessuna è l’inizio di un’altra gli eventi si escludono. La somma delle loro probabilità non supera uno. Per il viceversa si ordinino le lunghezze dalla minore alla maggiore e si dispongano sul segmento da zero a uno, uno di seguito all’altro, intervalli di ampiezza $2^{-\ell_i}$. L’intervallo $i$ comincia in un multiplo di $2^{-\ell_i}$, perché le ampiezze precedenti lo sono, e le prime $\ell_i$ cifre binarie del suo inizio ne formano la parola. Intervalli disgiunti danno parole delle quali nessuna è l’inizio di un’altra.
:::

La stessa disuguaglianza vale per ogni codice che si possa decifrare senza ambiguità, anche leggendo in anticipo ([Polyanskiy e Wu, teorema 10.11]({{fonte:polyanskiyWu}})), e limitarsi ai codici a prefisso non comporta alcuna rinuncia. Nel codice del contabile i mesi asciutti e i trenta mesi con una sola pioggia hanno già una parola propria. Dei $2^{30}$ seguiti possibili dopo le due cifre riservate agli altri mesi se ne usano dunque $2^{30}-31$. La somma è $Z = 2^{-1}+30\cdot 2^{-7}+(2^{30}-31)\cdot 2^{-32}=63/64-31\cdot 2^{-32}$. Restano liberi anche i due numeri di cinque cifre ai quali non spetta alcuna data.

:::teorema{#lunghezza-energia} La lunghezza media
Un codice a prefisso con somma di Kraft $Z$ sottintende la distribuzione $q_i = 2^{-\ell_i}/Z$. Se gli esiti hanno probabilità $p_i$ la lunghezza media è

$$\sum_i p_i \ell_i = H(p) + D(p \,\|\, q) - \log_2 Z \ge H(p),$$ {#lunghezza-divergenza}

e, limitandosi agli esiti di probabilità positiva e ammettendo la parola vuota per un unico esito certo, esiste un codice di lunghezza media minore di $H(p) + 1$.
:::

:::dimostrazione
Dalla definizione $\ell_i = -\log_2 q_i - \log_2 Z$. Mediando e aggiungendo e sottraendo $H(p)$ si ha la (@lunghezza-divergenza), dove la divergenza non è negativa e $Z \le 1$. Per la seconda parte si scelga $\ell_i$ uguale a $-\log_2 p_i$ arrotondato per eccesso. Allora $2^{-\ell_i} \le p_i$, la (@somma-kraft) è soddisfatta, e $\ell_i < 1 - \log_2 p_i$.
:::

La lunghezza ideale di una parola è la sorpresa dell’evento, e scegliere un codice equivale a dichiarare una distribuzione. È la distribuzione di Gibbs per livelli di energia proporzionali a $\ell_i$, con $\beta \varepsilon = \ln 2$ per ogni cifra ([capitolo primo](../informazione/#distribuzione-canonica-principio)). Nel codice dei mesi la media è 3,465 e l’entropia 2,424. Dell’eccedenza di 1,042 bit appena 0,023 dipendono dallo spazio inutilizzato, cioè da $-\log_2 Z$, e il resto dalla divergenza fra il clima vero e quello sottinteso.

Possiamo ora saldare un debito del primo capitolo. Per il [diario](../informazione/#limite-lunghezza-media) la parola di codice descrive un blocco di giornate. Per la [chiusa](../informazione/#domande-decisione) raccoglie le risposte date al segretario fino alla decisione. In entrambi i casi nessuna parola completa può essere l’inizio di un’altra. Questo bastava per applicare il limite inferiore.

### Il codice migliore

:::teorema{#codice-huffman} Procedimento di Huffman
In un elenco finito di almeno due voci, tutte di probabilità positiva, si riuniscano le due voci meno probabili in una sola, si costruisca il codice migliore per l’elenco abbreviato, e si distinguano le due voci aggiungendo uno zero e un uno alla parola comune. Il codice ottenuto ha la minima lunghezza media fra quelli a prefisso.
:::

:::dimostrazione
In un codice migliore una voce meno probabile non può avere una parola più corta di una più probabile, altrimenti scambiandole la media diminuirebbe. Le parole più lunghe sono almeno due e a coppie differiscono nella sola ultima cifra, perché una parola senza compagna si potrebbe accorciare. Si può dunque supporre che le due voci meno probabili, di probabilità $a$ e $b$, abbiano parole compagne. Togliendo l’ultima cifra si ha un codice per l’elenco abbreviato, e la media diminuisce di $a + b$, qualunque sia il codice. Rendere minima l’una equivale a rendere minima l’altra.
:::

La costruzione è quella di [MacKay (§ 5.5)]({{fonte:mackay}}). Applicata ai soli tre inizi del contabile, lasciando da parte le date e il seguito delle strisce, conduce alle stesse lunghezze, una cifra e due volte due, con una media di 1,260 cifre contro un’entropia di 0,979. Il difetto proviene dall’obbligo di usare almeno una cifra per i mesi sereni, la cui sorpresa è 0,435 bit. Codificando insieme gli inizi di due mesi indipendenti la media per mese scende a 1,002, con tre a 0,997, con quattro a 0,990. Per il [@lunghezza-energia] applicato ai blocchi l’eccedenza per mese non supera $1/n$, ma le voci della tabella sono $3^n$, e ogni cambiamento delle probabilità obbliga a rifarla.

# memoria

### Prevedere con un taccuino vuoto

Questa è la [regola di successione](../inferenza/#regola-successione) già ottenuta ordinando le palle sul tavolo di Bayes. Qui la ricaviamo dalle probabilità per poter cambiare la distribuzione iniziale.

:::teorema{#previsione-taccuino-appena} La regola di Laplace
Fissato $\theta$, le cifre siano indipendenti, ciascuna con probabilità $\theta$ di essere uno. Prima dei dati si attribuisca a $\theta$ una distribuzione uniforme fra zero e uno. Dopo $n$ cifre, delle quali $k$ uguali a uno, la probabilità che la successiva sia uno è

$$Q(1 ∣ k, n) = \frac{k + 1}{n + 2}.$$ {#regola-laplace}
:::

:::dimostrazione
Dopo i dati la densità di $\theta$ è proporzionale a $\theta^k (1 - \theta)^{n - k}$. La probabilità cercata è la media di $\theta$, cioè il rapporto fra gli integrali di $\theta^{k+1} (1 - \theta)^{n-k}$ e di $\theta^k (1 - \theta)^{n-k}$. Integrando per parti si trova che il secondo vale $k!\,(n - k)!/(n + 1)!$, e il primo $(k + 1)!\,(n - k)!/(n + 2)!$.
:::

La (@regola-laplace) equivale a scrivere in anticipo una tacca per ciascun esito. Un taccuino nuovo assegna un mezzo a entrambi, e nessuna previsione è mai zero, sicché nessun esito può avere un costo infinito. Le frequenze osservate, prese da sole, non hanno questa proprietà.

Il modello delle transizioni tiene un taccuino per ogni simbolo precedente. Si assegnano alle due probabilità di passare all’uno due leggi uniformi indipendenti. Con un contesto di $r$ simboli i taccuini sono $2^r$, e ciascuno impara dai soli esiti che lo riguardano. La condizione perché il destinatario possa seguire è che ogni previsione dipenda soltanto da cifre già trasmesse. La rispetta qualunque modello, per quanto complicato, purché sia calcolato nello stesso modo dalle due parti, e la stessa proprietà si ritroverà nei modelli del linguaggio.

# intervallo

### Un codice per qualunque previsione

:::teorema{#codifica-aritmetica} Codifica aritmetica
Un modello assegni a ogni cifra una probabilità che dipende dalle precedenti, e si divida ogni volta il tratto corrente in proporzione alle probabilità. Dopo $n$ cifre il tratto ha ampiezza

$$w = \prod_{t=1}^{n} Q(x_t ∣ x_1, \ldots, x_{t-1}) = Q(x_1, \ldots, x_n),$$ {#ampiezza-tratto}

e, se $w > 0$, la striscia si può indicare con meno di $-\log_2 w + 2$ cifre binarie, tali che il loro intervallo sia contenuto nel tratto.
:::

:::dimostrazione
A ogni passo l’ampiezza si moltiplica per la probabilità della cifra, e il prodotto è la probabilità della striscia per la regola della catena. Sia $m$ il più piccolo intero con $2^{-m} \le w/2$. Fra i multipli di $2^{-m}$ il primo non minore dell’inizio del tratto ne dista meno di $2^{-m}$, e l’intervallo di ampiezza $2^{-m}$ che comincia da esso termina prima della fine del tratto, poiché $2 \cdot 2^{-m} \le w$. Le sue $m$ cifre bastano, e $m < -\log_2 w + 2$.
:::

L’arrotondamento si paga una volta sola per tutta la striscia, mentre i codici a parole separate lo pagano a ogni simbolo. Il teorema separa due compiti che nei codici di Huffman andavano di pari passo. Il modello prevede, il codificatore trasforma le previsioni in cifre, e quest’ultimo è già quasi perfetto ([MacKay, § 6.2]({{fonte:mackay}})). Il margine maggiore rimane al primo.

:::esempio{#prime-quattro-cifre} Le prime quattro cifre a mano
Lo zero iniziale conserva la metà sinistra. L’uno che segue è il primo esito del taccuino dello zero e conserva il tratto fra 1/4 e 1/2. La terza cifra è uno zero, inaugura il taccuino dell’uno e lascia il tratto fra 1/4 e 3/8. Per la quarta si torna al taccuino dello zero, nel quale è già registrato un passaggio verso l’uno, e le probabilità sono un terzo e due terzi. Arriva un uno, e l’estremo sinistro avanza di un terzo del tratto, fino a $1/4 + (3/8 - 1/4)/3 = 7/24$. L’ampiezza è $3/8 - 7/24 = 1/12$, uguale al prodotto delle quattro previsioni, $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{2}{3}$.
:::

# laboratorio

### Nessun codice accorcia tutto

:::teorema{#qualche-striscia-allungarsi} Il prezzo di una striscia più corta
Nessun codice che assegni parole diverse alle strisce di $n$ cifre può accorciarle tutte. Se il codice è a prefisso, per accorciarne una bisogna allungarne un’altra. In ogni caso, per $1 \le c \le n$ intero, le strisce alle quali risparmia almeno $c$ cifre sono meno di una su $2^{c-1}$.
:::

:::dimostrazione
Le parole più corte di $n$ cifre, compresa quella vuota, sono $1 + 2 + \ldots + 2^{n-1} = 2^n - 1$, una meno delle strisce. Con $2^n$ parole di lunghezza $n$ la somma di Kraft vale già uno. Se una si accorcia, un’altra deve dunque allungarsi. Le parole di al più $n - c$ cifre sono $2^{n-c+1} - 1$, e la loro frazione rispetto a $2^n$ è minore di $2^{-(c-1)}$.
:::

Per dodici cifre le strisce sono 4.096 e le parole più corte 4.095. Meno di una striscia su sedici può risparmiare cinque cifre o più, come accade a quella di Nereide-7. Un compressore riesce perché le strisce che si presentano davvero sono poche fra tutte quelle possibili, e perché il suo modello le ha previste. Su strisce tutte equiprobabili nessun codice a prefisso può guadagnare in media.

:::esempio{#nereide-7-bastano} Perché per Nereide-7 bastano sette cifre
Per la striscia alternata il tratto va da circa 0,317123 a 0,329028. Il codice 0101001 vale 41 in base dieci, e i suoi confini, 41/128 e 42/128, ossia 0,3203125 e 0,328125, cadono entrambi nel tratto. Con sei cifre l’intervallo sarebbe ampio 1/64, più dell’1/84 disponibile. Il destinatario prende il punto medio dell’intervallo ricevuto e ripete le divisioni del mittente. A ogni passo il lato in cui cade il punto rivela una cifra, con la quale aggiorna i taccuini. Per successioni lunghe occorre ingrandire periodicamente il tratto, altrimenti gli estremi finirebbero per coincidere entro la precisione del calcolo.
:::

Per la striscia di Nereide-7 le cifre spedite sono sette, contro i 6,392 bit di sorpresa. Per il [@codifica-aritmetica] la differenza complessiva resta minore di due cifre a ogni lunghezza, e su $n$ letture lo scarto per lettura è quindi minore di $2/n$.

# conto

### Quanto costa imparare

:::teorema{#costo-taccuino} Il costo di un taccuino
Moltiplicando le previsioni della regola di Laplace, un taccuino con $n$ esiti di cui $k$ uguali a uno assegna alla successione la probabilità $k!\,(n - k)!/(n + 1)!$, in qualunque ordine siano gli esiti. Il costo è

$$\log_2 (n + 1) + \log_2 \binom{n}{k}.$$ {#due-parti-taccuino}
:::

:::dimostrazione
Al numeratore delle successive (@regola-laplace) compaiono, per gli uni, i numeri $1, 2, \ldots, k$, per gli zeri $1, 2, \ldots, n - k$, al denominatore $2, 3, \ldots, n + 1$. L’ordine non conta. Dividendo e moltiplicando per $n!$ si separano i due termini.
:::

Il primo addendo della (@due-parti-taccuino) è il costo di comunicare quale fra gli $n + 1$ valori di $k$ si sia verificato, il secondo quello di indicare la striscia fra quelle con lo stesso totale. Si prenda la striscia 000000111111 di Helion-9. A uno zero segue una volta l’uno su sei passaggi, a un uno segue sempre l’uno su cinque. I due taccuini danno $1/42$ e $1/6$. Con la prima cifra si ha $1/504$, ossia 8,977 bit. A parità di totale, il solo cambiamento di posto è costato $\log_2 6$ bit in più che a Nereide-7. Con la striscia mescolata di Vesper-3 si arriva a 14,036 bit.

:::proposizione{#prezzo-apprendimento} Il prezzo dell’apprendimento
Dopo $n > 0$ letture il taccuino spende fra zero e $\log_2(n + 1)$ bit in più del migliore fra i previsori che assegnano sempre la stessa probabilità all’uno.
:::

:::dimostrazione
Chi adopera come probabilità la frequenza osservata $f = k/n$ spende $n H_2(f)$ bit. Per la (@binomiale-entropia) il secondo addendo della (@due-parti-taccuino) non supera quel valore e gli è inferiore al più di $\log_2 (n + 1)$.
:::

La spesa supplementare cresce al più come il logaritmo della durata e, divisa per $n$, tende a zero. Un modello che impara mentre trasmette finisce dunque per spendere, a lettura, quanto il miglior previsore costante. Su 720 letture regolari il costo complessivo è di 17,988 bit, 0,025 per lettura.

:::esempio{#mezza-tacca-ciascun} Mezza tacca per ciascun esito
Krichevsky e Trofimov proposero di dimezzare le tacche iniziali, $Q(1 ∣ k, n) = (k + \frac{1}{2})/(n + 1)$. La striscia di Nereide-7 costa allora 5,171 bit in luogo di 6,392, e le 720 letture regolari 11,142 in luogo di 17,988. La striscia mescolata costa 15,093, uno in più del conto precedente. Per ciascun taccuino con $n > 0$ letture l’eccedenza rispetto al miglior previsore costante non supera $\frac{1}{2} \log_2 n + 1$, e nel caso peggiore nessuna regola può ridurre il termine principale al di sotto di $\frac{1}{2} \log_2 n$ ([Polyanskiy e Wu, §§ 13.4 e 13.5]({{fonte:polyanskiyWu}})).
:::

La metà di un logaritmo è il prezzo di un parametro ignoto, e si ritroverà quando ci chiederemo [quanti pesi scrivere](../serie/#prezzo-peso).

# regola

### La descrizione più breve

:::definizione{#def-mdl} Descrizione in due parti
Dato un insieme di modelli, ciascuno con una parola di lunghezza $L(M)$ di un codice a prefisso e una distribuzione sui dati, la lunghezza in due parti di un insieme di dati è $L(M) + L(\text{dati} ∣ M)$, dove il secondo termine è $-\log_2 P(\text{dati} ∣ M)$. Il criterio della minima descrizione sceglie il modello che la rende minima.
:::

:::teorema{#mdl-bayes} Descrizioni e probabilità
Se si attribuisce a ogni modello la probabilità iniziale $P(M) \propto 2^{-L(M)}$, il modello con la descrizione più breve è quello più probabile dopo i dati. La differenza fra due lunghezze è il logaritmo del rapporto fra le probabilità finali. La lunghezza ideale per la media dei modelli, pesata con le probabilità iniziali, non è mai più lungo della migliore descrizione in due parti.
:::

:::dimostrazione
Si ponga $Z = \sum_M 2^{-L(M)} \le 1$. Per la regola di Bayes $P(M ∣ \text{dati})$ è proporzionale a $P(M)\, P(\text{dati} ∣ M) = Z^{-1} 2^{-L(M) - L(\text{dati} ∣ M)}$, e ciò dimostra le prime due affermazioni. La media dei modelli assegna ai dati la probabilità $Z^{-1}\sum_M 2^{-L(M)} P(\text{dati} ∣ M)$, che non è minore di alcuno dei suoi addendi.
:::

Per la (@somma-kraft) dividere per $Z$ può soltanto accrescere il peso di ciascun modello o lasciarlo inalterato. Il primo termine della descrizione impedisce la scappatoia di un modello che sappia a memoria la striscia, perché la sua parola dovrebbe contenerla ([MacKay, § 28.3]({{fonte:mackay}})).

:::esempio{#soglia-dipende-codice} La soglia dipende dal codice
Con $k$ lampade spente la regola costa una cifra per il metodo, quattro per ogni posizione e quattro per la chiusura, la memoria sempre tredici. I due metodi pareggiano quando $1 + 4k + 4 = 13$, cioè per $k = 2$. Con un solo strumento fermo la regola costa quattro cifre meno della memoria. Se il destinatario sapesse già che si è fermato un solo strumento, la chiusura diverrebbe superflua e basterebbe la posizione. Il confronto riguarda sempre una coppia di codici ben precisa.
:::

# prova

### Che cosa garantisce una descrizione breve

La descrizione più breve di un quadro può essere una guida cattiva per il quadro successivo, come accadde alla trascrizione. Vi è tuttavia un legame fra brevità e capacità di prevedere, e lo si può enunciare con precisione.

:::proposizione{#guadagno-improbabile} Un risparmio improbabile
Se i dati provengono dalla distribuzione $P$, la probabilità che un altro codice a prefisso, fissato in anticipo, li descriva con almeno $c$ bit in meno di $-\log_2 P$ non supera $2^{-c}$.
:::

:::dimostrazione
I pesi $q(x) = 2^{-\ell(x)}$ del codice hanno somma al più uno. L’evento richiede $q(x) \ge 2^c P(x)$. La somma di $P(x)$ su tali $x$ non supera quella di $2^{-c} q(x)$, che è al più $2^{-c}$.
:::

Se la legge $P$ è quella vera, la probabilità di risparmiare in questo modo venti bit è dunque inferiore a una su un milione. È indispensabile che il codice sia fissato in anticipo. Vista la striscia, basta assegnarle la parola 0 e far cominciare per 1 tutte le altre. Come saprà il destinatario a quale striscia spetta lo zero?

:::teorema{#rasoio-occam} Un limite per le regole brevi
Ogni regola di un certo insieme abbia una parola di $L$ cifre in un codice a prefisso stabilito prima di vedere gli esempi. Per $0 < \delta < 1$, con probabilità almeno $1 - \delta$, ogni regola che non sbagli alcuno di $n$ esempi indipendenti estratti dalla stessa distribuzione ha una probabilità di errore, su nuovi esempi della stessa specie, minore di

$$\frac{L \ln 2 + \ln (1/\delta)}{n}.$$ {#limite-occam}
:::

:::dimostrazione
Sia $\varepsilon$ la probabilità di errore di una regola. La probabilità che non sbagli alcun esempio è $(1 - \varepsilon)^n \le e^{-n \varepsilon}$. Se $\varepsilon$ non è minore della (@limite-occam), il secondo membro non supera $\delta\, 2^{-L}$. Sommando su tutte le regole cattive, per la (@somma-kraft) la probabilità che almeno una di esse superi la prova non supera $\delta$.
:::

Una regola di cinque cifre che non sbagli cento esempi ha, con sicurezza del 95%, un errore inferiore al 6,5%. Per la trascrizione di un quadro con dodici lampade, lunga tredici cifre, lo stesso conto su dodici esempi dà un limite di poco superiore al 100%, cioè nessuna informazione. E se le dodici lampade dipendono da uno stesso filo, chi ci assicura che le dodici prove siano indipendenti? La brevità non rende vera una regola. Riduce il numero delle regole altrettanto semplici fra le quali si sarebbe potuto pescare per caso, e perciò rende più significativo l’accordo con i dati. L’ipotesi che i nuovi esempi siano della stessa specie resta affidata a chi conosce gli strumenti.
