# ricordi

### Perché il quadro si ferma

Il quadro ha $I$ lampade, ciascuna con stato $x_i = \pm 1$. I fili sono simmetrici, $w_{ij} = w_{ji}$, e nessuna lampada è collegata a sé stessa, $w_{ii} = 0$. Interrogare la lampada $i$ significa calcolare il segnale $a_i = \sum_j w_{ij} x_j$ e porre $x_i$ uguale al suo segno, lasciandola com’è se il segnale è nullo. Poiché ogni cambiamento modifica i segnali di tutte le altre, è lecito temere che il quadro continui a cambiare per sempre. Hopfield lo escluse associando a ogni stato un numero che le interrogazioni possono soltanto diminuire.

:::teorema{#energia-quadro} Convergenza del quadro
Si ponga

$$E(\mathbf{x}) = -\frac{1}{2} \sum_{i,j} w_{ij} x_i x_j.$$ {#energia}

Se le lampade sono interrogate una alla volta, ogni cambiamento di stato fa diminuire $E$. Dopo un numero finito di cambiamenti il quadro raggiunge uno stato che nessuna interrogazione modifica.
:::

:::dimostrazione
Cambi la sola lampada $i$, da $x_i$ a $-x_i$. Per la simmetria dei fili i termini della (@energia) che la contengono valgono insieme $-x_i a_i$, e poiché $w_{ii} = 0$ il segnale $a_i$ non dipende da $x_i$. La variazione è dunque $2 x_i a_i$. Il cambiamento avviene soltanto se $x_i$ e $a_i$ hanno segno opposto, e in tal caso la variazione è $-2|a_i| < 0$. Gli stati sono $2^I$, l’energia non può tornare a un valore già lasciato, e i cambiamenti devono finire.
:::

Una funzione che la dinamica fa diminuire e che è limitata inferiormente si chiama funzione di Ljapunov ([MacKay, § 42.4]({{fonte:mackay}})). Gli stati fermi sono i suoi minimi locali, e l’insieme degli stati da cui si scende verso un ricordo ne è il bacino. Una copia deformata ritrova l’originale quando cade nel bacino giusto.

Entrambe le ipotesi sono necessarie. Due lampade unite da un filo positivo, una accesa e l’altra spenta, se interrogate nello stesso istante si scambiano gli stati e continuano a scambiarseli. Con fili diversi nei due versi, $w_{12} = 1$ e $w_{21} = -1$, la prima cerca di imitare la seconda e la seconda di contraddire la prima, e il quadro non si ferma nemmeno interrogandole una alla volta.

### Segnale e rumore

Con la regola dei fili un ricordo $\mathbf{x}^{(n)}$ deve sostenersi contro gli altri $N - 1$. Si ponga il quadro esattamente in quello stato e si calcoli il segnale di una lampada separando il contributo del ricordo da quello degli altri,

$$a_i = (I - 1)\, x_i^{(n)} + \sum_{j \ne i} \sum_{m \ne n} x_i^{(m)} x_j^{(m)} x_j^{(n)}.$$ {#segnale-rumore}

Il primo termine tiene la lampada al suo posto. Se i ricordi sono stati estratti a caso, il secondo è una somma di $(I - 1)(N - 1)$ termini uguali a $\pm 1$, incorrelati e di media nulla, e la sua varianza è il loro numero. Per $I$ e $N$ grandi la somma è circa gaussiana, e la lampada cambia stato quando il rumore supera il segnale nel verso contrario. La probabilità è

$$P(\text{instabile}) \approx \Phi\left(-\sqrt{\frac{I}{N}}\right),$$ {#lampada-instabile}

dove $\Phi$ è la distribuzione cumulativa della gaussiana ridotta ([MacKay, § 42.7]({{fonte:mackay}})). Conta soltanto il rapporto fra ricordi e lampade. Con dieci ricordi in cento lampade la (@lampada-instabile) dà meno di uno su mille, con venti circa l’1,3%.

:::proposizione{#capienza-severa} Capienza senza errori
Affinché la probabilità che anche una sola lampada di un solo ricordo sia instabile resti minore di $\varepsilon$ basta, per $I$ grande, che

$$N \le \frac{I}{4 \ln I + 2 \ln (1/\varepsilon)}.$$ {#ricordi-esatti}
:::

:::dimostrazione
Le lampade da controllare sono $NI$, e la probabilità che almeno una sia instabile non supera la somma delle probabilità. Per $z > 0$ grande si ha $\Phi(-z) < e^{-z^2/2}$. Con $z^2 = I/N$ e $N < I$ basta dunque $I^2 e^{-I/(2N)} \le \varepsilon$, che passando ai logaritmi è la (@ricordi-esatti).
:::

Per mille lampade e $\varepsilon = 0{,}01$ si trovano 27 ricordi. Accettando qualche errore se ne possono conservare molti di più, ma la (@lampada-instabile) descrive soltanto la prima interrogazione. Le lampade che cambiano disturbano le altre, e oltre una certa densità il disturbo diventa una valanga. Per $I$ grande il passaggio è brusco e avviene a $0{,}138\, I$. Poco prima di quel valore accanto a ogni ricordo esiste ancora uno stato fermo, con l’1,6% di lampade diverse; poco dopo restano soltanto stati fermi estranei a tutti i ricordi.

:::esempio{#bit-filo} Quanti bit per filo
Un ricordo casuale contiene $I$ bit, e una copia con una frazione 0,016 di lampade sbagliate ne trasmette $I\,(1 - H_2(0{,}016))$. I fili sono circa $I^2/2$, e alla soglia ciascuno conserva

$$\frac{0{,}138\, I^2\, (1 - H_2(0{,}016))}{I^2/2} \approx 0{,}24 \text{ bit}.$$

Il neurone che classifica arrivava a [due bit per peso](../strati/#capacita-neurone). La regola dei fili si limita a sommare coppie, e non corregge gli errori che ne derivano. Scegliendo i fili con una discesa del gradiente, in modo che ogni lampada sia prevista dalle altre, la capienza aumenta ([MacKay, § 42.8]({{fonte:mackay}})).
:::

# laboratorio

### Lo stato nascosto

:::definizione{#def-rnn} Rete ricorrente
Una rete ricorrente legge una successione $\mathbf{x}_1, \mathbf{x}_2, \ldots$ e aggiorna uno stato $\mathbf{h}_t$ con la medesima regola a ogni passo,

$$\mathbf{h}_t = \tanh(\mathbf{x}_t U + \mathbf{h}_{t-1} W + \mathbf{b}).$$ {#rnn}

La previsione al passo $t$ è una softmax applicata a una trasformazione affine di $\mathbf{h}_t$.
:::

In un modello a finestra le parole uscite dalla finestra non hanno alcuna influenza, qualunque sia il numero dei pesi. Nella (@rnn) lo stato dipende da tutta la successione letta, e i pesi restano gli stessi a qualunque lunghezza. Rispetto alle [catene nascoste](../catena/#lettura) lo stato è una funzione determinata degli ingressi, e può assumere un continuo di valori ([Murphy I, § 15.2]({{fonte:murphy1}})). Resta da sapere per quanto tempo vi si conservi ciò che è stato letto.

Nel caso di un’unità sola e di ingressi nulli la regola si riduce a $h_t = \tanh(w\, h_{t-1})$, e il comportamento cambia quando $w$ supera uno.

:::proposizione{#punti-fermi} Uno o due ricordi
Se $0 < w \le 1$ lo stato tende a zero da qualunque valore iniziale, e $|h_t| \le w^t |h_0|$. Per $w > 1$ lo zero resta un punto fisso. Da ogni stato iniziale diverso da zero la successione tende al punto fisso dello stesso segno, $h^{*} > 0$ o il suo opposto.
:::

:::dimostrazione
Per $u > 0$ si ha $0 < \tanh u < u$, dunque $|h_t| \le w |h_{t-1}|$, e iterando si ottiene la prima disuguaglianza. Se $w = 1$ la successione $|h_t|$ decresce strettamente e il suo limite $\ell$ soddisfa $\tanh \ell = \ell$, cioè $\ell = 0$. Sia ora $w > 1$ e $h > 0$. La funzione $\tanh(w h) - h$ è concava, nulla in zero, con derivata iniziale $w - 1 > 0$, e negativa in $h = 1$; si annulla perciò in un solo punto positivo $h^{*}$, prima del quale è positiva e dopo il quale è negativa. Poiché $\tanh(wh)$ è crescente, la successione si avvicina ad $h^{*}$ senza oltrepassarlo e vi tende. Per $h < 0$ si cambiano tutti i segni.
:::

Con $w = 0{,}8$ la stima dà dopo quattro parole 0,410, e il valore effettivo è 0,288, perché la tangente comprime più di quanto la stima supponga. Con $w = 1{,}5$ si trova $h^{*} \approx 0{,}859$. Il segno del soggetto è in teoria conservato in entrambi i casi. La differenza si manifesta quando lo stato è disturbato.

### Lo stato come canale

Se fra una parola e l’altra allo stato si aggiunge un rumore indipendente, il soggetto $S$, lo stato $h_{t-1}$ e il successivo $h_t$ formano una catena di Markov. L’informazione che lo stato possiede sul soggetto può soltanto diminuire, $I(S; h_t) \le I(S; h_{t-1})$, poiché nessuna elaborazione restituisce ciò che è andato perduto ([Polyanskiy e Wu, teorema 3.7]({{fonte:polyanskiyWu}})). Quanto rapidamente diminuisca dipende dal peso. Trascurando la curvatura della tangente, lo stato dopo $t$ parole è $w^t h_0$ più una somma di rumori di varianza $\sigma^2$, il cui rapporto fra segnale e rumore è

$$\rho_t = \frac{w^{2t} (1 - w^2)}{\sigma^2 (1 - w^{2t})}.$$ {#rapporto-segnale}

Con $w < 1$ la (@rapporto-segnale) si riduce a ogni parola di un fattore che tende a $w^2$, e l’informazione, che non supera $\frac{1}{2} \log_2 (1 + \rho_t)$, scompare con la stessa rapidità. Per $\sigma = 0{,}2$ il limite vale 0,746 bit dopo quattro parole e 0,167 dopo otto. I valori misurati sono minori, mezzo bit e un ventesimo, perché la compressione della tangente si aggiunge a quella del peso. Con $w > 1$ ogni passo riporta lo stato verso $h^{*}$ o $-h^{*}$ e cancella una parte del rumore prima che si accumuli. Il ricordo si perde soltanto se un disturbo eccezionale fa passare lo stato dall’altra parte dello zero.

:::esempio{#appunto-bit} Dallo stato ai bit
La probabilità del plurale è la sigmoide di $3h$, e il costo del verbo giusto è $-\log_2 \sigma(3h)$.

<div class="sheet"><table><thead><tr><th scope="col">Parole lette</th><th scope="col">Stato</th><th scope="col">Probabilità</th><th scope="col">Bit</th></tr></thead><tbody><tr><th scope="row">0</th><td>1</td><td>0,953</td><td>0,070</td></tr><tr><th scope="row">1</th><td>0,664</td><td>0,880</td><td>0,184</td></tr><tr><th scope="row">2</th><td>0,486</td><td>0,811</td><td>0,302</td></tr><tr><th scope="row">4</th><td>0,288</td><td>0,704</td><td>0,507</td></tr><tr><th scope="row">12</th><td>0,046</td><td>0,535</td><td>0,904</td></tr></tbody></table></div>

Il segno non cambia mai, e chi potesse leggerlo senza errore conoscerebbe il soggetto dopo mille parole. Lo strumento che legge ha però una precisione finita.
:::

:::esempio{#cancellatura-vera} Una cancellatura vera
Si arrotondi lo stato all’intero più vicino dopo quattro parole. I valori 0,288 e $-0{,}288$ diventano entrambi zero. Con soggetti equiprobabili l’incertezza sul verbo passa da zero a un bit, e nessuna regola che legga soltanto lo stato può porvi rimedio.
:::

# ritorno

### Il gradiente attraverso il tempo

Per addestrare la rete occorre la derivata della perdita rispetto a un peso che è stato usato a ogni parola. Si immaginino le parole disposte in fila, con una copia dello stesso stadio per ciascuna, e si attribuisca a ogni copia un peso proprio $w_t$. La derivata rispetto al peso comune è la somma delle derivate rispetto alle copie, e il [calcolo a ritroso](../generazione/#errore) le fornisce tutte in una sola lettura all’indietro ([Murphy I, § 15.2.5]({{fonte:murphy1}})).

:::proposizione{#peso-usato-molte} Un peso usato molte volte
Sia $h_t = \tanh(w h_{t-1} + x_t)$ e la perdita $L$ dipenda dal solo stato finale $h_T$. Posto $\delta_t = \partial L/\partial h_t$, si ha

$$\delta_{t-1} = w (1 - h_t^2)\, \delta_t, \quad \frac{\partial L}{\partial w} = \sum_{t=1}^{T} \delta_t (1 - h_t^2)\, h_{t-1}.$$ {#ritorno-tempo}
:::

:::dimostrazione
La derivata della tangente iperbolica nel punto in cui essa vale $h_t$ è $1 - h_t^2$. La perdita dipende da $h_{t-1}$ soltanto attraverso $h_t$, e la prima formula è la regola della catena. Trattando come variabili distinte i pesi $w_t$ delle varie copie, la derivata rispetto a $w_t$ è $\delta_t (1 - h_t^2)\, h_{t-1}$, e ponendoli tutti uguali a $w$ le derivate si sommano.
:::

Il costo è proporzionale a $T$, e gli stati devono essere conservati fino al ritorno. Per successioni molto lunghe si interrompe il cammino dopo un numero prefissato di passi. La correzione che si ottiene ignora allora per costruzione ogni dipendenza più lontana.

### Attenuazione ed esplosione

:::teorema{#attenuazione-esplosione-limite} Crescita del segnale di ritorno
Nella rete (@rnn) sia $s$ il massimo allungamento prodotto dalla matrice $W$, cioè il massimo di $|\mathbf{v} W|/|\mathbf{v}|$. Il segnale che risale di $k$ passi soddisfa

$$|\mathbf{\delta}_{t-k}| \le s^k\, |\mathbf{\delta}_t|.$$ {#limite-segnale}
:::

:::dimostrazione
A ogni passo il segnale viene moltiplicato componente per componente per i numeri $1 - h_{t,i}^2$, compresi fra zero e uno, e poi per la trasposta di $W$. La prima operazione non allunga il vettore. La seconda lo allunga al più di $s$, perché una matrice e la sua trasposta hanno lo stesso massimo allungamento. Dopo $k$ passi si ha la (@limite-segnale).
:::

Se $s < 1$ il segnale si attenua almeno esponenzialmente. L’esplosione richiede $s > 1$, che è condizione necessaria e non basta, poiché le pendenze della tangente possono compensarla. Un fattore costante di 0,6 lascia dopo sei passi 0,047 del segnale, uno di 1,6 lo porta a 16,777. Nella rete a un’unità con $w = 0{,}8$ il prodotto dei fattori è 0,138 dopo quattro parole e 0,020 dopo dodici.

All’esplosione si rimedia limitando la lunghezza del gradiente $\mathbf{g}$, che si sostituisce con

$$\mathbf{g}' = \min\left(1, \frac{c}{|\mathbf{g}|}\right) \mathbf{g}.$$

La direzione non cambia, e lo spostamento resta una discesa, più breve ([Murphy I, § 13.4.2]({{fonte:murphy1}})). Un segnale attenuato non ne trae alcun vantaggio. La somma nella (@ritorno-tempo) contiene un termine per ogni distanza, e quelli delle parole lontane sono coperti da quelli delle vicine. La rete impara prima, e a volte soltanto, le dipendenze brevi.

### Un dilemma

Si potrebbe pensare di scegliere $w > 1$, che protegge il ricordo dal rumore. La proposizione seguente mostra che il segnale di ritorno non ne riceve alcun beneficio.

:::proposizione{#dilemma-memoria} Conservare e imparare
Nella rete a un’unità con $w > 1$ e ingressi nulli il fattore del segnale di ritorno nel punto fermo positivo $h^{*}$ è

$$w\,(1 - h^{*2}) < 1.$$ {#fattore-fermo}
:::

:::dimostrazione
La funzione $\tanh(wh)$ è strettamente concava per $h > 0$, e la sua pendenza in $h^{*}$ è minore della pendenza media fra zero e $h^{*}$, che vale $h^{*}/h^{*} = 1$. La pendenza in $h^{*}$ è il primo membro della (@fattore-fermo).
:::

Con $w = 1{,}5$ il fattore è 0,394, e dopo quattro parole il segnale è ridotto a 0,024, meno che con $w = 0{,}8$. La ragione è generale. Uno stato resiste ai disturbi quando piccole variazioni del passato non modificano il presente, e in tal caso anche la derivata del presente rispetto al passato è piccola. Occorre un’architettura nella quale la conservazione non dipenda dalla compressione degli scarti.

# lstm

### La memoria come somma

:::definizione{#def-lstm} Cella LSTM
Le tre porte sono vettori con componenti fra zero e uno,

$$\mathbf{f}_t &= \sigma(\mathbf{x}_t U_f + \mathbf{h}_{t-1} W_f + \mathbf{b}_f) \\ \mathbf{i}_t &= \sigma(\mathbf{x}_t U_i + \mathbf{h}_{t-1} W_i + \mathbf{b}_i) \\ \mathbf{o}_t &= \sigma(\mathbf{x}_t U_o + \mathbf{h}_{t-1} W_o + \mathbf{b}_o)$$

e il contenuto proposto è $\mathbf{g}_t = \tanh(\mathbf{x}_t U_g + \mathbf{h}_{t-1} W_g + \mathbf{b}_g)$. La memoria e lo stato sono

$$\mathbf{c}_t = \mathbf{f}_t \odot \mathbf{c}_{t-1} + \mathbf{i}_t \odot \mathbf{g}_t, \quad \mathbf{h}_t = \mathbf{o}_t \odot \tanh(\mathbf{c}_t).$$ {#cella}
:::

Le formule sono quelle di [Murphy I (§ 15.2.7.2)]({{fonte:murphy1}}). Il segno $\odot$ indica il prodotto componente per componente. La memoria viene aggiornata con una somma, mentre nella rete semplice lo stato passava ogni volta attraverso una matrice e una tangente.

:::proposizione{#memoria-svolta} La memoria svolta
Per ciascuna componente

$$c_T = \left(\prod_{t=1}^{T} f_t\right) c_0 + \sum_{s=1}^{T} \left(\prod_{t=s+1}^{T} f_t\right) i_s\, g_s,$$ {#cella-svolta}

e se le porte sono tenute ferme la derivata di $c_T$ rispetto a $c_s$ è il prodotto delle porte $f_t$ da $s + 1$ a $T$.
:::

:::dimostrazione
Per $T = 1$ è la definizione. Se vale fino a $T - 1$, moltiplicando per $f_T$ e sommando $i_T g_T$ si ottiene la formula per $T$. La derivata si legge sul coefficiente di $c_s$ quando la ricorrenza si fa partire da $s$.
:::

Il fattore di ogni passaggio è ora la porta $f$, che la rete può portare vicino a uno senza saturare lo stato e senza che la memoria si comprima. Il dilemma della (@fattore-fermo) è evitato perché, con $f = 1$, la memoria è un sommatore. Ogni suo valore è fermo, e gli scarti si conservano inalterati nei due versi del tempo. Il prezzo è che si conservano anche gli errori, e la rete deve decidere quando azzerarla. Le porte dipendono a loro volta dagli stati precedenti, e il segnale di ritorno percorre anche quelle vie. La (@cella-svolta) garantisce che fra tutte ve ne sia una sulla quale non è costretto ad attenuarsi.

:::esempio{#quattro-parole-porte} Quattro parole con le porte ferme
Con $f = 0{,}95$ e nessuna scrittura, dopo quattro parole resta $0{,}95^4 \approx 0{,}815$ della memoria. Con la porta di uscita a 0,9 lo stato è $0{,}9 \cdot \tanh(0{,}815) \approx 0{,}605$, la probabilità del plurale 0,860 e il costo 0,218 bit.
:::

### La porta all’inizio

Prima dell’addestramento i pesi sono piccoli e la porta vale circa $\sigma(b)$. Con $b = 0$ essa è aperta a metà, e dopo sedici parole il ricordo e il segnale di ritorno sono ridotti di 65.536 volte.

:::proposizione{#termine-porta} Il termine costante di una porta
Affinché dopo $T$ passi rimanga metà della memoria occorre $f = 2^{-1/T}$, cioè

$$b = \ln \frac{f}{1 - f} = -\ln\left(2^{1/T} - 1\right) \approx \ln \frac{T}{\ln 2}.$$ {#termine-iniziale}
:::

:::dimostrazione
La prima condizione è $f^T = 1/2$. L’inversa della sigmoide è $\ln(f/(1 - f))$, e $(1 - f)/f = 2^{1/T} - 1$. Per $T$ grande $2^{1/T} - 1 \approx (\ln 2)/T$.
:::

Per sedici parole la (@termine-iniziale) richiede $b \approx 3{,}12$, per trentadue 3,82. Il termine cresce soltanto con il logaritmo della distanza, e una scelta anche approssimativa allunga la memoria di molte volte. Murphy segnala lo stesso accorgimento, senza il quale le prestazioni sono spesso molto peggiori.

# gru

### Una media fra passato e proposta

:::definizione{#def-gru} Cella GRU
Con due porte $\mathbf{r}_t$ e $\mathbf{z}_t$, calcolate come quelle della LSTM,

$$\tilde{\mathbf{h}}_t &= \tanh(\mathbf{x}_t U + (\mathbf{r}_t \odot \mathbf{h}_{t-1}) W + \mathbf{b}) \\ \mathbf{h}_t &= \mathbf{z}_t \odot \mathbf{h}_{t-1} + (1 - \mathbf{z}_t) \odot \tilde{\mathbf{h}}_t.$$ {#gru-formule}
:::

Quando $\mathbf{r}$ è vicina a uno la proposta è quella della rete semplice, quando è vicina a zero la parola nuova viene letta come se nulla la precedesse ([Murphy I, § 15.2.7.1]({{fonte:murphy1}})). La seconda riga della (@gru-formule) è una media pesata, e ciò ha una conseguenza che la LSTM non possiede.

:::proposizione{#media-stati} Lo stato come media
Se le componenti di $\mathbf{h}_0$ sono comprese fra $-1$ e $1$ lo sono quelle di ogni $\mathbf{h}_t$. Ciascuna componente di $\mathbf{h}_T$ è una media dello stato iniziale e delle proposte $\tilde{h}_1, \ldots, \tilde{h}_T$, con pesi $\prod_{t} z_t$ e $(1 - z_s) \prod_{t>s} z_t$ non negativi e di somma uno.
:::

:::dimostrazione
La forma dei pesi segue dalla ricorrenza come per la LSTM. La loro somma $S_T$ soddisfa $S_T = z_T S_{T-1} + (1 - z_T)$ con $S_0 = 1$, dunque è sempre uno. Una media di numeri compresi fra $-1$ e $1$ è compresa fra gli stessi estremi.
:::

La memoria della LSTM può invece crescere senza limite, poiché le porte $f$ e $i$ sono indipendenti, e può contare. Nella GRU scrivere molto e conservare molto si escludono, e il risparmio di una porta è pagato con questa rinuncia. Lungo la via diretta il segnale di ritorno è moltiplicato a ogni passo per $z$, e l’argomento della sezione precedente si applica senza modifiche.

:::proposizione{#prezzo-porte} Il prezzo delle porte
Con ingressi di dimensione $d$ e stato di dimensione $m$ la rete semplice ha $m(d + m + 1)$ pesi, la GRU tre volte tanti, la LSTM quattro.
:::

:::dimostrazione
Ogni porta e ogni proposta richiedono una tabella $d \times m$ per l’ingresso, una $m \times m$ per lo stato e $m$ termini costanti. La rete semplice ha una sola proposta, la GRU una proposta e due porte, la LSTM una proposta e tre porte.
:::

Le reti di quattro unità con due ingressi, adoperate nella prova della distanza, hanno perciò 28 pesi nel caso semplice e 112 con le porte, oltre ai cinque della risposta.

# riassunto

### Quanto costa un riassunto

Un traduttore a due macchine modella la probabilità di una frase $y$ data la frase $x$ come

$$P(y ∣ x) = \prod_t P(y_t ∣ y_1, \ldots, y_{t-1}, \mathbf{h}),$$ {#traduzione}

dove $\mathbf{h} = f(x)$ è lo stato finale della prima ([Murphy I, § 15.2.3]({{fonte:murphy1}})). La perdita minima che si possa raggiungere con la (@traduzione) dipende da ciò che $\mathbf{h}$ ha conservato, e si può calcolare senza conoscere la rete.

:::teorema{#costo-riassunto} Il costo di un riassunto
Se $\mathbf{h}$ è funzione di $x$, il costo medio di $y$ per chi conosca soltanto $\mathbf{h}$ supera quello di chi conosca $x$ di

$$H(Y ∣ \mathbf{h}) - H(Y ∣ X) = I(X; Y ∣ \mathbf{h}).$$ {#perdita-riassunto}

Se $\mathbf{h}$ può assumere al più $2^B$ valori, $H(Y ∣ \mathbf{h}) \ge H(Y) - B$.
:::

:::dimostrazione
Poiché $\mathbf{h}$ è determinato da $x$ si ha $H(Y ∣ X) = H(Y ∣ X, \mathbf{h})$, e la differenza è per definizione l’informazione mutua condizionata. Per la seconda parte, $H(Y) - H(Y ∣ \mathbf{h}) = I(Y; \mathbf{h}) \le H(\mathbf{h}) \le B$.
:::

Nella coppia «cane nero» e «cane bianco», equiprobabili, il riassunto che conserva il solo nome perde un bit, che è l’incertezza sul colore. Il riassunto migliore non è quello che conserva di più: basta che renda nulla la (@perdita-riassunto), cioè che contenga quanto della prima frase serve alla seconda. Per una traduzione è quasi tutto. L’informazione di un testo cresce in proporzione alla lunghezza, mentre $B$ è fissato dal numero delle unità e dalla loro precisione, e oltre una certa lunghezza il teorema impone una perdita che nessun addestramento può evitare.

Durante l’addestramento la seconda macchina riceve come parole precedenti quelle vere, anche quando ne avrebbe scelta un’altra, e ciò corrisponde esattamente ai condizionamenti della (@traduzione) ([Murphy I, § 15.2.4]({{fonte:murphy1}})). Quando traduce da sola, le parole precedenti sono le proprie. Un errore la porta su frasi iniziate in un modo che l’addestramento non le ha mai mostrato, e può provocarne altri.

# attenzione

### Consultare tutti gli stati

:::definizione{#def-additiva} Attenzione additiva
Siano $\mathbf{h}_1, \ldots, \mathbf{h}_T$ gli stati della prima macchina e $\mathbf{q}$ quello della seconda. Con due tabelle $U$, $W$ e un vettore $\mathbf{v}$ appresi si calcolano

$$a_i = \tanh(\mathbf{q} U + \mathbf{h}_i W) \cdot \mathbf{v}, \quad \alpha_i = \frac{e^{a_i}}{\sum_j e^{a_j}}, \quad \mathbf{c} = \sum_i \alpha_i \mathbf{h}_i.$$ {#additiva}
:::

Nel linguaggio di [Murphy I (§ 15.4.1)]({{fonte:murphy1}}) è la consultazione sfumata di un dizionario. Una richiesta viene confrontata con le chiavi, e in luogo della voce scelta si restituisce una media di tutte. La scelta di una voce sola non avrebbe derivata utile, e la media ne ha una semplice.

:::proposizione{#derivata-attenzione} Come si corregge un’attenzione
Tenuti fermi gli stati, la derivata della media rispetto al punteggio $a_j$ è

$$\frac{\partial \mathbf{c}}{\partial a_j} = \alpha_j (\mathbf{h}_j - \mathbf{c}).$$ {#correzione-punteggio}
:::

:::dimostrazione
Dalla definizione della softmax $\partial \alpha_i/\partial a_j = \alpha_i (\delta_{ij} - \alpha_j)$, dove $\delta_{ij}$ vale uno se $i = j$ e zero altrimenti. Moltiplicando per $\mathbf{h}_i$ e sommando si ottiene $\alpha_j \mathbf{h}_j - \alpha_j \sum_i \alpha_i \mathbf{h}_i$.
:::

Aumentare un punteggio sposta la media verso lo stato corrispondente, in proporzione alla distanza che ancora la separa da esso. Uno stato con peso quasi nullo riceve una correzione quasi nulla, e questo spiega perché convenga partire con pesi quasi uguali. La media dà inoltre al segnale di ritorno un cammino diretto. La derivata di $\mathbf{c}$ rispetto a $\mathbf{h}_i$ contiene il termine $\alpha_i$, qualunque sia la distanza della parola $i$, e nessun prodotto di fattori lungo la frase. Il [@attenuazione-esplosione-limite], che limitava il segnale delle reti ricorrenti non si applica a questa via.

:::esempio{#tre-appunti-richiesta} Tre stati e una richiesta
La richiesta sia zero, gli stati $+1$, $0$ e $-1$, le tabelle uguali a uno. I punteggi sono le tangenti iperboliche, gli esponenziali 2,142, 1 e 0,467, i pesi 0,593, 0,277 e 0,129. La media è $0{,}593 - 0{,}129 \approx 0{,}464$. La probabilità del plurale si calcola dopo, ed è $\sigma(3 \cdot 0{,}464) \approx 0{,}801$. Il peso 0,593 dice quanto conti il primo stato nella media, e non va letto come una probabilità della risposta.
:::

Se si toglie lo stato $k$ i pesi rimasti si dividono tutti per $1 - \alpha_k$, e i loro rapporti non cambiano. Togliendo il primo nell’esempio il secondo passa a 0,682 e il terzo a 0,318.

Il costo cresce con il prodotto delle lunghezze. Per tradurre una frase di $T$ parole in una di $S$ si calcolano $T S$ punteggi, uno per ogni coppia, e la tabella dei pesi mostra a quali parole la macchina abbia attinto per ciascuna. La strettoia descritta dal [@costo-riassunto] scompare, perché ciò che la seconda macchina può leggere cresce con la frase. Gli stati sono però ancora calcolati uno dopo l’altro, e su macchine che eseguono molti calcoli insieme l’attesa è inevitabile. La forma con il prodotto scalare, e l’interpretazione della media pesata come risposta ottima, sono esaminate nel [capitolo seguente](../transformer/#variazionale).
