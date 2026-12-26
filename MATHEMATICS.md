# Convenzioni matematiche

## Dalla popolazione al singolo esito

Si dichiara prima che cosa si osserva e come si ripete la prova. $X$ indica una variabile casuale, $x$ un suo valore, $P$ la legge di riferimento e $Q$ il modello. Quando la legge è ignota si indica con $\widehat P_n$ la distribuzione empirica di $n$ osservazioni. Nel libro le misure di informazione sono in bit salvo indicazione esplicita. Per ottenere bit dai nat si divide per $\ln 2$. Nei testi e nei laboratori si scrive I(X; Y) per l’informazione mutua, KL(P ∥ Q) per la divergenza, P(x ∣ y) per una probabilità condizionata e H₂(p) per l’entropia di un esito binario.

| Quantità discreta | Espressione | Lettura |
| --- | --- | --- |
| Sorpresa | $-\log_2 P(x)$ | Costo ideale di quell’esito |
| Entropia | $H(P)=-\sum_x P(x)\log_2 P(x)$ | Media del costo sotto la legge di riferimento |
| Entropia incrociata | $H(P,Q)=-\sum_x P(x)\log_2 Q(x)$ | Costo medio usando il modello |
| Divergenza | $\mathrm{KL}(P\parallel Q)=H(P,Q)-H(P)$ | Eccesso di costo, con $P$ come legge della media |
| Informazione mutua | $I(X;Y)=H(X)-H(X\mid Y)$ | Riduzione media d’incertezza dopo avere osservato $Y$ |

Per gli eventi di massa nulla si usa $0\log 0=0$ nella somma. Se $P(x)>0$ e $Q(x)=0$, la perdita logaritmica attesa è infinita. Qualunque regolarizzazione modifica il modello e va dichiarata. La capacità di un canale discreto senza memoria si ottiene massimizzando l’informazione mutua sulle distribuzioni d’ingresso ammissibili. Un esperimento con una distribuzione fissata fornisce il valore relativo a quella scelta.

## Un conto di riferimento

Poniamo $P(\text{pioggia})=0{,}01$. La sorpresa della pioggia è $\log_2 100 \simeq 6{,}644$ bit. Per il sole si ottengono circa $0{,}0145$ bit. Su cento osservazioni con un giorno di pioggia la somma è circa $8{,}079$ bit. Il costo medio è $0{,}08079$ bit per giorno. Il modello uniforme richiede un bit per giorno e il suo eccesso medio vale circa $0{,}91921$. Queste lunghezze ideali sono reali. Un codice binario a prefisso per singoli esiti richiede lunghezze intere. La discussione dei blocchi deve precisare le ipotesi sulla dipendenza tra giorni.

## Dove interviene la fisica

Per una distribuzione discreta sui microstati, l’entropia di Gibbs è $S=-k_{\mathrm B}\sum_i p_i\ln p_i$. Se si usa proprio quella distribuzione per calcolare l’entropia in bit, allora $S=k_{\mathrm B}\ln(2)\,H(p)$. Con $\Omega$ stati equiprobabili si ritrova $S=k_{\mathrm B}\ln\Omega$. Per attribuire un significato termodinamico occorre specificare sistema, stati accessibili e vincoli. Indicare le unità fisiche di $S$ e la base del logaritmo impiegata.

Nel caso canonico discreto, con energia media fissata, $p_i=e^{-\beta E_i}/Z$ e $Z=\sum_j e^{-\beta E_j}$. Il prodotto $\beta E_i$ è adimensionale. Nel confronto con softmax si precisa quali numeri svolgano il ruolo di $-\beta E_i$ e che cosa venga normalizzato. Il parametro di campionamento di un decoder agisce sui logit. Per interpretarlo come temperatura fisica servirebbe un modello fisico ulteriore.

## Verifiche nei laboratori

- Per la sorpresa di un token si specificano il prefisso e il vocabolario. La somma dei costi condizionati riguarda la sequenza, la media riguarda i token valutati. Con media $b$ in bit la perplessità vale $2^b$. Per confrontare lessici diversi va scelta una base di confronto comune.
- Per CNN e Transformer si nominano le due variabili delle quali si misura la dipendenza. L’entropia di una riga di attenzione riguarda il peso assegnato alle posizioni. Il costo della parola successiva si calcola sulla distribuzione in uscita.
- Per un VAE si separano ricostruzione e divergenza dal prior, precisando se si mostra un limite inferiore alla log-verosimiglianza o il suo opposto. Per la diffusione si distingue una catena di inversioni binarie da un processo gaussiano. In entrambi i casi si dichiara il verso del condizionamento.
- Nei conti di memoria si indicano numero di pesi, bit per valore, metadati inclusi e lunghezza del testo. Le proiezioni oltre il campione vanno riconosciute come stime.
- Le funzioni pure in `assets/common/informazione.js` ricevono distribuzioni normalizzate su supporti allineati. I test coprono gli estremi. I valori passano alla vista a piena precisione, con arrotondamento soltanto in presentazione. Un gradiente espresso in bit richiede il fattore $1/\ln 2$ rispetto alla perdita in nat.

Per le letture di riferimento si veda [HISTORY.md](HISTORY.md).
