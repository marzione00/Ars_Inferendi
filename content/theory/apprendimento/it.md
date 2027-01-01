# lettura

### Più equazioni che incognite

Si abbiano $n$ misure $y_1, \ldots, y_n$ e si supponga che ciascuna debba essere una combinazione di $p$ grandezze note, con coefficienti incogniti $w_1, \ldots, w_p$. Raccogliendo le grandezze note in una tabella $X$ di $n$ righe e $p$ colonne, le previsioni sono $\hat{y} = X w$. Con $n > p$ il sistema $X w = y$ in generale non ha soluzione, e il criterio di Legendre sceglie i coefficienti che rendono minima $|y - X w|^2$.

:::teorema{#minimi-quadrati} Minimi quadrati
Il vettore $w$ rende minima $|y - X w|^2$ se e soltanto se gli scarti sono ortogonali a ciascuna colonna della tabella,

$$X^{\top} (X w - y) = 0.$$ {#equazioni-normali}

Il minimo è unico quando nessuna colonna è combinazione delle altre.
:::

:::dimostrazione
Sia $w$ una soluzione della (@equazioni-normali) e $w + d$ un altro vettore. Sviluppando il quadrato,

$$|y - X(w + d)|^2 = |y - X w|^2 + |X d|^2 + 2\, d^{\top} X^{\top} (X w - y),$$

e l’ultimo termine è nullo. La somma non può quindi diminuire, e resta uguale soltanto se $X d = 0$, cioè $d = 0$ quando le colonne sono indipendenti. Viceversa, se $g = X^{\top} (X w - y)$ non è nullo, uno spostamento $d = -\varepsilon g$ con $\varepsilon$ piccolo e positivo fa diminuire la somma di circa $2 \varepsilon |g|^2$.
:::

Le equazioni sono tante quante le incognite, come aveva notato Legendre. Geometricamente $X w$ percorre un piano al variare di $w$, e la (@equazioni-normali) individua il piede della perpendicolare condotta da $y$ al piano ([Murphy I, § 11.2.2]({{fonte:murphy1}})). Quando la tabella ha una sola colonna di uno, l’unica equazione è $\sum_i (w - y_i) = 0$, e la soluzione è la media.

# registro

### Che cosa si cerca

:::definizione{#def-modello} Modello e parametri
Un modello è una famiglia di regole $\hat{y} = f(x; w)$, una per ogni valore dei parametri $w$. Addestrare il modello significa scegliere $w$ in modo che una misura dell’errore sui dati disponibili, la perdita, sia la più piccola possibile.
:::

Le due scelte, della famiglia e del criterio, precedono i dati e ne condizionano la lettura. La famiglia $\hat{y} = w x$ afferma che senza vento la linea è perfetta e che ogni grado ha lo stesso effetto. Nessuna quantità di misure può correggere un’affermazione contenuta nella forma della regola.

Una regola non può nemmeno prevedere tutto. Le cifre alterate su cento oscillano da una sera all’altra anche a parità di vento, e il meglio che si possa chiedere è una buona previsione della loro distribuzione. La sezione seguente precisa che cosa significhi, e mostra che la risposta dipende dalla perdita.

# perdita

### La perdita decide che cosa si prevede

:::teorema{#media-condizionata} Il bersaglio dei quadrati
Se la risposta ha momento secondo finito, fra le previsioni $f$ di quadrato integrabile, quella che rende minimo $\mathbb{E}\left[(y - f(x))^2\right]$ è la media condizionata $m(x) = \mathbb{E}[y ∣ x]$, e per ogni altra

$$\mathbb{E}\left[(y - f(x))^2\right] = \mathbb{E}\left[(y - m(x))^2\right] + \mathbb{E}\left[(m(x) - f(x))^2\right].$$ {#rumore-errore}
:::

:::dimostrazione
Si scriva $y - f = (y - m) + (m - f)$ e si sviluppi il quadrato. Fissato $x$, il secondo termine è costante e il primo ha media nulla, dunque il doppio prodotto ha media nulla.
:::

Il primo addendo della (@rumore-errore) è l’oscillazione delle misure attorno alla loro media, e nessuna regola che legga soltanto $x$ può ridurlo. Il secondo misura quanto la regola si discosti dalla migliore, ed è la sola parte sulla quale l’addestramento possa agire.

:::proposizione{#quantile-perdita} Penalità diverse nei due versi
Se prevedere per difetto costa $a > 0$ per unità e prevedere per eccesso costa $b > 0$, per una risposta $y$ di valore assoluto integrabile è ottima ogni previsione $c$ tale che $P(y < c) \le a/(a+b) \le P(y \le c)$.
:::

:::dimostrazione
La perdita media è convessa. A sinistra di $c$ la sua pendenza è $(a+b)P(y < c)-a$, a destra è $(a+b)P(y \le c)-a$. La differenza viene dai casi in cui la previsione è esatta. Al minimo la prima pendenza è al più nulla e la seconda almeno nulla, da cui le due disuguaglianze.
:::

Con $a = b$ si ottiene la mediana. Se la risposta non ha massa in $c$, la previsione viene superata con probabilità $b/(a+b)$. Quando una sottostima costa nove volte una sovrastima, questa probabilità è un decimo ([Murphy II, § 14.3.2.1]({{fonte:murphy2}})).

:::esempio{#scarti-presi-senza} Gli scarti presi senza segno
Per le quattro sere la somma dei valori assoluti è $|2w - 6| + |4w - 8| + |3w - 5| + |w - 3|$, una linea spezzata con il minimo in $w = 2$, dove vale 4. Se nella quarta sera un impiegato trascrive 30 in luogo di 3, con i valori assoluti il peso migliore rimane 2. Con i quadrati passa da 2,067 a 2,967, perché uno scarto dieci volte maggiore pesa cento volte tanto. Legendre conosceva il pericolo e consigliava di togliere le equazioni il cui errore apparisse troppo grande.
:::

# pendenza

### La derivata della perdita

:::proposizione{#tangente-gradiente} Dalla tangente al gradiente
Per $L(w) = (w x - y)^2/2$ la derivata è

$$L'(w) = (w x - y)\, x.$$ {#gradiente-sera}

Con più parametri e previsione $\hat{y} = w \cdot x$ la derivata rispetto a $w_j$ è $(\hat{y} - y)\, x_j$.
:::

:::dimostrazione
Una piccola variazione del peso modifica la previsione di $x$ volte tanto, e una piccola variazione della previsione modifica la perdita in proporzione allo scarto, perché la derivata di $u^2/2$ è $u$. I due effetti si moltiplicano.
:::

Per $w = 1$ la (@gradiente-sera) dà $-4 \cdot 2 = -8$. Lo si può controllare senza derivate: con pesi di 1,01 e 0,99 la perdita vale 7,9202 e 8,0802, e la differenza divisa per 0,02 dà di nuovo $-8$. Il vettore delle derivate rispetto a tutti i parametri si chiama gradiente.

### Quando il fondo è uno solo

:::definizione{#def-convessa} Funzione convessa
Una funzione $L$ è convessa se il suo grafico sta sotto ogni corda, cioè $L(s u + (1 - s) v) \le s L(u) + (1 - s) L(v)$ per $0 \le s \le 1$.
:::

:::teorema{#minimo-globale} I minimi di una funzione convessa
Se $L$ è convessa, un punto in cui il gradiente è nullo rende minima $L$ su tutto lo spazio. La somma di funzioni convesse è convessa, e lo è la composizione di una funzione convessa con una funzione affine.
:::

:::dimostrazione
Per $v$ fissato si divida per $s$ la disuguaglianza $L(v + s(u - v)) - L(v) \le s (L(u) - L(v))$ e si faccia tendere $s$ a zero. Si ottiene $\nabla L(v) \cdot (u - v) \le L(u) - L(v)$, e se il gradiente in $v$ è nullo $L(u) \ge L(v)$ per ogni $u$. Le altre due proprietà seguono sommando le disuguaglianze, oppure sostituendo la funzione affine nella definizione.
:::

Per una regola lineare nei parametri la perdita quadratica è dunque convessa, qualunque siano i dati, e scendere conduce al minimo da ogni punto di partenza. Con uno strato intermedio la garanzia [viene meno](../generazione/#due-apparecchi-indistinguibili).

# laboratorio

### Quanto può essere lungo un passo

:::teorema{#discesa-garantita} Un passo che riduce la perdita
La pendenza di $L$ non cambi più di $M$ volte lo spostamento, $|\nabla L(u) - \nabla L(v)| \le M |u - v|$. Allora

$$L(w - \eta\, \nabla L(w)) \le L(w) - \eta \left(1 - \frac{\eta M}{2}\right) |\nabla L(w)|^2,$$ {#diminuzione-passo}

e la perdita diminuisce per ogni $0 < \eta < 2/M$, finché il gradiente non è nullo.
:::

:::dimostrazione
Lungo lo spostamento $d = -\eta \nabla L(w)$ la perdita varia dell’integrale di $\nabla L(w + s d) \cdot d$ per $s$ da zero a uno. L’integrando differisce da $\nabla L(w) \cdot d$ al più di $M s |d|^2$, dunque la variazione non supera $\nabla L(w) \cdot d + M |d|^2/2$. Sostituendo $d$ si ha la (@diminuzione-passo).
:::

La garanzia migliore si ha con $\eta = 1/M$, quando la perdita diminuisce almeno di $|\nabla L|^2/(2M)$. Il teorema non richiede che la perdita sia convessa, e vale per le reti dei capitoli seguenti, dove però $M$ è ignoto e il tasso si trova per tentativi ([Murphy I, § 8.2.2]({{fonte:murphy1}})).

:::esempio{#lunghezza-passo} La lunghezza del passo
Per una sola sera la perdita è una parabola con $M = x^2$, e il conto si può fare per intero. Sostituendo il nuovo peso nella previsione si trova $w' x - y = (1 - \eta x^2)(w x - y)$. Lo scarto diminuisce se $0 < \eta < 2/x^2$. Con vento di forza 4 il limite è 0,125. Un tasso di 0,2, innocuo nelle sere di forza 1, moltiplicherebbe per $-2{,}2$ lo scarto di una sera di forza 4.
:::

:::esempio{#quattro-sere-equazione} Le quattro sere in una sola equazione
Se le misure sono già tutte disponibili la (@equazioni-normali) si risolve subito. Con una sola colonna $2(2w - 6) + 4(4w - 8) + 3(3w - 5) + (w - 3) = 0$, cioè $30 w = 62$ e $w \approx 2{,}067$. La somma dei quadrati degli scarti vale 5,867. Con il peso di 2,2, che bilanciava i segni, era di 6,4. Dopo le quattro correzioni serali, con il peso a 1,8408, è ancora di 7,397.
:::

La correzione serale usa il gradiente di una sera alla volta. Ogni passo riduce la perdita di quella sera e può aumentare quella delle altre, sicché con un tasso costante il peso oscilla e non si ferma. Il vantaggio è di non dover conservare le misure e di seguire una linea che cambi nel tempo. La stessa regola fu applicata da Bernard Widrow e Marcian Hoff nel 1960 ai pesi di un neurone artificiale ([Floreano e Mattiussi, § 3.8]({{fonte:floreano}})), e il comportamento a regime della discesa con rumore è calcolato [più avanti](../strati/#regime-sgd).

# calma

### La retta con due parametri

:::proposizione{#due-incognite-due} Due incognite e due equazioni
Per la regola $\hat{y} = a + b x$ la (@equazioni-normali) equivale a

$$b = \frac{\sum_i (x_i - \bar{x})(y_i - \bar{y})}{\sum_i (x_i - \bar{x})^2}, \quad a = \bar{y} - b \bar{x}.$$ {#retta-centrata}
:::

:::dimostrazione
La colonna di uno chiede che la somma degli scarti sia nulla, da cui $a = \bar{y} - b \bar{x}$. Sostituendo, gli scarti diventano $b (x_i - \bar{x}) - (y_i - \bar{y})$. La loro ortogonalità alla colonna dei venti equivale a quella a $x_i - \bar{x}$, perché la somma è nulla, e dà il valore di $b$.
:::

Per le quattro sere $\bar{x} = 2{,}5$ e $\bar{y} = 5{,}5$, da cui $b = 7/5 = 1{,}4$ e $a = 2$. La somma dei quadrati scende da 5,867 a 3,2. In assenza di qualunque informazione sul vento rimarrebbe soltanto $a$, e la prima equazione darebbe la media dei quattro conteggi, 5,5 cifre.

### Una valle stretta

Con due parametri la perdita è una valle a due dimensioni, e la sua curvatura dipende dalla direzione. Nella direzione di curvatura $\lambda$ lo scarto dal fondo si moltiplica a ogni passo per $1 - \eta \lambda$. Il tasso deve essere inferiore a $2/\lambda_{\max}$, e la direzione meno curva procede allora con un fattore non migliore di $1 - 2 \lambda_{\min}/\lambda_{\max}$.

Per le quattro sere la tabella $X^{\top} X$ ha le righe 4, 10 e 10, 30, e le sue curvature sono 33,40 e 0,599. Il rapporto è 55,8, e la discesa si muove a zigzag in una valle stretta. Se il vento si misura a partire dalla sua media, 2,5, la tabella diventa diagonale con 4 e 5 e il rapporto scende a 1,25. Le previsioni raggiungibili sono le stesse, e il fondo si raggiunge in pochi passi. Sottrarre la media agli ingressi, e portarli a grandezze confrontabili, è uno degli accorgimenti più semplici e più efficaci dell’addestramento.

# prova

### Perché l’errore sui dati usati inganna

:::teorema{#scarto-atteso} Scarti sui dati usati e su dati nuovi
Le misure siano $y = X w^{*} + e$, con errori indipendenti di media nulla e varianza $\sigma^2$, e $w$ sia stimato con i minimi quadrati su $n$ misure con $p$ parametri. La somma media dei quadrati degli scarti sulle misure usate è $(n - p)\, \sigma^2$. Su misure nuove, prese negli stessi punti, è $(n + p)\, \sigma^2$.
:::

:::dimostrazione
Le previsioni $X w$ sono la proiezione di $y$ sul piano generato dalle colonne, che ha dimensione $p$. In un sistema di assi con i primi $p$ nel piano, gli errori hanno in ogni direzione varianza $\sigma^2$. Gli scarti sono la parte di $e$ perpendicolare al piano, che ha $n - p$ componenti. L’errore delle previsioni rispetto a $X w^{*}$ è la parte contenuta nel piano, con $p$ componenti, e su misure nuove si aggiunge ai loro $n$ errori, che ne sono indipendenti.
:::

La differenza media è $2 p\, \sigma^2$. Ogni parametro toglie agli scarti una parte di rumore e ne aggiunge altrettanta alle previsioni future. Con $p = n = 4$ gli scarti sono nulli qualunque cosa sia accaduta, e l’errore su sere nuove è doppio di quello inevitabile, anche nei punti già visitati. Fuori dal loro intervallo la curva di terzo grado sbaglia molto di più, come si è visto a vento zero.

Il teorema suppone che la legge vera appartenga alla famiglia. Quando non vi appartiene l’errore medio ha una parte ulteriore.

:::proposizione{#distorsione-varianza} Distorsione e varianza
Sia $\hat{f}$ la regola ricavata da un insieme casuale di dati, $\bar{f}$ la sua media su tutti gli insiemi possibili e $m$ la media condizionata. In ogni punto

$$\mathbb{E}\left[(\hat{f} - m)^2\right] = (\bar{f} - m)^2 + \mathbb{E}\left[(\hat{f} - \bar{f})^2\right].$$ {#distorsione-formula}
:::

:::dimostrazione
Si scriva $\hat{f} - m = (\hat{f} - \bar{f}) + (\bar{f} - m)$. Il secondo termine è costante, il primo ha media nulla, e il doppio prodotto scompare.
:::

Una famiglia povera sbaglia sempre nello stesso modo, una ricca insegue i dati e cambia con essi ([Murphy I, § 4.7.6]({{fonte:murphy1}})). I due addendi della (@distorsione-formula) non si possono osservare separatamente, e si ricorre a dati tenuti da parte.

### La convalida

Si lasci da parte una sera, si stimino i parametri sulle altre tre e si calcoli l’errore sulla sera esclusa. Ripetendo la prova per ciascuna sera e sommando i quadrati degli errori si ottiene 8,84 con un parametro, 9,43 con due e 142,2 con tre ([Murphy I, § 4.5.5]({{fonte:murphy1}})). Tre sere non bastano a determinare una curva con quattro parametri. La curva con tre parametri sbaglia molto in questa prova. Il confronto fra le due rette rimane incerto. La prima ha un lieve vantaggio sulle quattro sere prese a turno, la seconda prevede meglio la quinta e la sesta. Per scegliere fra le due sarebbe utile sapere che cosa accade alla linea nelle sere di calma.

:::esempio{#oscilla-sera} Quanto oscilla una sera
Per cento cifre indipendenti con probabilità $p$ d’inversione lo scarto tipico del conteggio è $\sqrt{100\, p (1 - p)}$. Con $p = 0{,}055$ vale circa 2,28 cifre. Per il [@scarto-atteso] la retta con due parametri suggerisce $\sigma^2 \approx 3{,}2/2 = 1{,}6$, cioè 1,26 cifre. Quattro sere fortunate possono dare l’impressione di una regola più precisa di quanto la linea consenta. Per dimezzare l’oscillazione relativa occorre spedire quattrocento zeri in luogo di cento.
:::

# colore

### Un costo che premia la sincerità

:::teorema{#parte-costo-evitare} La parte del costo che si può evitare
Un evento accada con probabilità $p$ e la previsione dichiarata sia $q$. Il costo medio in bit è

$$L(q) = -p \log_2 q - (1 - p) \log_2 (1 - q) = H_2(p) + D(p \,\|\, q),$$ {#costo-previsione}

dove $D$ è la divergenza fra le due distribuzioni. È minimo soltanto per $q = p$.
:::

:::dimostrazione
Si aggiunga e si sottragga $H_2(p) = -p \log_2 p - (1 - p) \log_2 (1 - p)$. La differenza è $p \log_2 (p/q) + (1 - p) \log_2 ((1 - p)/(1 - q))$, che per la [disuguaglianza di Gibbs](../informazione/#disuguaglianza-gibbs-limite) è positiva se $q \ne p$.
:::

Con $p = 0{,}8$ il minimo è 0,722 bit. L’eccedenza è di 0,132 bit per chi dichiara il 60% e di 0,618 per chi dichiara il 99%. Un criterio il cui minimo si ottiene dichiarando la probabilità che si ritiene vera si dice proprio. Il numero delle risposte esatte non lo è, perché resta uguale per ogni fiducia superiore a un mezzo, e non distingue i due impiegati. Anche il quadrato dello scarto fra $q$ e l’esito è un criterio proprio, come segue dal [@media-condizionata], ma punisce una certezza sbagliata con una penalità finita. Il logaritmo la punisce senza limite, ed è il solo dei due che si possa leggere come lunghezza di un messaggio.

# fiducia

### Dalla probabilità al suo logaritmo

:::proposizione{#rimane-soltanto-scarto} Perché rimane soltanto lo scarto
Con $q = \sigma(z) = 1/(1 + e^{-z})$ il costo medio di schede salve con frequenza $p$ ha le derivate

$$\frac{dL}{dz} = \frac{q - p}{\ln 2}, \quad \frac{d^2 L}{dz^2} = \frac{q (1 - q)}{\ln 2}.$$ {#derivate-fiducia}
:::

:::dimostrazione
Dalla (@costo-previsione) la derivata rispetto a $q$ è $(q - p)/(q (1 - q) \ln 2)$, e la derivata della sigmoide è $q (1 - q)$. Il prodotto si semplifica. Derivando ancora rispetto a $z$ si ottiene la seconda formula.
:::

La derivata seconda è positiva per ogni valore finito di $z$. Se $0 < p < 1$ vi è un unico minimo, dove $q = p$. Se le schede sono tutte salve o tutte perdute, il costo si avvicina a zero spingendo il punteggio sempre più lontano, in un verso o nell’altro. La derivata seconda non supera $1/(4 \ln 2) \approx 0{,}361$. Per il [@discesa-garantita], con un tasso positivo inferiore a $8 \ln 2 \approx 5{,}55$ il costo diminuisce a ogni passo finché il gradiente è diverso da zero. Partendo da $z = 0$ con $p = 0{,}8$ il gradiente vale circa $-0{,}433$. Il passo di 1,7 usato nel laboratorio porta a $z \approx 0{,}736$, cioè a una fiducia del 67,6%.

La semplificazione dipende dall’avere accoppiato la sigmoide al costo logaritmico. Se si usasse il quadrato dello scarto, la derivata rispetto a $z$ conterrebbe il fattore $q (1 - q)$, e chi dichiarasse il 99,9% sbagliando riceverebbe una correzione quasi nulla. Con le (@derivate-fiducia) la correzione è massima proprio quando l’errore è grande.

# vento

### La regressione logistica

:::definizione{#def-logistica} Regressione logistica
A ogni scheda, con ingressi $x$ ed esito $t$ uguale a uno o a zero, si assegna la probabilità $q = \sigma(a + b x)$. I parametri sono quelli che rendono minimo il costo complessivo degli esiti.
:::

:::teorema{#stessa-correzione-due} La stessa correzione per i due problemi
Misurando il costo con logaritmi naturali, il suo gradiente è la somma sulle schede di $(q - t)$ moltiplicato per l’ingresso, dove l’ingresso di $a$ è sempre uno. Il costo è convesso, e nel punto di minimo la somma delle probabilità dichiarate è uguale al numero delle schede salve.
:::

:::dimostrazione
Per ciascuna scheda si applicano le (@derivate-fiducia) con $p = t$ e senza il fattore $\ln 2$, e si moltiplica per la derivata di $z = a + b x$ rispetto al parametro. Il costo è convesso in $z$, che è affine nei parametri. Annullando la derivata rispetto ad $a$ si ottiene l’ultima affermazione.
:::

Il gradiente ha la forma $(\text{previsione} - \text{esito})\, x$ già trovata per la retta con la (@gradiente-sera), come osservano [MacKay (§ 39.3)]({{fonte:mackay}}) e [Murphy I (§ 10.2)]({{fonte:murphy1}}). L’uguaglianza delle somme si può controllare sulle ottanta schede: le probabilità 0,973, 0,945, 0,890 e 0,792, moltiplicate per venti, sommano a 72, quante sono le schede salve.

Il minimo può anche non esistere. Se tutte le schede salve provengono da sere più calme di tutte le perdute, moltiplicando $a$ e $b$ per un fattore crescente la fiducia tende alla certezza dell’esito osservato e il costo a zero, senza mai raggiungerlo. I parametri crescono allora senza limite, e la regola diventa una soglia netta ricavata da pochi casi.

:::proposizione{#pesi-preferiti} Un’opinione iniziale sui pesi
Se prima dei dati i pesi si ritengono distribuiti come una campana di media nulla e varianza $s^2$, i pesi più probabili dopo i dati rendono minimo il costo, in logaritmi naturali, aumentato di

$$\frac{1}{2 s^2} \sum_j w_j^2.$$ {#penalita-pesi}
:::

:::dimostrazione
Per la regola di Bayes il logaritmo della probabilità finale è la somma di quello della verosimiglianza, che è il costo cambiato di segno, e di quello della distribuzione iniziale, che a meno di costanti è la (@penalita-pesi) cambiata di segno.
:::

Con questa aggiunta il minimo esiste sempre ed è unico. [MacKay (§ 41.1)]({{fonte:mackay}}) interpreta in tal modo l’addestramento come un’inferenza, nella quale la penalità esprime un’ipotesi dichiarata. Dal suo punto di vista un solo vettore di pesi è comunque un riassunto povero, poiché molti altri spiegano gli esiti quasi altrettanto bene.

:::proposizione{#incertezza-pesi} Quanto sono incerti i parametri
Vicino al minimo il costo è circa una parabola, con la tabella delle curvature $\sum_i q_i (1 - q_i)\, x_i x_i^{\top}$. L’inversa di questa tabella è la varianza della campana che approssima la distribuzione dei parametri dopo i dati.
:::

:::dimostrazione
La tabella è la derivata seconda del costo, che si ricava dalla seconda delle (@derivate-fiducia) come nel teorema precedente. L’esponenziale di una parabola cambiata di segno è una campana, la cui precisione è la curvatura.
:::

Per le ottanta schede l’incertezza su $b \approx -0{,}754$ è 0,402, più della metà del suo valore. Per una sera di forza 5, mai osservata, il punteggio $a + 5b$ è 0,581 con un’incertezza di 0,826, e la fiducia del 64,1% va intesa come un valore compreso approssimativamente fra il 44% e l’80%. Il 74,0% ottenuto per l’altra via rientra nell’intervallo.

# unita

### La legge che rende vera la media

:::teorema{#gauss-media} Il teorema di Gauss
La densità degli errori $f$ sia positiva, derivabile con continuità e simmetrica. Se per ogni insieme di osservazioni indipendenti il valore più probabile della grandezza è la media aritmetica, allora

$$f(e) = \frac{1}{\sigma \sqrt{2\pi}}\, e^{-e^2/(2\sigma^2)}.$$ {#campana-gauss}
:::

:::dimostrazione
Sia $\psi$ la derivata di $\ln f$. Il valore più probabile $m$ soddisfa $\sum_i \psi(x_i - m) = 0$, e per ipotesi ciò accade ogni volta che $\sum_i (x_i - m) = 0$. Per la simmetria $\psi$ è dispari. Con tre osservazioni di scarti $u$, $v$ e $-(u + v)$ si ha $\psi(u) + \psi(v) = \psi(u + v)$ per ogni $u$ e $v$. Una funzione continua con questa proprietà è proporzionale all’argomento, $\psi(e) = -e/\sigma^2$, dove il segno è negativo perché $f$ abbia integrale finito. Integrando si trova la (@campana-gauss).
:::

L’argomento di Gauss parte da ciò che gli astronomi già facevano e ne ricava l’ipotesi sugli errori che lo giustifica. Il collegamento con i quadrati è immediato.

:::proposizione{#densita-costo-lettura} La densità e il costo di una lettura
Con rumore gaussiano di larghezza $\sigma$ costante

$$-\log_2 f(y ∣ x) = \frac{(y - \hat{y})^2}{2 \sigma^2 \ln 2} + \log_2 (\sigma \sqrt{2\pi}).$$ {#costo-lettura}

I parametri che rendono più probabili le misure sono quelli dei minimi quadrati, e la larghezza più probabile ha per quadrato la media dei quadrati degli scarti.
:::

:::dimostrazione
La (@costo-lettura) è il logaritmo della (@campana-gauss). Sommando sulle misure, il secondo termine non dipende dai parametri della regola. Per la larghezza, se $S$ è la somma dei quadrati, si deriva $S/(2\sigma^2) + n \ln \sigma$ e si trova $\sigma^2 = S/n$.
:::

Un conteggio ammette soltanto numeri interi, e la sua probabilità si ottiene integrando la densità su un intervallo largo $\Delta$. Se $\Delta$ è piccolo rispetto a $\sigma$ il risultato è circa $f \Delta$, e nel costo compare anche $-\log_2 \Delta$. L’aggiunta è la stessa per tutte le regole. Con la larghezza più probabile il costo medio di una sera differisce fra le due rette di $\frac{1}{2} \log_2 (5{,}867/3{,}2) \approx 0{,}437$ bit, e in quattro sere il secondo parametro fa risparmiare 1,749 bit, che difficilmente ripagano la spesa di comunicarlo. Il giudizio coincide con quello della convalida.

La (@costo-lettura) mostra anche che cosa cambi con altre ipotesi. Se gli errori seguono la legge $e^{-|e|/s}/(2s)$, che ha code più ampie, il costo cresce con il valore assoluto, e la stima più probabile è quella che segue la mediana. Scegliere una perdita equivale quindi a dichiarare quale genere di errori ci si aspetta.
