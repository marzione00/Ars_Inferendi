# lettura

### Il modello

:::definizione{#def-catena-nascosta} Modello di Markov nascosto
Una successione di stati $s_1, \ldots, s_T$, ciascuno fra $N$ possibili, è una catena di Markov con probabilità iniziali $\pi_i$ e di passaggio $A_{ij} = P(s_{t+1} = j ∣ s_t = i)$. A ogni passo lo stato produce un segno $o_t$ con probabilità $E_j(o_t) = P(o_t ∣ s_t = j)$, senza riguardo agli altri stati e agli altri segni. Si osservano soltanto i segni.
:::

La definizione contiene due ipotesi di indipendenza. Dato lo stato presente, il futuro della catena non dipende dal passato. Dato lo stato presente, il segno non dipende da nient’altro. Ne segue che la probabilità congiunta di una storia e di un registro è un prodotto,

$$P(o, s) = \pi_{s_1} E_{s_1}(o_1) \prod_{t=2}^{T} A_{s_{t-1} s_t} E_{s_t}(o_t).$$ {#prodotto-storia}

I segni, presi da soli, possono dipendere l’uno dall’altro anche a grande distanza. Il legame passa per gli stati. Qui sta la differenza rispetto alla [miscela di campane](../strutture/#lettura). Se la tabella $A$ avesse tutte le righe uguali, sapere quale campana abbia dato il segno di oggi non aiuterebbe a scegliere quella di domani ([Murphy II, § 29.2]({{fonte:murphy2}})).

# nastro

### Le tre domande

Le domande della direttrice corrispondono a tre operazioni diverse sulla (@prodotto-storia).

- La credibilità del nastro è la somma su tutte le storie, $P(o) = \sum_s P(o, s)$.
- Per un giorno si cerca la distribuzione condizionata $P(s_t ∣ o)$, che si ottiene sommando su tutti gli altri giorni. Il diario intero è la storia che rende massima $P(o, s)$.
- Per stimare le probabilità ignote si cercano i valori di $\pi$, $A$ ed $E$ che rendono massima $P(o)$.

Per via diretta ciascuna richiederebbe un elenco di $N^T$ storie, e nei tre casi l’elenco si evita per la medesima ragione. La (@prodotto-storia) è un prodotto di fattori che legano soltanto giorni vicini, e una somma, o un massimo, su un prodotto di questo genere si può eseguire un giorno alla volta.

:::esempio{#giorno-quattro} Un giorno su quattro
Sia $u$ la frequenza dei giorni di pioggia. A regime ne cominciano quanti ne finiscono, $(1 - u) \cdot 0{,}1 = u \cdot 0{,}3$, e $u = 1/4$, come vuole il [teorema sulle frequenze](../generazione/#frequenze-lunghe). Uno scatto capita dunque in $\frac{1}{4} \cdot 0{,}3 + \frac{3}{4} \cdot 0{,}1 = 0{,}15$ dei giorni.
:::

La persistenza del tempo si trasmette agli scatti, attenuata dal rumore del relè.

:::proposizione{#correlazione-segni} Correlazione fra i segni
In una catena stazionaria a due stati con probabilità di cambiamento $a$ e $b$, siano $e_0$ ed $e_1$ le probabilità di uno scatto nei due stati e $u$ la frequenza del secondo. Allora, per $k \ge 1$,

$$&\Cov(o_t, o_{t+k}) \\ &\quad = (e_1 - e_0)^2\, u (1 - u)\, (1 - a - b)^k.$$ {#covarianza-segni}
:::

:::dimostrazione
Dati gli stati, i segni di due giorni diversi sono indipendenti e hanno medie $e_{s_t}$ ed $e_{s_{t+k}}$. La covarianza dei segni è perciò quella delle due medie, che differiscono da una costante per $(e_1 - e_0)$ volte l’indicatore della pioggia. L’indicatore ha varianza $u(1 - u)$, e la sua covarianza con il valore iniziale si moltiplica a ogni passo per $1 - a - b$, come lo scarto della probabilità dal valore stazionario.
:::

Per Vesper-3 la (@covarianza-segni) vale 0,0045 a un giorno. Uno scatto porta la probabilità del successivo da 0,15 a 0,18. Il decadimento è quello di un’[autoregressione](../serie/#cisterna) con fattore 0,6, mentre la varianza di un segno contiene in più il rumore proprio del relè, che non lascia traccia sui giorni seguenti.

# avanti

### La somma eseguita un giorno alla volta

:::teorema{#ricorsione-avanti} Ricorrenza in avanti
Sia $a_t(j) = P(o_1, \ldots, o_t, s_t = j)$. Allora $a_1(j) = \pi_j E_j(o_1)$ e

$$a_t(j) = E_j(o_t) \sum_{i} a_{t-1}(i)\, A_{ij}, \quad P(o) = \sum_j a_T(j).$$ {#avanti-formula}

Il calcolo richiede un numero di operazioni proporzionale a $N^2 T$.
:::

:::dimostrazione
La probabilità $P(o_1, \ldots, o_t, s_{t-1} = i, s_t = j)$ è il prodotto di $a_{t-1}(i)$, di $A_{ij}$ e di $E_j(o_t)$, per le due ipotesi di indipendenza. Sommando su $i$ si ottiene $a_t(j)$. L’ultima uguaglianza somma sullo stato finale. A ogni passo si calcolano $N$ somme di $N$ prodotti.
:::

La somma su $N^T$ storie si riduce a $T$ passi perché tutte le storie che arrivano nello stesso stato assegnano la stessa probabilità a ogni dato seguito, e il fattore comune si può raccogliere una volta sola. È la proprietà distributiva, e [MacKay (§ 25.3)]({{fonte:mackay}}) presenta l’algoritmo in questa forma, come passaggio di messaggi lungo un reticolo. Il procedimento si interromperebbe se il segno di oggi dipendesse direttamente da uno stato lontano, perché due storie arrivate nella stessa casella non sarebbero più equivalenti.

### Prevedere e correggere

I numeri $a_t(j)$ diventano rapidamente minuscoli. Conviene dividerli a ogni passo per la loro somma, e il risultato ha un significato più diretto.

:::proposizione{#filtro-stati} Il filtro
Sia $f_t(j) = P(s_t = j ∣ o_1, \ldots, o_t)$ per un registro con $P(o) > 0$. La previsione parte da $p_1(j) = \pi_j$. Dal secondo giorno vale la prima delle formule seguenti, le altre due fin dal primo.

$$p_t(j) = \sum_i f_{t-1}(i)\, A_{ij}, \quad f_t(j) = \frac{E_j(o_t)\, p_t(j)}{Z_t}, \quad Z_t = \sum_j E_j(o_t)\, p_t(j).$$ {#filtro-formule}

Il numero $Z_t$ è la probabilità del segno $o_t$ dati i precedenti, e il costo del registro è $-\sum_t \log_2 Z_t$ bit.
:::

:::dimostrazione
La prima formula somma sui possibili stati di ieri. La seconda è la [regola di Bayes](../inferenza/#regola) con probabilità iniziale $p_t$. Il denominatore somma le probabilità congiunte del segno e dello stato, dati i segni passati. Il prodotto dei $Z_t$ è $P(o)$ per la [regola della catena](../informazione/#regola-catena).
:::

Ogni giorno comprende dunque una previsione, che sparge la probabilità secondo la tabella dei passaggi, e una correzione, che la concentra secondo il segno letto ([Murphy II, § 9.2.2]({{fonte:murphy2}})). La stessa alternanza si ritroverà nel capitolo seguente con stati continui. Il nastro 0010111000 costa 11,832 bit. A giorni indipendenti, con la stessa probabilità di scatto, ne occorrono 12,355. Su questo nastro la memoria del tempo fa dunque risparmiare poco più di mezzo bit.

# indietro

### Il messaggio che risale

:::teorema{#conto-ritroso} Ricorrenza all’indietro
Sia $b_t(i) = P(o_{t+1}, \ldots, o_T ∣ s_t = i)$, con $b_T(i) = 1$. Allora

$$b_t(i) = \sum_j A_{ij}\, E_j(o_{t+1})\, b_{t+1}(j), \quad P(s_t = j ∣ o) = \frac{a_t(j)\, b_t(j)}{\sum_i a_t(i)\, b_t(i)}.$$ {#indietro-formula}

Il denominatore è uguale a $P(o)$ per ogni $t$.
:::

:::dimostrazione
Si sommi su $s_{t+1} = j$. Fissato $s_{t+1}$, il segno $o_{t+1}$ è indipendente sia da $s_t$ sia dall’intera coda dei segni successivi. Anche la legge della coda, dato il nuovo stato, non dipende più dal vecchio. Si ottengono così i tre fattori. I segni della coda possono ben dipendere l’uno dall’altro. Per la seconda formula, fissato $s_t$, i segni fino a quel giorno e quelli successivi sono indipendenti. Dunque $P(o, s_t = j) = a_t(j)\, b_t(j)$. La somma su $j$ è $P(o)$, qualunque sia il giorno scelto.
:::

L’ultima osservazione offre un controllo gratuito. Se, a parte gli arrotondamenti e senza dividere le righe per la loro somma, i risultati di due giorni differiscono, una delle due tabelle contiene un errore. Il fattore $b_t$ non è una distribuzione di probabilità sugli stati, e le sue due voci possono essere entrambe piccole. Ne conta il rapporto. Per il quarto giorno del nastro $\log_2 (b_4(\text{pioggia})/b_4(\text{asciutto})) \approx 1{,}811$, e la probabilità di pioggia passa dal 31% al 61,2%.

:::proposizione{#futuro-aiuta} Il futuro aiuta in media
L’incertezza media sullo stato di un giorno, noto l’intero registro, non è maggiore di quella che si ha conoscendo i soli segni fino a quel giorno.
:::

:::dimostrazione
È la disuguaglianza $H(s_t ∣ o_1, \ldots, o_T) \le H(s_t ∣ o_1, \ldots, o_t)$. La differenza è l’informazione mutua fra lo stato e i segni futuri, dati quelli passati, che non è negativa.
:::

L’enunciato riguarda la media su tutti i registri possibili. In un caso particolare il futuro può aumentare il dubbio. Nel nastro esaminato la somma delle incertezze dei dieci giorni è di 8,721 bit con il filtro e di 8,875 con il lisciamento, perché gli scatti del quinto, sesto e settimo giorno rimettono in discussione serate che il filtro aveva giudicato quasi certamente asciutte.

# cammino

### Il massimo al posto della somma

:::teorema{#viterbi} Algoritmo di Viterbi
Sia $m_t(j)$ il minimo costo, in bit, di una storia che termini in $j$ il giorno $t$ e spieghi i primi $t$ segni. Si parte da $m_1(j) = -\log_2[\pi_j E_j(o_1)]$, assegnando costo infinito alla probabilità zero. Per $t \ge 2$ si ha

$$m_t(j) &= \min_i \left[m_{t-1}(i) - \log_2 A_{ij}\right] \\ &\quad - \log_2 E_j(o_t).$$ {#viterbi-formula}

Annotando per ogni casella lo stato $i$ che realizza il minimo, la storia più probabile si ricostruisce a ritroso dalla casella meno cara dell’ultimo giorno.
:::

:::dimostrazione
Il costo di una storia è la somma dei costi dello stato iniziale, dei passaggi e dei segni, per il logaritmo cambiato di segno della (@prodotto-storia). Si consideri la migliore storia che termina in $j$ passando il giorno prima per $i$. La sua parte fino al giorno $t - 1$ deve essere la migliore fra quelle che terminano in $i$. Se non lo fosse la si potrebbe sostituire con una meno costosa, lasciando invariato il resto. Il minimo su $i$ è la formula.
:::

La (@viterbi-formula) si ottiene dalla (@avanti-formula) sostituendo la somma con il minimo e il prodotto con la somma dei costi, e le due ricorrenze percorrono lo stesso reticolo. MacKay le chiama algoritmo minimo-somma e algoritmo somma-prodotto (§§ 25.3 e 26.3).

:::esempio{#costo-casella} Un costo per ogni casella
Il primo giorno, con un silenzio, l’asciutto costa $-\log_2(0{,}75 \cdot 0{,}9) \approx 0{,}567$ bit e la pioggia $-\log_2(0{,}25 \cdot 0{,}7) \approx 2{,}515$. Il secondo giorno la casella «pioggia» si raggiunge dall’asciutto con $0{,}567 - \log_2 0{,}1 \approx 3{,}889$, dalla pioggia con $2{,}515 - \log_2 0{,}7 \approx 3{,}029$. Si conserva il secondo cammino, si aggiunge il costo del silenzio, 0,515, e si annota la provenienza.
:::

### Due risposte a due domande

:::proposizione{#due-diari} Che cosa minimizza ciascun diario
Il diario composto giorno per giorno con lo stato più probabile secondo $P(s_t ∣ o)$ rende minimo il numero medio dei giorni sbagliati. La storia di Viterbi rende minima la probabilità che il diario contenga almeno un errore.
:::

:::dimostrazione
Il numero medio degli errori di un diario $d$ è $\sum_t (1 - P(s_t = d_t ∣ o))$. Ogni addendo dipende da un solo giorno e si rende minimo separatamente. La probabilità che il diario sia tutto esatto è $P(s = d ∣ o)$, massima per la storia più probabile.
:::

Sul nastro di dieci giorni il primo diario, con pioggia dal terzo al settimo, sbaglia in media 3,22 giorni, ed è esatto per intero con probabilità del 4,8%. La storia asciutta sbaglia in media 5,17 giorni, ed è esatta con probabilità del 5,6%. La scelta dipende dall’uso. In una catena che vieti certi passaggi, scegliendo i giorni separatamente si può perfino ottenere un diario impossibile. In un codice la distinzione è fra la parola più probabile e i singoli bit più probabili, e MacKay osserva che le due decodifiche possono non coincidere.

# taratura

### Conteggi frazionari

Per segni discreti, con un diario completo la (@prodotto-storia) è un prodotto di probabilità elevate ai conteggi, e i valori che la rendono massima sono le frequenze osservate. Quando il diario manca si possono contare i passaggi in media, secondo la distribuzione delle storie che il modello attuale ritiene credibili.

:::proposizione{#passaggi-attesi} Probabilità di un passaggio
La probabilità che il giorno $t$ la catena sia in $i$ e il seguente in $j$, dato il registro, è

$$x_t(i, j) = \frac{a_t(i)\, A_{ij}\, E_j(o_{t+1})\, b_{t+1}(j)}{P(o)}.$$ {#passaggio-doppio}
:::

:::dimostrazione
Il numeratore è la probabilità congiunta dei segni fino a $t$ con $s_t = i$, del passaggio, del segno $o_{t+1}$ e di quelli seguenti. Le due ipotesi di indipendenza danno i quattro fattori della formula.
:::

:::teorema{#baum-welch} Metodo di Baum e Welch
Per segni discreti e $P(o) > 0$ si calcolino i passaggi attesi con le probabilità attuali. Per ogni riga con denominatore positivo si ponga

$$A_{ij}' = \frac{\sum_{t<T} x_t(i, j)}{\sum_{t<T} P(s_t = i ∣ o)}.$$ {#nuovi-passaggi}

Si ponga $\pi'_i = P(s_1 = i ∣ o)$. Per i segni si contino le visite attese a $i$ nei giorni in cui compare ciascun segno e si divida per le visite attese a $i$ in tutti i giorni, ultimo compreso. Quando il denominatore è nullo si conservi la vecchia riga, tanto per i passaggi quanto per i segni. Con i nuovi valori $P(o)$ non è minore che con i vecchi.
:::

:::dimostrazione
È un caso del [metodo di massimizzazione del valore atteso](../strutture/#em-monotono), nel quale le variabili nascoste sono gli stati. Per il teorema generale basta che i nuovi valori rendano massima la media di $\log P(o, s)$ calcolata con le probabilità attuali delle storie. Per i passaggi essa contiene $\sum_{i,j} n_{ij} \log A_{ij}$, dove $n_{ij} = \sum_{t<T} x_t(i, j)$ è il conteggio atteso. Per ogni riga $i$ con conteggio totale positivo la somma è massima quando $A_{ij}$ è proporzionale a $n_{ij}$, in virtù della [disuguaglianza di Gibbs](../informazione/#disuguaglianza-gibbs-limite), e la somma su $j$ dei conteggi è il denominatore della (@nuovi-passaggi).
:::

Il teorema assicura che la credibilità non diminuisce, e nulla più ([Murphy II, § 29.4.1]({{fonte:murphy2}})). Il procedimento può arrestarsi in un massimo locale, e conviene ripeterlo da partenze diverse. Se i due stati si scambiano i nomi, le probabilità del registro restano identiche, e quale dei due sia chiamato «alto» dipende dalla partenza. Infine, poiché nella (@passaggio-doppio) compare il fattore $A_{ij}$, un passaggio che abbia ricevuto probabilità zero la conserva per sempre. Una partenza con uno zero equivale a un divieto.

# fiume

### Quanti anni per accorgersi di un cambiamento

Per le portate si usano le densità delle due campane al posto delle probabilità dei segni. Ogni anno entra nella media di un livello col peso che il lisciamento gli assegna. Dai quadrati degli scarti dalle nuove medie, con gli stessi pesi, si ricava la varianza comune. Dopo la taratura i livelli sono 1.097 e 851, l’ampiezza comune 127, e la probabilità di passare dal primo al secondo 0,036 all’anno. Con questi valori, stimati sul secolo intero, il filtro della (@filtro-formule) confronta ogni anno le due spiegazioni, e il modo più chiaro di seguirlo consiste nel contare i bit a favore dell’una o dell’altra.

:::proposizione{#prove-annuali} Prove raccolte ogni anno
Due campane con medie $\mu_1$ e $\mu_2$ e la stessa ampiezza $\sigma$ spieghino misure indipendenti. Se le misure provengono dalla seconda, il peso medio di una misura a suo favore è

$$D = \frac{(\mu_1 - \mu_2)^2}{2 \sigma^2 \ln 2} \text{ bit}.$$ {#peso-annuale}
:::

:::dimostrazione
Il logaritmo naturale del rapporto fra le due densità in $x$ è $\left[(x - \mu_1)^2 - (x - \mu_2)^2\right]/(2\sigma^2)$. La media del primo quadrato, quando $x$ proviene dalla seconda campana, è $\sigma^2 + (\mu_1 - \mu_2)^2$, quella del secondo è $\sigma^2$. Dividendo per $\ln 2$ si passa ai bit.
:::

Per il Nilo la (@peso-annuale) dà 2,7 bit per anno. Se il livello era certamente alto, al passaggio verso il basso mancano in partenza $\log_2 (0{,}964/0{,}036) \approx 4{,}7$ bit per raggiungere la parità. Si può dunque attendere che occorra un paio d’anni. Sul registro il filtro dà quasi parità alla fine del 1899, poi l’11% e il 2,5% al livello alto. Il lisciamento, che dispone anche degli anni seguenti, colloca il salto con maggior precisione.

La verosimiglianza raggiunta corrisponde a 908,8 bit. Si contano qui i cinque numeri che servono per tutto il secolo, i due livelli, l’ampiezza e due probabilità di passaggio. Anche la probabilità iniziale viene aggiornata, ma riguarda il primo anno soltanto e per convenzione non le si addebita il prezzo di un numero stimato su cent’anni. Al [prezzo](../serie/#prezzo-peso) di $\frac{1}{2} \log_2 100 \approx 3{,}32$ bit ciascuno si arriva a 925,4.

# limiti

### Quanto dura uno stato

:::proposizione{#durata-geometrica} Durate geometriche
Se, dato che lo stato dura ancora, esso si conserva al passo successivo con probabilità costante $0 \le r < 1$, la probabilità che duri esattamente $d$ passi è $r^{d-1}(1 - r)$, e la durata media è $1/(1 - r)$.
:::

:::dimostrazione
Lo stato deve conservarsi $d - 1$ volte e poi cambiare. La durata supera $d$ con probabilità $r^d$, e la media è la somma di queste probabilità per $d \ge 0$.
:::

La successione è non crescente, e la durata più frequente è di un passo solo. Per la pioggia di Vesper-3 la media è $1/0{,}3 \approx 3{,}3$ giorni. Durate con una misura propria si ottengono sostituendo a uno stato una fila di $n$ stati con la stessa legge dei segni, da percorrere in ordine. La durata diventa la somma di $n$ durate geometriche, e per $n > 1$ non può più essere di un passo solo ([Murphy II, § 29.5.1]({{fonte:murphy2}})).

### Un riassunto del passato

:::teorema{#memoria-illimitata} Nessuna finestra è sufficiente
Nel modello di Vesper-3 la probabilità di uno scatto, dato il passato, non è funzione degli ultimi $k$ segni, per nessun $k$.
:::

:::dimostrazione
Sia $q$ la probabilità di pioggia prevista per oggi. La probabilità di uno scatto è $0{,}1 + 0{,}2\, q$. Se lo scatto avviene, la pioggia prevista per domani diventa

$$q' = 0{,}1 + 0{,}6\, \frac{0{,}3\, q}{0{,}1 + 0{,}2\, q},$$ {#aggiornamento-scatto}

che è una funzione strettamente crescente di $q$. Due registri di $k+1$ giorni che differiscono nel primo segno e terminano con $k$ scatti hanno prima dei $k$ scatti due valori diversi di $q$. Per la (@aggiornamento-scatto) essi restano diversi dopo ogni scatto, e con essi le previsioni.
:::

Le previsioni dopo zero, uno, due e tre scatti sono 0,15, 0,18, 0,20 e 0,21, e tendono a 0,217, valore che si ottiene ponendo $q' = q$. L’intero passato agisce attraverso il solo numero $q$. Un riassunto di questo genere, aggiornato a ogni segno e sufficiente per la previsione, si dice statistica sufficiente. Qui il suo significato è stato stabilito dal modello. Nelle [reti ricorrenti](../memoria/#laboratorio) la forma del calcolo è la stessa, e il riassunto viene appreso.

:::esempio{#conto-stati} Quanti stati
Con due livelli e una sola ampiezza il Nilo richiede cinque numeri. Con $N$ stati i passaggi liberi sono $N(N - 1)$, perché ogni riga ha somma uno, e i dati devono pagarli tutti. Con tre livelli e la stessa convenzione sul primo anno i numeri diventano dieci, tre livelli, un’ampiezza e sei passaggi. Sul secolo del Nilo il terzo livello dovrebbe far risparmiare più di $5 \cdot 3{,}32 = 16{,}6$ bit sulle portate per pagarsi la descrizione.
:::
