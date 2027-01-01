# lettura

### Lo stato e le misure

:::definizione{#def-spazio-stati} Modello nello spazio degli stati
Uno stato $x_t$, che può essere un numero o un vettore, evolve con una legge $P(x_t ∣ x_{t-1})$ e produce a ogni istante una misura $y_t$ con legge $P(y_t ∣ x_t)$. Dato lo stato presente, il futuro non dipende dal passato, e la misura non dipende da altro. Il modello si dice lineare e gaussiano quando

$$x_t = F x_{t-1} + u_t, \quad y_t = H x_t + r_t,$$ {#modello-lineare}

con stato iniziale gaussiano e rumori gaussiani $u_t$ e $r_t$ di media nulla e covarianze $Q$ e $R$. I rumori sono indipendenti fra loro, nel tempo e dallo stato iniziale.
:::

Le ipotesi di indipendenza sono quelle della [catena nascosta](../catena/#lettura), e il ragionamento che porta al filtro si ripete senza modifiche, salvo sostituire la somma sugli stati con un integrale.

:::teorema{#filtro-generale} Il filtro di Bayes
La distribuzione dello stato date le misure fino a $t$ si ottiene da quella dell’istante precedente con una previsione e una correzione,

$$P(x_t ∣ y_{<t}) &= \int P(x_t ∣ x_{t-1}) \\ &\quad \cdot P(x_{t-1} ∣ y_{<t})\, dx_{t-1}, \\ P(x_t ∣ y_{\le t}) &= \frac{P(y_t ∣ x_t)\, P(x_t ∣ y_{<t})}{P(y_t ∣ y_{<t})}.$$ {#due-mosse}
:::

:::dimostrazione
La prima formula somma sulla posizione precedente, e usa l’ipotesi che $x_t$, dato $x_{t-1}$, non dipenda dalle misure passate. La seconda è la regola di Bayes con distribuzione iniziale $P(x_t ∣ y_{<t})$, e usa l’ipotesi che la misura, dato lo stato, non dipenda dalle precedenti.
:::

La (@due-mosse) permette di sostituire l’intero registro con la distribuzione corrente dello stato. In generale una densità richiede una funzione. Nel modello (@modello-lineare) bastano una media e una matrice di covarianza. A partire da uno stato gaussiano, sia la previsione lineare con rumore gaussiano sia il condizionamento sulla nuova misura conservano la forma gaussiana ([Murphy II, § 8.2]({{fonte:murphy2}})).

# fusione

### Il prodotto di due campane

:::teorema{#fusione-campane} Fusione di due informazioni gaussiane
Lo stato abbia distribuzione iniziale gaussiana di media $m$ e varianza $P > 0$, e la misura $y$ sia lo stato più un errore gaussiano indipendente, di media nulla e varianza $R > 0$. Dopo la misura lo stato è gaussiano con

$$m' = m + K (y - m), \quad P' = (1 - K)\, P, \quad K = \frac{P}{P + R}.$$ {#guadagno-uno}

L’inverso della varianza, detto precisione, si somma, $1/P' = 1/P + 1/R$.
:::

:::dimostrazione
Il logaritmo della distribuzione finale è, a meno di una costante, $-\frac{1}{2}\left[(x - m)^2/P + (y - x)^2/R\right]$. È un trinomio di secondo grado in $x$, dunque la distribuzione è gaussiana. Il coefficiente di $x^2$ dà la precisione $1/P + 1/R$, cioè $P' = PR/(P + R) = (1 - K) P$. Il coefficiente di $x$ dà la media, $P'(m/P + y/R)$, che è $(1 - K) m + K y$.
:::

Per misure della stessa grandezza con errori indipendenti le precisioni si sommano come se ogni fonte portasse una quantità di sicurezza, e l’ordine in cui le misure arrivano è indifferente. L’informazione ricavata è la differenza fra le entropie delle due campane,

$$I(x; y) = \frac{1}{2} \log_2 \frac{P}{P'} = \frac{1}{2} \log_2 \left(1 + \frac{P}{R}\right).$$ {#informazione-misura}

Con $P = 4$ e $R = 1$ la (@guadagno-uno) dà $K = 0{,}8$, la stima 102,4 e la varianza 0,8, e la (@informazione-misura) 1,161 bit. La riduzione di entropia non dipende dal valore letto. Una misura sorprendente sposta la stima di più, e non la rende più incerta. È una proprietà delle campane di Gauss, che in generale non si estende ad altre distribuzioni.

:::proposizione{#conto-peso} Perché proprio quel peso
Siano $m$ e $y$ due stime della stessa grandezza con errori incorrelati, di media nulla e varianze $P$ e $R$, con $P + R > 0$, qualunque ne sia la distribuzione. Fra le combinazioni $(1 - K) m + K y$ quella con il minimo errore quadratico medio ha il peso $K = P/(P + R)$.
:::

:::dimostrazione
L’errore della combinazione ha varianza $(1 - K)^2 P + K^2 R$. La derivata $-2(1 - K) P + 2 K R$ si annulla in $K = P/(P + R)$, e la derivata seconda è positiva.
:::

Con $P = 4$ e $R = 1$ la varianza è 4 per $K = 0$, 1 per $K = 1$, 1,25 per $K = 1/2$ e 0,8 nel punto di minimo. L’ipotesi gaussiana del teorema serve dunque a stabilire che nessuna regola, nemmeno non lineare, possa fare meglio. Se la si abbandona, il filtro resta il migliore fra quelli lineari.

# guadagno

### Il regime

Si consideri un livello che si sposta a caso, $x_t = x_{t-1} + u_t$ con $u_t$ di varianza $q$, letto con un errore di varianza $r > 0$. Dalla (@guadagno-uno), se $P_t$ è la varianza prima della lettura, quella prima della lettura successiva è

$$P_{t+1} = \frac{P_t\, r}{P_t + r} + q.$$ {#ricorrenza-varianza}

I valori letti non vi compaiono. L’incertezza si può calcolare prima ancora di cominciare.

:::teorema{#guadagno-regime} Il guadagno a regime
Per $q > 0$ la (@ricorrenza-varianza) converge, da qualunque valore iniziale positivo, a

$$P = \frac{q + \sqrt{q^2 + 4 q r}}{2},$$ {#varianza-regime}

e vicino al limite lo scarto si riduce a ogni passo del fattore $(1 - K)^2$, con $K = P/(P + r)$.
:::

:::dimostrazione
Un punto fermo soddisfa $P^2 - q P - q r = 0$, che ha una sola radice positiva. La differenza fra due successioni che seguono la stessa regola è moltiplicata a ogni passo per $r^2/((P + r)(\tilde{P} + r))$, dove $P$ e $\tilde{P}$ sono i due valori presenti. Dopo il primo passo entrambi sono almeno $q$, e il fattore non supera $r^2/(q + r)^2 < 1$. Prendendo per una delle due successioni quella ferma si ha la convergenza. Il fattore tende a $(r/(P + r))^2 = (1 - K)^2$.
:::

Con $q = r = 1$ si trova $P = (1 + \sqrt{5})/2 \approx 1{,}618$ e $K \approx 0{,}618$. Vicino al limite lo scarto si riduce ogni volta a meno di un sesto, e dopo poche letture l’ignoranza di partenza conta ben poco. Per avere un limite positivo l’ipotesi $q > 0$ è essenziale. Con $q = 0$ la varianza tende a zero, e con essa il guadagno, con le conseguenze che si vedranno.

### Il lisciamento esponenziale

A regime la stima dopo la lettura è $m_t = m_{t-1} + K (y_t - m_{t-1})$. Iterando, nel limite di un passato indefinitamente lungo,

$$m_t = \sum_{j \ge 0} K (1 - K)^j\, y_{t-j},$$ {#pesi-esponenziali}

cioè una media delle letture passate con pesi che diminuiscono in progressione geometrica e hanno somma uno. L’età media di una lettura è $(1 - K)/K$, e con un guadagno di 0,267 la lettura di oggi pesa quanto una su $1/K \approx 3{,}7$ in una media a pesi uguali.

:::proposizione{#muth} Dal guadagno del filtro al coefficiente della media mobile
A regime le differenze delle letture sono una media mobile del primo ordine,

$$y_t - y_{t-1} = e_t - (1 - K)\, e_{t-1},$$ {#differenze-innovazioni}

dove $e_t = y_t - m_{t-1}$ è l’innovazione. Nel modello gaussiano le innovazioni a regime sono indipendenti e hanno tutte varianza $P + r$.
:::

:::dimostrazione
Si ha $y_t = m_{t-1} + e_t$ e $m_{t-1} = m_{t-2} + K e_{t-1}$. Sottraendo $y_{t-1} = m_{t-2} + e_{t-1}$ resta la (@differenze-innovazioni).
:::

È il modello che nel [settimo capitolo](../serie/#livello-arima) si era ricavato dalle covarianze, con $\theta = K - 1$. Per $q = r = 1$ le due vie danno la stessa correlazione a un passo, $-1/3$. L’equivalenza chiarisce in quale circostanza la vecchia regola dei magazzini sia la migliore, e fornisce il peso che andava scelto a occhio.

# navetta

### Più grandezze insieme

Quando lo stato è un vettore, gli errori delle sue componenti possono essere legati, e la varianza diventa una matrice. Il passo decisivo è una proprietà delle campane in più dimensioni.

:::proposizione{#condizionamento-gaussiano} Condizionamento di una campana
Siano $x$ e $y$ congiuntamente gaussiani, con medie $m$ e $\hat{y}$, varianze $P$ e $S$ e covarianza $C$ fra $x$ e $y$. Sia $S$ invertibile. Dato $y$, il vettore $x$ è gaussiano con media $m + C S^{-1} (y - \hat{y})$ e varianza $P - C S^{-1} C^{\top}$.
:::

:::dimostrazione
Si ponga $z = x - m - C S^{-1} (y - \hat{y})$. La covarianza fra $z$ e $y$ è $C - C S^{-1} S = 0$. Due variabili congiuntamente gaussiane e incorrelate sono indipendenti, e la distribuzione di $z$ non cambia quando $y$ è noto. Poiché $x$ è $z$ più un termine allora fissato, la sua media è quella indicata e la sua varianza quella di $z$, che vale $P - C S^{-1} C^{\top}$.
:::

:::teorema{#distanza-velocita-insieme} Filtro di Kalman
Per il modello (@modello-lineare) la distribuzione dello stato è gaussiana a ogni istante. La previsione è

$$m' = F m, \quad P' = F P F^{\top} + Q,$$ {#previsione-matrici}

e la correzione, con $S = H P' H^{\top} + R$ invertibile e $K = P' H^{\top} S^{-1}$,

$$m = m' + K (y - H m'), \quad P = (I - K H)\, P'.$$ {#correzione-matrici}
:::

:::dimostrazione
Una trasformazione lineare di una variabile gaussiana, con l’aggiunta di un rumore gaussiano indipendente, è gaussiana. La sua media e la sua varianza sono le (@previsione-matrici). Lo stato e la misura sono allora congiuntamente gaussiani, con $\hat{y} = H m'$, varianza della misura $S$ e covarianza $C = P' H^{\top}$. La (@correzione-matrici) è la [@condizionamento-gaussiano].
:::

È la derivazione di [Murphy II (§ 8.2.2)]({{fonte:murphy2}}). Per la navetta lo stato è la coppia formata da distanza e velocità, $F$ aggiunge la velocità alla distanza, $H$ estrae la distanza. Scrivendo $P'$ con le varianze $p$ e $v$ e la covarianza $c$, i due guadagni sono

$$K_1 = \frac{p}{p + R}, \quad K_2 = \frac{c}{p + R}.$$ {#due-guadagni}

La velocità non viene misurata, e la sua correzione è proporzionale al legame $c$ fra i due errori. Il legame nasce dalla previsione, perché una velocità maggiore del creduto porta una distanza maggiore del previsto. All’ottavo minuto i due guadagni sono 0,350 e 0,064.

Se $H$ estraesse soltanto la velocità, la distanza di partenza resterebbe ignota per sempre, poiché nessuna lettura ne porterebbe traccia. La condizione perché lo stato sia ricavabile dalle misure si dice osservabilità, e richiede che le letture successive $H x$, $H F x$, $H F^2 x$ e così via, in assenza di rumore, determinino $x$. Con due letture della distanza a un minuto l’una dall’altra la velocità è la loro differenza, e la condizione è soddisfatta.

:::proposizione{#minuti-silenzio} Il costo del silenzio
Se una lettura manca si salta la correzione. Siano ora $p$, $v$ e $c$ le due varianze e la covarianza dopo l’ultima lettura. Le accelerazioni, costanti entro ciascun minuto e di varianza $q$, siano indipendenti fra loro e dallo stato di partenza. Dopo $k$ minuti senza letture la varianza della distanza è

$$p + 2 k c + k^2 v + q\, \frac{k (4 k^2 - 1)}{12}.$$ {#varianza-silenzio}
:::

:::dimostrazione
La distanza dopo $k$ minuti è quella iniziale, più $k$ volte la velocità iniziale, più gli effetti delle accelerazioni. L’accelerazione del minuto dopo il quale restano ancora $j$ minuti interi sposta la navetta di $j + 1/2$ volte il proprio valore, per $j$ da 0 a $k - 1$. Le varianze si sommano, e la somma dei quadrati di $j + 1/2$ è $k(4k^2 - 1)/12$.
:::

Dopo l’ottava lettura $p = 5{,}602$, $c = 1{,}025$ e $v = 0{,}402$, con $q = 0{,}09$. Dopo quattro minuti la (@varianza-silenzio) dà 22,13, cioè un’incertezza di 4,7 km. Il termine $k^2 v$ dovuto alla velocità vale circa 6,4. Quello dovuto al legame fra i due errori, $2 k c$, vale ancora di più, 8,2. Al ritorno della lettura i guadagni della (@due-guadagni) sono 0,649 e 0,091, e l’innovazione di $-7{,}3$ km corregge la distanza e la velocità di $-4{,}7$ km e $-0{,}66$ km al minuto.

# fiume

### Rileggere con il seguito

:::teorema{#ritorno-rts} Il percorso a ritroso
Siano $m_t$, $P_t$ la media e la varianza dopo la lettura, per un livello che si sposta con varianza $q > 0$. All’ultimo istante $T$ si ponga $\tilde{m}_T = m_T$ e $\tilde{P}_T = P_T$. La stima che usa l’intero registro si ottiene risalendo verso il primo istante con

$$\tilde{m}_t &= m_t + J_t (\tilde{m}_{t+1} - m_t), \\ \tilde{P}_t &= P_t + J_t^2 (\tilde{P}_{t+1} - P_t - q),$$ {#ritroso-formule}

dove $J_t = P_t/(P_t + q)$.
:::

:::dimostrazione
Dato $x_{t+1}$, le misure successive a $t$ non aggiungono nulla su $x_t$. Lo stato $x_{t+1}$ è una misura di $x_t$ con errore di varianza $q$, e per il [@fusione-campane] la distribuzione di $x_t$ ha media $m_t + J_t (x_{t+1} - m_t)$ e varianza $(1 - J_t) P_t$. Non conoscendo $x_{t+1}$ lo si sostituisce con la sua distribuzione dato l’intero registro. La media è la prima formula, e la varianza è $(1 - J_t) P_t + J_t^2 \tilde{P}_{t+1}$. Poiché $J_t P_t = J_t^2 (P_t + q)$, essa coincide con la seconda.
:::

Il parametro $J_t$ dice quanto il domani informi sull’oggi, e si avvicina a uno quando il livello si sposta poco. Nessuna stima finale è più incerta di quella del filtro, perché $\tilde{P}_{t+1}$ non supera $P_t + q$.

In un vuoto di $n$ letture si incontrano le notizie che vengono dai due margini. Si supponga che nei due versi si sia raggiunto il regime, con varianza $P$ dopo la lettura al margine. Alla fine del vuoto il filtro ha accumulato la varianza $P + n q$. A distanza $k$ dall’ultima lettura precedente e $l$ dalla prima successiva si sommano le precisioni delle due previsioni, e la varianza è

$$\frac{(P + k q)(P + l q)}{2 P + (k + l) q}.$$ {#varianza-vuoto}

Per il Nilo $q = 1469 \approx 38{,}3^2$ e a regime l’incertezza del filtro è 63,5. Alla fine di un vuoto di vent’anni essa è 183, e al centro la (@varianza-vuoto), con $k = 10$ e $l = 11$, dà 98,6.

I due scarti tipici, 38 per lo spostamento e 123 per l’errore, si ricavano dal registro stesso. Si parte dalla lettura del 1871 con varianza $r$. Dal secondo anno si sommano i costi delle innovazioni, ciascuna gaussiana con varianza $S_t = P_{t-1} + q + r$, e si cercano i valori che rendono minima la somma. Anche per gli altri modelli si lascia fuori il costo del primo anno e si aggiunge il prezzo dei parametri, con la convenzione del capitolo precedente per i due livelli nascosti.

# sordo

### Un filtro troppo sicuro

:::proposizione{#guadagno-evanescente} Il guadagno che si spegne
Se si dichiara $q = 0$ e si parte senza informazioni, dopo $t$ letture il filtro calcola la loro media, il guadagno è $1/t$ e la varianza dichiarata $r/t$. Se il livello vero è $\mu_1$ per le prime $n$ letture e $\mu_2$ per le $m$ seguenti, lo scarto medio della stima da $\mu_2$ è

$$\frac{n}{n + m}\, (\mu_1 - \mu_2).$$ {#ritardo-stima}
:::

:::dimostrazione
Le precisioni si sommano, e dopo $t$ letture la precisione è $t/r$. Dopo la prima lettura, per $t > 1$, il guadagno $P/(P + r)$ con $P = r/(t - 1)$ è $1/t$, e la regola $m_t = m_{t-1} + (y_t - m_{t-1})/t$ è quella della media. La media di $n$ letture di livello $\mu_1$ e $m$ di livello $\mu_2$ è $(n \mu_1 + m \mu_2)/(n + m)$, da cui la (@ritardo-stima).
:::

La distanza si riduce in proporzione inversa al tempo, mentre la varianza dichiarata è già piccola. Per il Nilo, con ventotto anni al primo livello e settantadue al secondo, nel 1970 la stima è ancora di 69 unità sopra il livello presente, e il filtro dichiara un’incertezza di 12. Il guadagno a regime della (@varianza-regime) avrebbe assorbito lo stesso salto in pochi anni.

### Come accorgersene

:::teorema{#innovazioni-bianche} Innovazioni imprevedibili
Se il modello è esatto, le innovazioni $e_t = y_t - \mathbb{E}[y_t ∣ y_{<t}]$ hanno media nulla e sono incorrelate.
:::

:::dimostrazione
Dati i valori passati, la media di $e_t$ è nulla per definizione, dunque lo è anche la media complessiva. Per $s < t$ l’innovazione $e_s$ è funzione dei valori fino a $s$, e $\mathbb{E}[e_t e_s] = \mathbb{E}\left[e_s\, \mathbb{E}[e_t ∣ y_{<t}]\right] = 0$.
:::

La prova si esegue senza conoscere lo stato vero. Per innovazioni congiuntamente gaussiane e incorrelate, dunque indipendenti, in un gruppo di dodici la probabilità di avere tutti i segni uguali è $2 \cdot 2^{-12} = 1/2048$. Nel modello del livello che si sposta, correlazioni positive fra innovazioni vicine fanno sospettare un guadagno troppo basso, correlazioni negative un guadagno troppo alto. Il controllo suggerisce dove cercare l’errore. Aumentare $q$ è un rimedio che riconosce l’ignoranza e lascia al filtro la possibilità di correggersi.

:::proposizione{#decimali-finiscono} Quando i decimali finiscono
Per qualunque valore di $K$, anche arrotondato, l’espressione

$$P' = (1 - K)^2 P + K^2 R$$ {#forma-stabile}

non è negativa. Se $K$ differisce da quello ottimo di una quantità $\varepsilon$, il suo valore supera il minimo di $\varepsilon^2 (P + R)$, mentre $(1 - K) P$ differisce dal minimo di $\varepsilon P$, in un verso o nell’altro.
:::

:::dimostrazione
La (@forma-stabile) è una somma di termini non negativi, ed è una parabola in $K$ con minimo nel guadagno ottimo e coefficiente di secondo grado $P + R$. La seconda espressione è lineare in $K$.
:::

Con poche cifre la forma più breve può dunque perdere precisione o perfino scendere sotto lo zero se il calcolo dà $K > 1$. Occorre cautela soprattutto quando $R$ è molto piccolo rispetto a $P$ e $K$ è vicino a uno. James Potter propose di conservare la radice della varianza, che elevata al quadrato non può essere negativa, e il calcolatore di bordo dell’Apollo adottò la sua forma. I programmi attuali seguono ancora la stessa idea ([Murphy II, § 8.2.2.6]({{fonte:murphy2}})).

# particelle

### Quando una campana non basta

La misura della distanza dal faro non è una funzione lineare della posizione, e la distribuzione che ne risulta ha due massimi. Una campana può comunque essere scelta al meglio, in un senso preciso.

:::proposizione{#migliore-campana} La campana più vicina
Sia $p$ una densità con entropia finita e varianza finita e positiva. Fra tutte le campane di Gauss $q$, quella che rende minima la divergenza $D(p \,\|\, q)$ da $p$ ha la media e la varianza di $p$.
:::

:::dimostrazione
Si ha $D(p \,\|\, q) = \mathbb{E}_p[\ln p] - \mathbb{E}_p[\ln q]$, e solo il secondo termine dipende da $q$. Per una campana di media $m$ e varianza $s^2$ il termine $-\mathbb{E}_p[\ln q]$ vale $\frac{1}{2} \ln (2 \pi s^2) + \mathbb{E}_p[(x - m)^2]/(2 s^2)$. Il minimo in $m$ si ha nella media di $p$, e derivando rispetto a $s^2$ si trova che $s^2$ è la varianza.
:::

Per il battello la campana migliore è centrata sul faro, con uno scarto tipico di 3,74 km. Essa attribuisce il 21% alla fascia entro un chilometro dagli scogli, dove la distribuzione vera ha il 4%. Il criterio garantisce soltanto che nessun’altra campana sia migliore.

### Una folla al posto di una formula

:::teorema{#pesi-importanza} Campionamento con pesi
Siano $x_1, \ldots, x_n$ estratti indipendentemente dalla distribuzione prevista $P(x)$. Per la lettura $y$ la densità $P(y ∣ x)$ sia positiva e limitata al variare di $x$. Si ponga $w_i = P(y ∣ x_i)/\sum_j P(y ∣ x_j)$. Per ogni funzione $g$ di varianza finita sotto $P(x)$ si ha, quasi certamente,

$$\sum_i w_i\, g(x_i) \to \mathbb{E}[g(x) ∣ y], \quad n \to \infty.$$ {#media-pesata-folla}
:::

:::dimostrazione
Si dividano per $n$ il numeratore e il denominatore. Per la legge dei grandi numeri il primo tende a $\int g(x)\, P(y ∣ x)\, P(x)\, dx$, il secondo a $\int P(y ∣ x)\, P(x)\, dx = P(y)$. Il rapporto è la media secondo la regola di Bayes.
:::

Il filtro a particelle esegue così la correzione della (@due-mosse), e ottiene la previsione spostando ogni particella con la legge del moto. In una correzione con estrazioni indipendenti, sotto le ipotesi precedenti, l’errore tipico decresce come $1/\sqrt{n}$, e in nessun punto si è richiesto che le leggi siano lineari o gaussiane ([Murphy II, § 13.2]({{fonte:murphy2}})).

Se i pesi si moltiplicassero di passo in passo, una sola particella potrebbe finire per raccoglierli quasi tutti. La nuova estrazione secondo i pesi sostituisce le particelle inutili con copie di quelle buone. Una misura del bisogno è il numero efficace

$$n^{*} = \frac{1}{\sum_i w_i^2},$$ {#numero-efficace-folla}

uguale a $n$ quando i pesi sono uguali e a uno quando uno solo è diverso da zero. Le copie però non sono informazioni nuove, e a forza di estrarre la folla può ridursi ai discendenti di poche posizioni. Il numero necessario cresce rapidamente con la dimensione dello stato. Se i pesi sono prodotti di $d$ fattori indipendenti, per grandi folle il rapporto fra la (@numero-efficace-folla) e $n$ tende al prodotto dei rapporti delle singole componenti. Infatti si dividono per $n$ la somma dei pesi grezzi e quella dei loro quadrati e si applica la legge dei grandi numeri. Se ogni componente lascia una frazione $c$, in tutto rimane $c^d$, e con $c = 1/3$ e dieci componenti una particella ogni 59.049.

:::esempio{#campana-folla} Fra la campana e la folla
Le misure degli astronauti non erano proporzionali alla posizione. Il filtro esteso sostituisce a ogni passo la legge curva $h(x)$ con la retta tangente nella stima corrente, $h(m) + h'(m)(x - m)$, e applica le (@correzione-matrici) con $H = h'(m)$ e innovazione $y - h(m)$ ([Murphy II, § 8.3.2]({{fonte:murphy2}})). Il filtro detto unscented fa passare per la legge curva $2d + 1$ punti scelti attorno alla media e rifà la campana sui risultati (§ 8.4). Entrambi costano poco, e richiedono che la curvatura sia piccola entro l’incertezza presente e che una campana basti. Per l’eco del faro la tangente in $m = 0$ non esiste, e una campana sola descriverebbe male il risultato in ogni caso.
:::

# stato

### Come si conserva il passato

I tre capitoli sulle misure nel tempo hanno applicato lo stesso schema, quello della (@due-mosse), a stati di natura diversa.

<div class="sheet"><table><thead><tr><th scope="col">Modello</th><th scope="col">Sintesi</th><th scope="col">Previsione</th><th scope="col">Correzione</th></tr></thead><tbody><tr><th scope="row">Autoregressione</th><td>Gli ultimi valori, letti senza errore</td><td>Combinazione con pesi fissi</td><td>Il nuovo valore sostituisce il più vecchio</td></tr><tr><th scope="row">Catena nascosta</th><td>Una probabilità per ogni stato</td><td>Prodotto per la tabella dei passaggi</td><td>Regola di Bayes, stato per stato</td></tr><tr><th scope="row">Filtro di Kalman</th><td>Media e covarianza</td><td>Trasformazione lineare e aggiunta di rumore</td><td>Una parte dell’innovazione</td></tr><tr><th scope="row">Filtro a particelle</th><td>Una folla di posizioni</td><td>Ogni posizione si muove</td><td>Pesi e nuova estrazione</td></tr></tbody></table></div>

Se valgono le ipotesi del modello, una volta nota la distribuzione dello stato presente le misure passate non aggiungono nulla alla previsione delle future. Il filtro a particelle rappresenta quella distribuzione in modo approssimato. Una sequenza di innovazioni prevedibili può segnalare che la sintesi trascura qualcosa del moto. Anche innovazioni prive di correlazione, da sole, non garantiscono che il modello sia giusto.
