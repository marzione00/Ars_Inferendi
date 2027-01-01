# lettura

### Processi e correlazioni

:::definizione{#def-stazionaria} Serie stazionaria
Una serie $x_t$ di variabili con momento secondo finito si dice stazionaria in senso debole se la media è costante e la covarianza dipende soltanto dalla distanza temporale,

$$\gamma_k = \mathbb{E}\left[(x_t - \mu)(x_{t+k} - \mu)\right].$$ {#autocovarianza}

Se $\gamma_0 > 0$, il rapporto $\rho_k = \gamma_k/\gamma_0$ è la correlazione a distanza $k$. Chiameremo rumore bianco una serie stazionaria a media nulla con $\gamma_k = 0$ per ogni $k \ne 0$.
:::

Con la stazionarietà, tutte le coppie alla stessa distanza hanno la stessa covarianza (@autocovarianza). Per ricavarla dalla media di un solo registro occorre anche che le medie temporali convergano alle corrispondenti medie di popolazione. Si estragga una volta sola un livello casuale e lo si conservi per sempre. La serie è stazionaria, ma per quanto si allunghi il registro vi si leggerà sempre lo stesso livello.

I colpi di Yule sono per ipotesi indipendenti e formano un rumore bianco $e_t$ di varianza $\sigma^2$, e ogni posizione ne raccoglie le conseguenze. Se il sistema risponde in proporzione, la serie è una somma dei colpi passati con pesi che dipendono dal tempo trascorso.

:::teorema{#processo-lineare} Serie generata da scarti indipendenti
Sia $x_t = \sum_{j \ge 0} \psi_j\, e_{t-j}$ con $\sum_j \psi_j^2$ finita. La serie è stazionaria, di media nulla, e

$$\gamma_k = \sigma^2 \sum_{j \ge 0} \psi_j\, \psi_{j+k}.$$ {#covarianze-lineari}
:::

:::dimostrazione
Nel prodotto $x_t\, x_{t+k}$ compaiono termini $\psi_i \psi_j\, e_{t-i}\, e_{t+k-j}$. La loro media è nulla quando gli indici dei due scarti sono diversi, e vale $\sigma^2 \psi_i \psi_j$ quando coincidono, cioè per $j = i + k$. La somma converge perché il valore assoluto di ciascun prodotto non supera la semisomma dei quadrati, e non dipende da $t$.
:::

I pesi $\psi_j$ si chiamano risposta all’impulso, e dicono che cosa rimanga dopo $j$ istanti di un colpo unitario. Per la valvola questi pesi decrescono esponenzialmente, per il ritardo si interrompono, per la memoria lunga diminuiscono come una potenza. Nella cisterna bloccata restano tutti uguali a uno e la somma dei quadrati diverge. Se l’errore di lettura è un rumore bianco indipendente dalla serie, accresce $\gamma_0$ e lascia inalterate le altre covarianze.

# cisterna

### Il modello autoregressivo

:::teorema{#autoregressione-uno} Autoregressione del primo ordine
Sia $x_t = \varphi\, x_{t-1} + e_t$ con $|\varphi| < 1$. L’unica soluzione stazionaria è $x_t = \sum_{j \ge 0} \varphi^j e_{t-j}$, e per essa

$$\gamma_0 = \frac{\sigma^2}{1 - \varphi^2}, \quad \rho_k = \varphi^k.$$ {#ar-uno}
:::

:::dimostrazione
Sostituendo $k$ volte la regola in sé stessa si ha $x_t = \varphi^k x_{t-k} + \sum_{j<k} \varphi^j e_{t-j}$. Se la serie è stazionaria il momento secondo di $x_{t-k}$ è costante, il primo termine tende a zero in media quadratica e resta la serie indicata. I pesi sono $\psi_j = \varphi^j$, e la (@covarianze-lineari) dà $\gamma_k = \sigma^2 \varphi^k \sum_j \varphi^{2j}$, che è la (@ar-uno).
:::

:::esempio{#divisore-1-5625} Da dove viene 1,5625
Per la varianza $v$ basta un argomento più breve. Lo scarto di ieri e quello dovuto ai prelievi di oggi sono indipendenti, e le varianze si sommano. A regime $v$ è costante, dunque $v = 0{,}36\, v + 1$ e $v = 1/0{,}64 = 1{,}5625$.
:::

### Quanto vale il passato

Se gli scarti sono gaussiani, il costo medio di una misura con errore di previsione di varianza $s^2$, scritta con una precisione fissata, è $\frac{1}{2} \log_2 (2\pi e\, s^2)$ più una costante che dipende dalla sola precisione. Le differenze fra due modi di prevedere dipendono perciò soltanto dal rapporto delle varianze.

:::proposizione{#valore-ieri} L’informazione di ieri
Per un’autoregressione gaussiana stazionaria del primo ordine con varianza positiva

$$I(x_t; x_{t-1}) = \frac{1}{2} \log_2 \frac{1}{1 - \varphi^2}, \quad I(x_t; x_{t-2}, x_{t-3}, \ldots ∣ x_{t-1}) = 0.$$ {#risparmio-ieri}
:::

:::dimostrazione
Senza il passato la varianza è $\sigma^2/(1 - \varphi^2)$, con la misura di ieri è $\sigma^2$, e la metà del logaritmo del rapporto è la prima formula. Data $x_{t-1}$, il valore $x_t$ è $\varphi x_{t-1}$ più uno scarto indipendente da tutto ciò che precede, e le misure anteriori non ne modificano la distribuzione.
:::

Per $\varphi = 0{,}6$ il risparmio è $\log_2 1{,}25 \approx 0{,}322$ bit. La seconda delle (@risparmio-ieri) è la proprietà di Markov. La correlazione fra oggi e l’altro ieri è 0,36, e si annulla quando il livello di ieri è fissato. Una correlazione non nulla segnala una dipendenza e non dice attraverso quali passaggi essa si trasmetta.

Per una serie gaussiana stazionaria il risparmio consentito dall’intero passato è $\frac{1}{2} \log_2 (\gamma_0/s^2)$, dove $s^2$ è la varianza minima dell’errore di previsione a un passo. [Polyanskiy e Wu (§ 6.7)]({{fonte:polyanskiyWu}}) mostrano come ricavare questa varianza dalle sole covarianze, con un teorema di Szegő sul determinante delle loro matrici.

# registro

### La media mobile

:::proposizione{#media-mobile} Media mobile del primo ordine
Per $x_t = e_t + \theta\, e_{t-1}$ si ha $\gamma_0 = \sigma^2 (1 + \theta^2)$ e

$$\rho_1 = \frac{\theta}{1 + \theta^2}, \quad \rho_k = 0 \text{ per } k > 1.$$ {#ma-uno}

La correlazione $\rho_1$ non supera 1/2 in valore assoluto, e per $\theta \ne 0$ è la stessa per $\theta$ e per $1/\theta$.
:::

:::dimostrazione
Nella (@covarianze-lineari) i soli pesi non nulli sono $\psi_0 = 1$ e $\psi_1 = \theta$. La disuguaglianza $2|\theta| \le 1 + \theta^2$ equivale a $(1 - |\theta|)^2 \ge 0$. Sostituendo $1/\theta$ e moltiplicando numeratore e denominatore per $\theta^2$ si ritrova la stessa espressione.
:::

La limitazione ha un uso pratico. Una correlazione di 0,6 a un giorno esclude che la serie sia una media mobile del primo ordine, qualunque sia il peso. Il registro dei prelievi, con $\theta = 0{,}5$, ha $\rho_1 = 0{,}4$, e una media mobile con $\theta = 2$ avrebbe lo stesso correlogramma.

:::proposizione{#ritrovare-prelievi} Ritrovare gli scarti
Se $|\theta| < 1$ gli scarti si ricavano dalle misure presenti e passate,

$$e_t = \sum_{j \ge 0} (-\theta)^j\, x_{t-j}.$$ {#inversione}
:::

:::dimostrazione
Dalla definizione $e_t = x_t - \theta e_{t-1}$. Iterando $k$ volte si ottengono i primi $k$ termini della (@inversione) e un resto $(-\theta)^k e_{t-k}$, che tende a zero.
:::

Per il registro i pesi sono 1, $-0{,}5$, 0,25, $-0{,}125$, e un registro cominciato tardi basta. Con $\theta = 2$ sarebbero 1, $-2$, 4, $-8$, e ogni ignoranza iniziale crescerebbe senza limite. Per questa ragione fra le due forme con lo stesso correlogramma si sceglie quella con $|\theta| < 1$, che si dice invertibile. La (@inversione) mostra inoltre che una media mobile invertibile equivale a un’autoregressione con infiniti termini, così come la (@ar-uno) proviene da una media mobile con infiniti termini. Un modello che riunisca le due forme descrive con pochi pesi ciò che l’una o l’altra, da sole, descriverebbero con molti.

# bloccata

### Quando il livello non ritorna

Con $\varphi = 1$ ogni colpo resta per intero. Partendo da zero $x_t = e_1 + \ldots + e_t$, e la varianza è $t\, \sigma^2$. Non esiste un livello intorno al quale la serie oscilli, e la media calcolata su un registro descrive soltanto quel registro.

:::proposizione{#media-passeggiata} La varianza apparente di una passeggiata
Se si calcola la varianza di $n$ valori consecutivi di una passeggiata casuale rispetto alla loro media, il risultato medio è

$$\frac{n^2 - 1}{6 n}\, \sigma^2.$$ {#varianza-finestra}
:::

:::dimostrazione
La varianza di $n$ numeri rispetto alla loro media è $\frac{1}{2 n^2} \sum_{s,t} (x_s - x_t)^2$. Il valore medio di $(x_s - x_t)^2$ è $|s - t|\, \sigma^2$, perché fra i due istanti si sommano altrettanti scarti indipendenti. La somma di $|s - t|$ su tutte le coppie è $n(n^2 - 1)/3$.
:::

La varianza apparente cresce dunque con la durata, e per cento giorni vale 16,665. Da qui nasce il pericolo delle correlazioni fra livelli. Quando si confrontano due passeggiate indipendenti la covarianza campionaria ha media nulla, ma le sue oscillazioni crescono con $n$ come il prodotto dei due scarti tipici. La correlazione può quindi restare lontana da zero anche su un registro molto lungo.

### Il modello integrato

:::definizione{#def-arima} Modello ARIMA
Sia $B$ l’operatore che sostituisce a una misura la precedente, $B x_t = x_{t-1}$. Una serie segue un modello ARIMA di ordini $p$, $d$, $q$ se

$$&(1 - \varphi_1 B - \ldots - \varphi_p B^p)\, (1 - B)^d\, x_t \\ &\quad = (1 + \theta_1 B + \ldots + \theta_q B^q)\, e_t.$$ {#arima}
:::

Il fattore $(1 - B)^d$ applica $d$ volte di seguito l’operazione di differenza. Per ipotesi la serie così ottenuta è stazionaria, e gli altri fattori ne descrivono i legami. La differenza elimina un livello che vaga. Applicata senza necessità, aggiunge un disturbo.

:::teorema{#costa-differenza-troppo} Il prezzo di una differenza
Si preveda un’autoregressione gaussiana stazionaria del primo ordine con $0 \le \varphi < 1$. Ogni previsione usa la varianza effettiva del proprio errore. Chi usa sempre la media spende in più, rispetto a chi conosca il modello, $\frac{1}{2} \log_2 \frac{1}{1 - \varphi^2}$ bit per misura. Chi usa sempre la misura precedente spende

$$\frac{1}{2} \log_2 \frac{2}{1 + \varphi}$$ {#spesa-differenza}

bit in più. La seconda spesa è minore della prima se e soltanto se $\varphi > 1/2$.
:::

:::dimostrazione
Nel primo caso l’errore ha varianza $\gamma_0 = \sigma^2/(1 - \varphi^2)$. Nel secondo l’errore è $x_t - x_{t-1}$, di varianza $2\gamma_0 (1 - \rho_1) = 2\sigma^2/(1 + \varphi)$. La spesa in più è la metà del logaritmo del rapporto con $\sigma^2$. Il confronto fra le due varianze si riduce a $2(1 - \varphi) < 1$.
:::

<div class="sheet"><table><thead><tr><th scope="col">Cisterna</th><th scope="col">Con la media</th><th scope="col">Con la differenza</th></tr></thead><tbody><tr><th scope="row">Pronta, φ = 0,2</th><td>0,029</td><td>0,368</td></tr><tr><th scope="row">Lenta, φ = 0,6</th><td>0,322</td><td>0,161</td></tr><tr><th scope="row">Bloccata, cento giorni</th><td>2,029</td><td>0</td></tr></tbody></table></div>

Per la cisterna bloccata il teorema non si applica. L’ultima riga dà un termine di confronto su cento giorni, sostituendo alla varianza stazionaria la varianza apparente media della (@varianza-finestra). Quando $\varphi$ si avvicina a uno, la prima spesa cresce senza limite, mentre la (@spesa-differenza) non supera mai mezzo bit. Una differenza di troppo si riconosce qui dalla correlazione negativa dei residui a un passo. Per $\varphi = 0$ quella correlazione vale $-1/2$, come nella (@ma-uno) con $\theta = -1$.

# ordine

### Due pesi e un’oscillazione

Un’autoregressione con $p$ termini ha correlazioni che si ricavano dai pesi senza passare per la risposta all’impulso.

:::proposizione{#equazioni-yule} Equazioni di Yule e Walker
Se $x_t = \varphi_1 x_{t-1} + \ldots + \varphi_p x_{t-p} + e_t$ è stazionaria con varianza positiva e $e_t$ è indipendente dalle misure precedenti, per ogni $k \ge 1$

$$\rho_k = \varphi_1 \rho_{k-1} + \ldots + \varphi_p \rho_{k-p}, \quad \rho_{-j} = \rho_j.$$ {#yule-walker}
:::

:::dimostrazione
Si moltiplichi la regola per $x_{t-k}$ e si prenda la media. Lo scarto $e_t$ è indipendente dalle misure precedenti, e il suo contributo è nullo. Dividendo per $\gamma_0$ si ha la (@yule-walker).
:::

Le prime $p$ equazioni permettono il cammino inverso, dalle correlazioni osservate ai pesi, ed è in sostanza la stima compiuta da Yule. Con due termini, $\rho_1 = \varphi_1/(1 - \varphi_2)$ e $\rho_2 = \varphi_1 \rho_1 + \varphi_2$. I pesi 1,336 e $-0{,}650$ danno 0,810 e 0,432.

:::teorema{#pendolo-nascosto-nei} Il pendolo nascosto nei due pesi
Sia $x_t = a\, x_{t-1} + b\, x_{t-2}$ con $b < 0$ e $a^2 < -4b$. Le soluzioni sono $x_t = A\, r^t \cos(\omega t + c)$, con

$$r = \sqrt{-b}, \quad \cos \omega = \frac{a}{2\sqrt{-b}}.$$ {#periodo-smorzamento}
:::

:::dimostrazione
Una soluzione della forma $z^t$ richiede $z^2 = a z + b$. Per l’ipotesi le radici sono complesse coniugate, $r e^{i\omega}$ e $r e^{-i\omega}$. Il loro prodotto è $r^2 = -b$ e la somma $2 r \cos \omega = a$, cioè le (@periodo-smorzamento). Ogni soluzione è combinazione delle due potenze, e quelle reali hanno la forma indicata, con $A$ e $c$ fissati dai due valori iniziali.
:::

Per le macchie solari il fattore è 0,806 e il periodo $2\pi/\omega$ è di 10,57 anni. Lasciato a sé il ciclo si spegnerebbe in pochi periodi, e sono gli scarti nuovi a tenerlo vivo. Con più termini valgono le stesse considerazioni. La serie è stazionaria quando tutte le radici dell’equazione corrispondente hanno modulo minore di uno, e ogni coppia di radici complesse porta un’oscillazione smorzata.

### Quanti pesi scrivere

Aggiungendo un termine l’errore sui dati usati per la stima non può aumentare. Il criterio della descrizione più breve chiede di pagare anche i pesi, e il prezzo si ricava dalla precisione con la quale conviene scriverli ([MacKay, § 28.3]({{fonte:mackay}})).

:::proposizione{#prezzo-peso} Il prezzo di un peso
Vicino al valore migliore la spesa per i dati aumenti di $n h (w - \hat{w})^2/(2 \ln 2)$ bit, dove $n$ è il numero delle misure. Si suppongano $h > 0$ costante e l’errore di arrotondamento uniforme su un intervallo centrato sullo zero. Arrotondando $w$ a passi di ampiezza $\delta$, la spesa complessiva è minima per $\delta = \sqrt{12/(n h)}$, e la parte che cresce con $n$ è $\frac{1}{2} \log_2 n$.
:::

:::dimostrazione
Scrivere un numero compreso in un intervallo fissato con passo $\delta$ costa $-\log_2 \delta$ più una costante. L’errore di arrotondamento è distribuito uniformemente e ha quadrato medio $\delta^2/12$, che fa perdere in media $n h \delta^2/(24 \ln 2)$ bit. Derivando la somma rispetto a $\delta$ si trova $\delta^2 = 12/(n h)$. A quel valore la perdita è una costante e $-\log_2 \delta = \frac{1}{2} \log_2 n$ più una costante.
:::

Per $k$ pesi e un errore di varianza $s_k^2$ la lunghezza da confrontare è dunque

$$\frac{n}{2} \log_2 s_k^2 + \frac{k}{2} \log_2 n,$$ {#lunghezza-ordine}

che a meno di un fattore è il criterio detto BIC ([Murphy I, § 5.2.5.1]({{fonte:murphy1}})). Dei 176 anni del registro di Yule, 171 servono per il confronto, perché i primi cinque forniscono i ritardi. Ogni peso costa quindi ½ log₂ 171 ≈ 3,71 bit. Il secondo termine ripaga ampiamente il proprio prezzo, il terzo no. Il criterio confronta le descrizioni del registro. La prova sugli anni successivi può dare un responso diverso.

:::definizione{#conto-stagioni} Differenza stagionale
Quando il legame più forte è con lo stesso periodo del ciclo precedente, si sottrae la misura distante un ciclo intero, $(1 - B^S)\, x_t = x_t - x_{t-S}$, con $S = 12$ per dati mensili. Il modello ARIMA stagionale moltiplica i fattori ordinari della (@arima) per fattori analoghi nella variabile $B^S$.
:::

Una via alternativa, preferita da [Murphy II (§ 29.12)]({{fonte:murphy2}}), consiste nel supporre che la serie osservata sia la somma di componenti nascoste, un livello che vaga, una pendenza, una stagione, ciascuna con la propria regola. I modelli della famiglia ARIMA si possono riscrivere in questa forma, e la stima delle componenti è il problema dei prossimi due capitoli.

# serbatoio

### La varianza di una somma

Un serbatoio accumula, e la sua capienza dipende dalle somme delle portate. Il teorema che segue stabilisce quanto possano disperdersi le somme di una serie con memoria breve.

:::teorema{#somme-memoria-breve} Somme di una serie con memoria breve
Per una serie stazionaria, se $\sum_k |\gamma_k|$ è finita e $S_n = x_1 + \ldots + x_n$, allora

$$\frac{\Var S_n}{n} \to \gamma_0 + 2 \sum_{k \ge 1} \gamma_k.$$ {#varianza-lunga}
:::

:::dimostrazione
Nella varianza di $S_n$ la covarianza $\gamma_k$ compare per $n - |k|$ coppie ordinate, dunque $\Var S_n / n = \sum_{|k|<n} (1 - |k|/n)\, \gamma_k$. Ogni addendo tende a $\gamma_k$ e in valore assoluto non lo supera. Poiché la somma dei maggioranti è finita, il limite si può eseguire termine a termine.
:::

Se il limite è positivo, lo scarto tipico delle somme cresce quindi come $\sqrt{n}$, la stessa potenza delle misure indipendenti. Se è nullo, la crescita è più lenta. Per l’autoregressione del primo ordine il limite è $\gamma_0 (1 + \varphi)/(1 - \varphi)$. Con $\varphi = 0{,}6$ il fattore è 4, e la media di cento misure ha circa la precisione di quella di venticinque misure indipendenti. Un serbatoio alimentato da una simile serie dovrebbe essere più grande, e l’esponente osservato su periodi lunghi resterebbe 0,5.

Perché lo scarto tipico delle somme cresca a lungo andare con esponente 0,72, le covarianze non possono avere somma assoluta finita, per la (@varianza-lunga). L’esponente misurato da Hurst su registri finiti non basta da solo a stabilirlo. Se $\gamma_k$ è proporzionale a $k^{-\beta}$ con $0 < \beta < 1$, la somma dei primi $n$ termini cresce come $n^{1 - \beta}$ e la varianza di $S_n$ come $n^{2 - \beta}$. Lo scarto tipico della somma cresce allora come $n^{H}$ con $H = 1 - \beta/2$, che è maggiore di un mezzo. È questo il significato preciso della memoria lunga.

# frazione

### La potenza di una differenza

:::proposizione{#pesi-differenza-frazionaria} I pesi della differenza frazionaria
Lo sviluppo $(1 - B)^d = \sum_{k \ge 0} w_k B^k$ ha i coefficienti

$$w_0 = 1, \quad w_k = w_{k-1}\, \frac{k - 1 - d}{k}.$$ {#pesi-frazionari}

La serie $x_t = (1 - B)^{-d} e_t$ ha risposta all’impulso $\psi_0 = 1$, $\psi_k = \psi_{k-1}\, (k - 1 + d)/k$.
:::

:::dimostrazione
Il coefficiente del binomio è $w_k = (-1)^k \binom{d}{k}$, e il rapporto fra due coefficienti successivi è $-(d - k + 1)/k$. La seconda formula si ottiene cambiando segno a $d$.
:::

Con $d = 1$ il peso $w_1$ è $-1$ e tutti i seguenti sono nulli. Con $d = 0{,}4$ i pesi sono 1, $-0{,}4$, $-0{,}12$, $-0{,}064$, e non finiscono mai.

:::teorema{#memoria-lunga} Memoria lunga
Per $0 < d < 1/2$ la serie $x_t = (1 - B)^{-d} e_t$ è stazionaria, i pesi $\psi_k$ decrescono come $k^{d-1}$ e le correlazioni come $k^{2d-1}$. Per $d \ge 1/2$ la somma dei quadrati dei pesi diverge e questa costruzione non dà una serie stazionaria di varianza finita.
:::

:::dimostrazione
Dalla (@pesi-frazionari), con $-d$ in luogo di $d$, $\ln \psi_k = \sum_{j \le k} \ln(1 - (1 - d)/j)$, che differisce da $-(1 - d) \ln k$ per una quantità convergente. Dunque $\psi_k$ è asintoticamente proporzionale a $k^{d-1}$, e $\sum \psi_k^2$ è finita se e soltanto se $2(1 - d) > 1$. Per $k$ grande la (@covarianze-lineari) è una somma di termini proporzionali a $j^{d-1} (j + k)^{d-1}$. Ponendo $j = k u$ essa diventa $k^{2d-1}$ moltiplicato per l’integrale di $u^{d-1}(1 + u)^{d-1}$ fra zero e infinito, che converge vicino a zero perché $d > 0$ e all’infinito perché $d < 1/2$.
:::

L’esponente $\beta$ della sezione precedente è $1 - 2d$, e la regola di Hurst vale con $H = d + 1/2$. Per i valori esatti Hosking trovò una formula altrettanto semplice, $\rho_k = \rho_{k-1}\, (k - 1 + d)/(k - d)$ ([Hosking, 1981]({{fonte:hosking1981}})). Con $d = 0{,}4$ la correlazione è 0,667 dopo un passo e 0,267 dopo cento.

:::proposizione{#misure-equivalenti} Quante misure indipendenti
Per una serie stazionaria con varianza positiva, se la media di $n$ misure ha varianza non nulla, questa è uguale alla varianza della media di

$$n^{*} = \frac{n}{1 + 2 \sum_{k=1}^{n-1} (1 - k/n)\, \rho_k}$$ {#numero-efficace}

misure indipendenti con la stessa varianza.
:::

:::dimostrazione
La varianza della media è $\Var S_n/n^2$, e per misure indipendenti sarebbe $\gamma_0/n^{*}$. Si usa l’espressione di $\Var S_n$ trovata nella dimostrazione della (@varianza-lunga).
:::

Con $d = 0{,}4$ e $n = 100$ la (@numero-efficace) dà 2,7. Per $n$ grande $n^{*}$ cresce come $n^{1-2d}$, cioè come la radice quinta di $n$. Per raddoppiare la precisione della media, che richiede di quadruplicare $n^{*}$, occorrono 1.024 volte più misure.

# orizzonte

### La previsione a più passi

:::teorema{#previsione-passi} Previsione di un processo lineare
Sia $x_t = \sum_{j \ge 0} \psi_j e_{t-j}$ con scarti indipendenti di media nulla e varianza $\sigma^2$, ricavabili dalle misure fino all’istante in cui intervengono, e con $\sum_j \psi_j^2$ finita. La previsione di $x_{t+h}$ con il minimo errore quadratico medio è $\sum_{j \ge h} \psi_j e_{t+h-j}$, e la varianza del suo errore è

$$s_h^2 = \sigma^2 \sum_{j=0}^{h-1} \psi_j^2.$$ {#errore-passi}
:::

:::dimostrazione
La previsione migliore è la media di $x_{t+h}$ condizionata al passato. Gli scarti fino a $t$ sono noti, quelli da $t + 1$ a $t + h$ sono indipendenti dal passato e hanno media nulla. Rimangono nella previsione i termini con $j \ge h$, nell’errore gli altri, le cui varianze si sommano.
:::

L’errore cresce con l’orizzonte e tende alla varianza della serie, quando questa è finita. Per la valvola $\psi_j = \varphi^j$, la previsione è $\varphi^h x_t$ e $s_h^2 = \gamma_0 (1 - \varphi^{2h})$. L’informazione della lettura di oggi sul giorno $h$ è

$$I(x_t; x_{t+h}) = \frac{1}{2} \log_2 \frac{1}{1 - \varphi^{2h}},$$ {#informazione-orizzonte}

cioè 0,322, 0,100 e 0,034 bit per i primi tre giorni. Per grandi distanze si riduce ogni volta del fattore $\varphi^2$. Per la cisterna bloccata tutti i $\psi_j$ valgono uno, la previsione resta ferma sull’ultimo valore e $s_h^2 = h\, \sigma^2$.

### Prevedere e completare

:::proposizione{#giorno-due-giorni} Il giorno fra due giorni
In un’autoregressione gaussiana del primo ordine il valore di oggi, noti ieri e domani, ha media e varianza

$$\frac{\varphi\, (x_{t-1} + x_{t+1})}{1 + \varphi^2}, \quad \frac{\sigma^2}{1 + \varphi^2}.$$ {#completamento}
:::

:::dimostrazione
Per la proprietà di Markov la densità di $x_t$ è proporzionale a $\exp(-Q/(2\sigma^2))$, con $Q = (x_t - \varphi x_{t-1})^2 + (x_{t+1} - \varphi x_t)^2$. Raccogliendo i termini in $x_t$ si ha $Q = (1 + \varphi^2)\, x_t^2 - 2\varphi\, x_t (x_{t-1} + x_{t+1})$ più termini che non lo contengono. È il quadrato di una differenza dalla media indicata, moltiplicato per $1 + \varphi^2$.
:::

Con $\varphi = 0{,}6$ la varianza è $1/1{,}36 \approx 0{,}735$, l’errore tipico 0,857, e il vantaggio illusorio $\frac{1}{2} \log_2 1{,}36 \approx 0{,}222$ bit per ogni giorno coperto. La (@completamento) usa il giorno seguente, che chi prevede non possiede. La verifica di un modello di previsione deve perciò rispettare l’ordine del tempo. Coprire giorni a caso misura la capacità di completare, che è un altro compito.

# salto

### Un gradino che imita una memoria

:::teorema{#gradino-correlazioni} Correlazioni prodotte da un cambiamento di livello
A una serie stazionaria di media nulla e covarianze $\gamma_k$ si aggiunga un livello $\mu_1$ per una frazione $p$ del registro e $\mu_2$ per il resto. Si supponga che nei due tratti le medie temporali degli scarti e dei loro prodotti a distanza $k$ convergano alle rispettive medie di popolazione. Ignorando il cambiamento, per $k$ fissato e durata crescente la covarianza campionaria tende a

$$\gamma_k + p\,(1 - p)\,(\mu_1 - \mu_2)^2.$$ {#covarianza-gradino}
:::

:::dimostrazione
La media complessiva è $p \mu_1 + (1 - p)\mu_2$. Lo scarto del primo livello da essa è $(1 - p)(\mu_1 - \mu_2)$, quello del secondo $-p(\mu_1 - \mu_2)$. Tranne le $k$ coppie a cavallo del salto, una parte trascurabile, i due valori appartengono allo stesso periodo, e alla covarianza si aggiunge il quadrato dello scarto. La media dei due quadrati è $p(1 - p)^2 + (1 - p)p^2 = p(1 - p)$ volte $(\mu_1 - \mu_2)^2$.
:::

Se $\gamma_k$ tende a zero al crescere di $k$, nella (@covarianza-gradino) resta il contributo del salto. Un solo cambiamento produce correlazioni che sembrano non finire mai, e un modello con memoria lunga le interpreta come tali. Per il Nilo $p = 0{,}28$, le medie sono 1.098 e 850, e il gradino spiega il 44% della varianza. Dalle correlazioni dei due periodi separati, 0,16, $-0{,}01$ e $-0{,}07$, si ricavano per la serie intera 0,53, 0,43 e 0,40. Quelle osservate sono 0,50, 0,38 e 0,33, e la differenza si deve alla brevità del registro.

:::esempio{#gradino-bit} Il gradino in bit
Le cento portate costano 918,9 bit al modello FARIMA e 902,9 a chi conosca il gradino. L’uno e l’altro hanno tre numeri, che per la (@lunghezza-ordine) costano insieme circa 10 bit, e il gradino richiede in più la data, $\log_2 99 \approx 6{,}6$. I totali sono 928,9 e 919,5. Il gradino resta la spiegazione più breve, purché lo si sia visto.
:::

### Un livello nascosto

Fra il livello che non cambia e quello che cambia una volta sola vi è il caso di un livello che si sposta un poco a ogni istante e viene letto con errore. È il modello del livello locale ([Murphy II, § 29.12.2.1]({{fonte:murphy2}})),

$$y_t = \mu_t + r_t, \quad \mu_t = \mu_{t-1} + u_t,$$ {#livello-locale}

con $r_t$ e $u_t$ rumori bianchi indipendenti di varianze $\sigma_r^2$ e $\sigma_u^2$.

:::proposizione{#livello-arima} Le covarianze delle differenze nel modello del livello locale
Le variazioni $y_t - y_{t-1}$ hanno correlazione a un passo $-\sigma_r^2/(\sigma_u^2 + 2\sigma_r^2)$ e nulla a distanze maggiori, come una media mobile del primo ordine. Si suppone che almeno una delle due varianze sia positiva.
:::

:::dimostrazione
Dalle (@livello-locale) si ha $y_t - y_{t-1} = u_t + r_t - r_{t-1}$, di varianza $\sigma_u^2 + 2\sigma_r^2$. Due variazioni consecutive hanno in comune il solo $r_t$, con segni opposti, e la covarianza è $-\sigma_r^2$. A distanza maggiore non hanno nulla in comune.
:::

Al livello delle covarianze la stessa serie si può dunque descrivere con la (@arima) di ordini 0, 1, 1, che parla soltanto di misure, oppure con uno stato che nessuno osserva. La seconda descrizione dice che cosa si vorrebbe conoscere, il livello, e chiede come stimarlo. Il [prossimo capitolo](../catena/#lettura) affronta il problema quando lo stato assume pochi valori, [quello seguente](../rotta/#lettura) quando è un numero qualunque.

Dalle covarianze abbiamo riconosciuto la forma della media mobile. Per trovarne il coefficiente seguiremo, sulla [rotta della navetta](../rotta/#muth), le correzioni che il filtro apporta a ogni nuova lettura.
