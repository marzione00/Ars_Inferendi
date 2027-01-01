# lettura

### La regola di Rosenblatt

Si aggiunga alle misure di ogni scheda una coordinata costante uguale a uno, in modo che la terza manopola diventi un peso come gli altri. Una scheda è allora un vettore $\mathbf{x}$, le manopole un vettore $\mathbf{w}$, e la spia si accende quando $\mathbf{w} \cdot \mathbf{x} \ge 0$. Si indichi con $y$ la risposta voluta, $+1$ per accesa e $-1$ per spenta. La regola corregge soltanto quando la risposta è sbagliata, ponendo

$$\mathbf{w} \leftarrow \mathbf{w} + y\, \mathbf{x}.$$ {#regola-percettrone}

Una correzione migliora la risposta alla scheda che l’ha provocata, perché aumenta $y\, \mathbf{w} \cdot \mathbf{x}$ di $|\mathbf{x}|^2$, e può peggiorare le altre. Che il procedimento si arresti non è quindi evidente. Il teorema seguente ne dà la condizione.

:::teorema{#convergenza-percettrone} Convergenza del percettrone
Esistano un vettore $\mathbf{u}$ di lunghezza uno e un numero $\gamma > 0$ tali che $y\, \mathbf{u} \cdot \mathbf{x} \ge \gamma$ per ogni scheda, e sia $R$ la massima lunghezza dei vettori $\mathbf{x}$. Partendo da $\mathbf{w} = 0$ la regola compie al più $R^2/\gamma^2$ correzioni, in qualunque ordine si presentino le schede.
:::

:::dimostrazione
Dopo $k$ correzioni si ha $\mathbf{w} \cdot \mathbf{u} \ge k\gamma$, perché ogni correzione aumenta il prodotto di $y\, \mathbf{x} \cdot \mathbf{u} \ge \gamma$. D’altra parte $|\mathbf{w} + y\mathbf{x}|^2 = |\mathbf{w}|^2 + 2y\, \mathbf{w} \cdot \mathbf{x} + |\mathbf{x}|^2$, e il termine intermedio non è positivo, poiché la risposta era sbagliata. Il quadrato della lunghezza aumenta quindi al più di $R^2$ ogni volta, e dopo $k$ correzioni $|\mathbf{w}| \le R\sqrt{k}$. Il prodotto scalare con un vettore di lunghezza uno non supera la lunghezza, sicché $k\gamma \le R\sqrt{k}$, cioè $k \le R^2/\gamma^2$.
:::

Per la regola «almeno una misura alta» si ha $R^2 = 3$ e un margine possibile è $\gamma = 1/3$, ottenuto con $\mathbf{u} = (2, 2, -1)/3$. Il teorema assicura che le correzioni non superino 27, e l’officina ne contò cinque. Se le schede non sono separabili e si torna a presentarle tutte a ogni giro, la (@regola-percettrone) continua a correggere all’infinito. Per la regola di Nereide-7 si ripete il ciclo di quattro assetti visto nella tabella. La differenza fra i due comportamenti non permette tuttavia di riconoscere in anticipo il secondo caso, perché 27 correzioni e un milione sono entrambe compatibili con un margine molto piccolo ([Murphy I, § 10.2.5]({{fonte:murphy1}})).

# laboratorio

### L’errore di una pendenza misurata

:::proposizione{#differenze-centrate} Differenze centrate
Sia $L$ derivabile quattro volte. La pendenza misurata con due letture a distanza $\varepsilon$ dal punto $w$ è

$$\frac{L(w + \varepsilon) - L(w - \varepsilon)}{2\varepsilon} = L'(w) + \frac{\varepsilon^2}{6} L'''(w) + \ldots$$ {#sviluppo-centrato}
:::

:::dimostrazione
Si sviluppi $L(w \pm \varepsilon)$ secondo la formula di Taylor. Nella differenza i termini con potenze pari di $\varepsilon$ si elidono, quelli con potenze dispari raddoppiano. Dividendo per $2\varepsilon$ si ha la tesi.
:::

Per una parabola la derivata terza è nulla, e la (@sviluppo-centrato) è esatta a ogni distanza. In generale conviene avvicinare le due letture. I numeri di una macchina sono però arrotondati con un errore relativo $\nu$, e la differenza di due valori quasi uguali ne risente in misura crescente. L’errore complessivo è dell’ordine di $\varepsilon^2 |L'''|/6 + \nu |L|/\varepsilon$, minimo per $\varepsilon$ proporzionale alla radice cubica di $\nu$. Se la perdita e le sue prime tre derivate sono dell’ordine dell’unità, con sedici cifre significative la distanza migliore è intorno a un centomillesimo, e la pendenza si ottiene con una decina di cifre esatte.

### Perché scendere lungo il gradiente

Con molte manopole le pendenze formano un vettore $\nabla L$, e per uno spostamento piccolo $\mathbf{d}$ la perdita varia di $\nabla L \cdot \mathbf{d}$. Fra tutti gli spostamenti di lunghezza fissata il prodotto è minimo quando $\mathbf{d}$ ha la direzione opposta a $\nabla L$, poiché $\nabla L \cdot \mathbf{d} \ge -|\nabla L|\, |\mathbf{d}|$ con uguaglianza in quel solo caso ([Murphy I, § 8.2.1]({{fonte:murphy1}})). Misurare il gradiente per differenze richiede due valutazioni della perdita per ogni peso, e per una rete con un milione di pesi due milioni di valutazioni a ogni correzione. Il [calcolo a ritroso](../generazione/#errore) lo ottiene al costo di poche, e le differenze servono a verificarlo.

# xor

### Quante tabelle realizza una retta

:::proposizione{#dimostrazione-tutte-rette} Impossibilità per lo XOR
Nessuna scelta di $a$, $b$ e $c$ rende il punteggio $s(x, y) = ax + by + c$ non negativo in $(1, 0)$ e $(0, 1)$ e negativo in $(0, 0)$ e $(1, 1)$.
:::

:::dimostrazione
Si ha $s(1, 0) + s(0, 1) = a + b + 2c = s(0, 0) + s(1, 1)$. La prima somma dovrebbe essere non negativa, la seconda negativa.
:::

Il caso delle quattro schede è il primo di una successione che si può calcolare per intero. Si considerino $N$ schede descritte da $K$ numeri, disposte in posizione generale, cioè in modo che ogni gruppo di non più di $K$ sia formato da vettori indipendenti, e si contino le tabelle di risposte che un neurone con $K$ pesi può realizzare con punteggi tutti diversi da zero. Sulle schede con una coordinata costante non si perde nulla. Se qualche punteggio è nullo, basta aumentare la costante di meno del più piccolo valore assoluto fra i punteggi negativi, se ve ne sono.

:::teorema{#schede-ricordare-retta} Tabelle realizzabili da un neurone
Il numero delle tabelle realizzabili su $N$ punti in posizione generale con $K$ pesi è

$$T(N, K) = 2 \sum_{k=0}^{K-1} \binom{N - 1}{k}.$$ {#conteggio-cover}
:::

:::dimostrazione
Ogni punto $\mathbf{x}$ divide lo spazio dei pesi in due parti con il piano $\mathbf{w} \cdot \mathbf{x} = 0$, e le tabelle realizzabili corrispondono alle regioni in cui gli $N$ piani dividono lo spazio. Si aggiunga l’$N$-esimo piano ai precedenti. Esso taglia in due le regioni che attraversa e lascia intere le altre, e il loro numero aumenta di quante sono le regioni in cui gli altri $N - 1$ piani dividono il nuovo, che è uno spazio di dimensione $K - 1$. Dunque

$$T(N, K) = T(N - 1, K) + T(N - 1, K - 1).$$

Con $T(1, K) = 2$ e $T(N, 1) = 2$ la (@conteggio-cover) soddisfa le stesse condizioni, per la regola del triangolo di Tartaglia, e coincide con la soluzione.
:::

L’argomento è quello di [MacKay (§ 40.3)]({{fonte:mackay}}). Con due misure e la costante si ha $K = 3$, e la (@conteggio-cover) diventa $2[1 + (N - 1) + (N - 1)(N - 2)/2]$.

<div class="sheet"><table><thead><tr><th scope="col">Schede</th><th scope="col">Tabelle ottenibili</th><th scope="col">Tutte le tabelle</th><th scope="col">Parte</th></tr></thead><tbody><tr><th scope="row">3</th><td>8</td><td>8</td><td>1</td></tr><tr><th scope="row">4</th><td>14</td><td>16</td><td>0,875</td></tr><tr><th scope="row">5</th><td>22</td><td>32</td><td>0,6875</td></tr><tr><th scope="row">6</th><td>32</td><td>64</td><td>0,5</td></tr></tbody></table></div>

:::proposizione{#capacita-neurone} Due schede per peso
Si ha $T(N, K) = 2^N$ per $N \le K$, e $T(2K, K) = 2^{2K}/2$.
:::

:::dimostrazione
Per $N \le K$ la somma comprende tutti i coefficienti $\binom{N-1}{k}$ e vale $2^{N-1}$. Per $N = 2K$ essa comprende i primi $K$ dei $2K$ coefficienti $\binom{2K - 1}{k}$, che per simmetria sono la metà del totale $2^{2K-1}$.
:::

Un neurone ricorda qualunque tabella fino a $K$ schede, e ne ricorda la metà quando le schede sono $2K$. MacKay dimostra che per $K$ grande il passaggio da quasi tutte a quasi nessuna avviene in un intervallo sempre più stretto intorno a quel valore nella scala del rapporto $N/K$, e ne ricava una capacità di due bit per peso.

# strati

### Che cosa aggiunge uno strato

:::proposizione{#aggiungere-stadi-senza} Composizione di trasformazioni affini
Se $\mathbf{h} = \mathbf{x} A + \mathbf{b}$ e $\mathbf{z} = \mathbf{h} B + \mathbf{d}$, si ha $\mathbf{z} = \mathbf{x}(AB) + (\mathbf{b}B + \mathbf{d})$, che è ancora una trasformazione affine.
:::

:::dimostrazione
Sostituendo la prima espressione nella seconda si ha $(\mathbf{x} A + \mathbf{b}) B + \mathbf{d}$. Il prodotto di tabelle è distributivo rispetto alla somma e associativo, e i termini che non contengono $\mathbf{x}$ si raccolgono in un solo vettore.
:::

Per ottenere qualcosa di nuovo occorre interporre un’operazione che affine non sia. Con la ReLU, o con la soglia della spia, un solo strato intermedio basta a realizzare ogni tabella.

:::proposizione{#ogni-tabella} Ogni tabella con uno strato nascosto
Per ogni funzione che a $K$ leve associa zero o uno esiste una rete con uno strato nascosto di unità a soglia che la calcola, con un’unità per ciascuna delle schede in cui la funzione vale uno.
:::

:::dimostrazione
Sia $\mathbf{a}$ una di tali schede. Si dia peso $+1$ alle leve alzate in $\mathbf{a}$, peso $-1$ alle altre, e si ponga la soglia al numero delle leve alzate. La somma pesata raggiunge la soglia soltanto quando le leve sono esattamente quelle di $\mathbf{a}$. L’unità finale si accende se almeno una delle unità intermedie è accesa, regola che una somma con soglia realizza. Per una ReLU si sottragga alla somma la soglia e si aggiunga uno. Sulla scheda prescelta si ottiene uno, su tutte le altre la ReLU dà zero. Se nessuna scheda deve accendere la spia, basta tenerla sempre spenta.
:::

La costruzione dimostra che la rete esiste ([Murphy I, § 13.2.1]({{fonte:murphy1}})) e ne rivela il prezzo. Se gli uni sono più degli zeri si possono riconoscere gli zeri e invertire la risposta finale. Anche così, nel caso peggiore si impiega un’unità ogni due schede, un numero che raddoppia a ogni leva aggiunta. È una memoria, e su una scheda mai vista nulla dice di sensato.

### Il vantaggio della profondità

Con ingressi numerici una rete di ReLU calcola una funzione formata da tratti lineari, e il numero dei tratti misura la complessità di ciò che può rappresentare.

:::teorema{#vantaggio-profondita} Pochi strati larghi e molti strati stretti
Una rete con un ingresso, uno strato nascosto di $n$ ReLU e un’uscita affine ha al più $n + 1$ tratti lineari. Esiste una rete con $L$ strati di due ReLU ciascuno la cui uscita ha $2^L$ tratti fra zero e uno.
:::

:::dimostrazione
Nel primo caso l’uscita è una somma di $n$ termini, ciascuno dei quali cambia pendenza al più in un punto, e $n$ punti dividono la retta in $n + 1$ parti. Per il secondo si consideri $g(x) = 2\,\ReLU(x) - 4\,\ReLU(x - 1/2)$, che sale da zero a uno nella prima metà dell’intervallo e torna a zero nella seconda. Applicandola di nuovo, ciascuno dei tratti percorre l’intero intervallo da zero a uno e viene a sua volta piegato in due. Dopo $L$ applicazioni i tratti sono $2^L$.
:::

Per riprodurre la seconda funzione con un solo strato servirebbero almeno $2^L - 1$ unità. Con venti strati, e quaranta unità in tutto, i tratti sono più di un milione. L’esempio è costruito apposta, e mostra che cosa si possa guadagnare quando il problema ha una struttura a più livelli, nella quale ogni strato riutilizza ciò che i precedenti hanno calcolato ([Murphy I, § 13.2.5]({{fonte:murphy1}})). Che l’addestramento trovi tali soluzioni è una questione separata.

# softmax

### Quote e punteggi

La softmax trasforma i punteggi $z_1, \ldots, z_V$ in probabilità $q_i = e^{z_i}/\sum_j e^{z_j}$. Con due sole voci si riduce alla sigmoide della differenza, $q_1 = \sigma(z_1 - z_2)$, e i risultati del [quinto capitolo](../apprendimento/#fiducia) ne sono un caso particolare. L’effetto di una modifica si legge meglio sulle quote che sulle probabilità.

:::proposizione{#raddoppiare-peso-raddoppiare} Effetto di un punteggio
Se il punteggio della voce $i$ aumenta di $\delta$ e gli altri restano fermi, la quota $q_i/(1 - q_i)$ è moltiplicata per $e^{\delta}$, e i rapporti fra le altre probabilità non cambiano.
:::

:::dimostrazione
La quota è $e^{z_i}$ divisa per la somma degli altri esponenziali, che non dipende da $z_i$. Per due voci $j$ e $k$ diverse da $i$ il rapporto $q_j/q_k = e^{z_j - z_k}$ non contiene $z_i$.
:::

Partendo da tre voci equiprobabili la quota di «abbaia» è un mezzo. Aumentando il punteggio di $\ln 2$ essa diventa uno e la probabilità un mezzo, con un costo di un bit; aumentandolo di uno la quota diventa $e/2$, la probabilità 0,576 e il costo 0,796 bit. La seconda parte della proposizione segnala anche un limite. Se si aggiunge al lessico un sinonimo di «abbaia», esso sottrae probabilità a tutte le voci nella stessa proporzione, mentre sarebbe ragionevole che la togliesse soprattutto ad «abbaia»; spetta agli strati precedenti modificare i punteggi in modo che ciò avvenga.

:::esempio{#manopole-dispacci} Quante manopole per i dispacci
Un modello a trigrammi con dieci voci ha cento contesti, e per ognuno nove probabilità libere. Sono 900 numeri, e nei quattro dispacci se ne osserva una piccola parte. Una rete che legga due parole con righe di due coordinate, le combini in tre unità nascoste e dia un punteggio a ogni voce ne ha molti meno.

<div class="sheet"><table><thead><tr><th scope="col">Parte</th><th scope="col">Conto</th><th scope="col">Numeri</th></tr></thead><tbody><tr><th scope="row">Tabella delle righe</th><td>$10 \cdot 2$</td><td>20</td></tr><tr><th scope="row">Strato nascosto</th><td>$4 \cdot 3 + 3$</td><td>15</td></tr><tr><th scope="row">Punteggi</th><td>$3 \cdot 10 + 10$</td><td>40</td></tr><tr><th scope="row">Totale</th><td>$20 + 15 + 40$</td><td>75</td></tr></tbody></table></div>

Il risparmio ha un prezzo. Settantacinque numeri non possono descrivere una qualunque scelta di novecento.
:::

# ottimizzatore

### Il rumore di un campione

Sia la perdita una media su molti esempi, e si stimi il suo gradiente con quello di un gruppo di $B$ esempi estratti uniformemente, indipendentemente e con reinserimento. La stima è corretta in media, e la sua varianza è inversamente proporzionale a $B$. Raddoppiare il gruppo raddoppia il lavoro e dimezza la varianza, e l’errore tipico si riduce soltanto di un fattore $\sqrt{2}$. Conviene perciò compiere molti passi imprecisi, finché il rumore non diventa il fattore dominante. La proposizione seguente dice quando ciò accade.

:::proposizione{#regime-sgd} Discesa con rumore
Si minimizzi $\frac{1}{2} h (w - w^{*})^2$ con $h > 0$ e passi $w \leftarrow w - \eta\,(h (w - w^{*}) + \xi)$, dove $\xi$ è a ogni passo un rumore indipendente di media nulla e varianza $s^2/B$. Se $0 < \eta h < 2$, il valore medio di $(w - w^{*})^2$ tende a

$$\frac{\eta\, s^2}{B\, h\, (2 - \eta h)}.$$ {#rumore-residuo}
:::

:::dimostrazione
Posto $e = w - w^{*}$, il passo è $e \leftarrow (1 - \eta h) e - \eta \xi$. Il rumore è indipendente da $e$ e ha media nulla, e il quadrato medio $m$ segue la legge $m \leftarrow (1 - \eta h)^2 m + \eta^2 s^2/B$. Poiché $|1 - \eta h| < 1$ la successione converge al punto in cui $m\,(1 - (1 - \eta h)^2) = \eta^2 s^2/B$, cioè $m\, \eta h (2 - \eta h) = \eta^2 s^2 / B$.
:::

Con un tasso fisso e rumore non nullo la macchina oscilla intorno al minimo. Per $\eta h$ piccolo la (@rumore-residuo) dà una media dei quadrati degli scarti circa proporzionale a $\eta/B$. L’ampiezza tipica, che ne è la radice, è quindi proporzionale a $\sqrt{\eta/B}$. Per dimezzarla occorre quadruplicare il gruppo o ridurre a un quarto il tasso. Di qui l’uso di ridurre il tasso nel corso dell’addestramento o di aumentare il gruppo ([Murphy I, § 8.4.3]({{fonte:murphy1}})).

### Un passo per ogni peso

:::definizione{#correzione-adam} Adam
Sia $g_t$ la pendenza di un peso al passo $t$. Con $\beta_1$, $\beta_2$ non negativi e minori di uno si calcolano

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t, \quad s_t = \beta_2 s_{t-1} + (1 - \beta_2) g_t^2,$$ {#medie-adam}

partendo da zero, e si sposta il peso di $-\eta\, \hat{m}_t / (\sqrt{\hat{s}_t} + \epsilon)$, dove $\hat{m}_t = m_t/(1 - \beta_1^t)$ e $\hat{s}_t = s_t/(1 - \beta_2^t)$.
:::

I divisori correggono l’avvio da zero. Se le pendenze fossero tutte uguali a $g$, la prima delle (@medie-adam) darebbe $m_t = (1 - \beta_1^t) g$, e la correzione restituisce $g$ ([Murphy I, § 8.4.6.3]({{fonte:murphy1}})). Trascurando $\epsilon$, lo spostamento non cambia se tutte le pendenze di un peso sono moltiplicate per una costante positiva, perché numeratore e denominatore ne risultano moltiplicati allo stesso modo. Con questa approssimazione, se la pendenza iniziale non è nulla, al primo passo lo spostamento ha modulo $\eta$, con il segno opposto a quello della pendenza. Il metodo adatta quindi la lunghezza del passo a ciascun peso, e rimane al programmatore la scelta di $\eta$.

:::esempio{#numeri-tre-correzioni} I numeri delle tre correzioni
Per una risposta $y$, zero o uno, la pendenza del costo in bit è $(q - y)/\ln 2$. Per il gruppo si sostituisce $y$ con la media delle risposte. Il tasso è 0,2.

<div class="sheet"><table><thead><tr><th scope="col">Correzione</th><th scope="col">Pendenza</th><th scope="col">Nuovo peso</th><th scope="col">Costo medio</th></tr></thead><tbody><tr><th scope="row">Primo sì</th><td>−0,7213</td><td>0,1443</td><td>0,952</td></tr><tr><th scope="row">Primo no</th><td>0,7213</td><td>−0,1443</td><td>1,056</td></tr><tr><th scope="row">Gruppo</th><td>−0,3607</td><td>0,0721</td><td>0,975</td></tr><tr><th scope="row">Adam</th><td>−0,3607</td><td>0,2000</td><td>0,935</td></tr></tbody></table></div>

Il minimo si raggiunge quando la probabilità annunciata è 3/4, con $w = \ln 3 \approx 1{,}099$. Il costo è allora 0,811 bit, l’entropia delle risposte, e nessuna correzione può scendere al di sotto.
:::

# vettori

### Che cosa imparano le righe

Il modello skip-gram assegna a ogni nome $n$ una riga $\mathbf{v}_n$, a ogni verbo $c$ una riga $\mathbf{u}_c$, e pone $Q(c ∣ n) = e^{\mathbf{v}_n \cdot \mathbf{u}_c}/Z_n$ ([Murphy I, § 20.5.2.2]({{fonte:murphy1}})). Per un nome che nel registro è seguito dai verbi con frequenze $P(c ∣ n)$, la derivata del costo medio in unità naturali rispetto alla sua riga è

$$\frac{\partial \ell_n}{\partial \mathbf{v}_n} = \sum_c \left(Q(c ∣ n) - P(c ∣ n)\right) \mathbf{u}_c.$$ {#gradiente-skipgram}

Nella correzione la riga di ciascun verbo compare con un coefficiente positivo se quel verbo segue il nome più spesso di quanto il modello preveda, negativo nel caso opposto. È la somma di questi contributi a decidere lo spostamento.

:::proposizione{#stessi-vicini} Nomi con gli stessi vicini
Fissate le righe dei verbi, se due nomi hanno le stesse frequenze $P(c ∣ n)$, le loro righe hanno la stessa funzione di costo. A parità di riga le due derivate coincidono.
:::

:::dimostrazione
Il costo di un nome è $-\sum_c P(c ∣ n) \ln Q(c ∣ n)$, che dipende dal nome soltanto attraverso la sua riga e le frequenze. Se queste coincidono le due funzioni sono identiche, e identiche sono le derivate (@gradiente-skipgram) in uno stesso punto.
:::

Il costo di ciascun nome è una funzione convessa della sua riga, una volta fissate quelle dei verbi. La convessità non assicura né che il minimo sia raggiunto né che due righe finiscano vicine. Nel laboratorio si muovono anche le righe dei verbi. A ogni correzione si usa la perdita media sulle tre coppie, in unità naturali, con tasso 0,75. Il costo che si legge è convertito in bit. In questa prova «cane» e «cucciolo» si avvicinano e «gatto», con un verbo differente, si allontana.

### La tabella nascosta nei prodotti

Se le coordinate fossero tante quante le voci e tutte le frequenze fossero positive, il minimo si avrebbe con $Q(c ∣ n) = P(c ∣ n)$, cioè

$$\mathbf{v}_n \cdot \mathbf{u}_c = \ln P(c ∣ n) + a_n,$$ {#fattorizzazione}

dove $a_n$ è una costante arbitraria per ogni nome. Quando una frequenza è nulla la softmax, con punteggi finiti, non può riprodurla esattamente. Con abbastanza coordinate ci si può avvicinare al limite inferiore del costo quanto si vuole facendo scendere i punteggi relativi di quelle voci. Con poche coordinate il rango del prodotto delle due tabelle può non bastare per la (@fattorizzazione). Di qui la possibilità del credito fra parole. Le righe più ricche di dati contribuiscono a dare forma alle altre. Il legame con la scomposizione in valori singolari, e con l’informazione puntuale fra parola e contesto, è discusso in [Murphy I (§ 20.5.5)]({{fonte:murphy1}}).

### Che cosa significa una coordinata

:::definizione{#significa-coordinata} Codifica locale e distribuita
Una codifica è locale quando a ogni voce spetta una casella propria, distribuita quando ogni voce occupa tutte le coordinate e ogni coordinata serve a tutte le voci.
:::

La distinzione si trova in [Floreano e Mattiussi (§ 3.5)]({{fonte:floreano}}). Nelle righe apprese sarebbe imprudente leggere nella prima coordinata «animale» e nella seconda «abbaia». Ruotando insieme le righe dei nomi e quelle dei verbi i prodotti restano uguali, e con essi tutte le previsioni. Anzi, raddoppiando una coordinata di tutti i nomi e dimezzando la stessa coordinata dei verbi, i prodotti restano uguali ma le distanze fra i nomi possono cambiare.
