// Le pagine seguono la stessa sequenza: intuizione, prova, modello, verifica.
import {chapters} from './indice.js';
import {lessons as advanced} from './percorso/indice.js';
export const units = [
 ['Fondamenti','Informazione e probabilità','Quante domande servono per trovare una chiave?', 'Conta le scelte, poi prova una moneta sbilanciata. Scoprirai che cosa misura un bit.', ['bit','entropia']],
 ['Inferenza','Inferenza e compressione','Quanto puoi imparare da un indizio?', 'Aggiorna una previsione con Bayes. Usa ciò che hai imparato per inviare un messaggio più corto.', ['bayes','compressione']],
 ['Canali','Comunicazione e rumore','Puoi fidarti di un messaggio disturbato?', 'Altera i bit durante il viaggio. Misura quanto il segnale ricevuto rivela di quello originale.', ['canale','mutua']],
 ['Modelli','Modelli e previsioni','Come impara una macchina dai suoi errori?', 'Muovi una retta, confronta due previsioni e scegli come dividere i dati in un albero.', ['regressione','classificazione','alberi']],
 ['Strutture','Gruppi, grafi e complessità','Quale struttura si nasconde nei dati?', 'Forma gruppi, combina indizi lungo un grafo e scopri quando un modello impara a memoria.', ['gruppi','grafi','complessita']],
 ['Reti','Reti neurali e generazione','Come nasce la previsione successiva?', 'Segui il segnale e il gradiente in una rete. Genera una sequenza a partire dalle probabilità apprese.', ['rete','generazione']]
];

export const lessons = {
bit: {
 name:'Il primo bit', question:'Quale cassetto contiene la chiave?',
 intro:'Hai otto cassetti identici e una sola chiave. Una persona sa dov’è e può rispondere solo sì o no. Chiedi se la chiave è in un cassetto con numero maggiore di quattro. Dopo la risposta restano quattro possibilità.',
 try:'Scegli un cassetto e premi Passo. Prima di ogni risposta prova a dire quanti cassetti resteranno. Poi cambia nascondiglio.',
 formula:'Sorpresa = −log₂ p',
 math:'La lettera p indica la probabilità assegnata all’esito prima di osservarlo. Il logaritmo in base due conta quanti dimezzamenti servono per passare da 1 a p. Un esito con probabilità 1/8 vale 3 bit. Ogni risposta qui vale un bit perché elimina esattamente metà delle alternative equiprobabili.',
 bridge:'Un albero di decisione fa qualcosa di simile. Cerca una domanda che riduca molto l’incertezza sulle risposte.',
 quiz:['Se i cassetti equiprobabili fossero 16, quante domande bilanciate basterebbero?', ['3','4','8'],1,'Con quattro dimezzamenti si passa da 16 a 8, poi a 4, a 2 e infine a 1.'],
 refs:'MacKay § 2.4 · Murphy I § 6.1.1'
},
entropia: {
 name:'Sorpresa ed entropia',question:'Quale moneta è più difficile da prevedere?',
 intro:'Una moneta dà quasi sempre testa. La croce ti sorprende molto, ma la vedi raramente. Per misurare l’incertezza prima del lancio bisogna tenere conto di entrambi gli esiti e di quanto spesso si presentano.',
 try:'Sposta la probabilità di testa al 50%, poi al 95%. Confronta la sorpresa della singola croce con la media su molti lanci.',
 formula:'H = −p log₂ p − (1−p) log₂(1−p)',
 math:'H è l’entropia. Moltiplica la sorpresa di ciascun esito per la sua probabilità e somma. Un esito impossibile contribuisce zero alla media. La curva raggiunge 1 bit quando testa e croce sono equiprobabili.',
 bridge:'La probabilità descrive ciò che potrebbe accadere. L’entropia riassume quanto resta da indovinare. In un classificatore con due classi vale lo stesso ragionamento.',
 quiz:['Una moneta mostra sempre testa. Qual è la sua entropia?', ['0 bit','1 bit','Infinita'],0,'Conosci già il prossimo esito. Nessuna domanda è necessaria.'],
 refs:'MacKay § 2.4 · Murphy I § 6.1 · Murphy II § 5.2'
},
bayes: {
 name:'La regola di Bayes',question:'Da quale forno viene il biscotto rotto?',
 intro:'Due forni producono insieme 100 biscotti. A ne prepara 80 e ne rompe uno su dieci. B ne prepara 20 e ne rompe tre su dieci. Hai pescato a caso un biscotto rotto. Il forno più maldestro è anche il colpevole più probabile?',
 try:'Segui i due rami. Conta i biscotti rotti prima di guardare le percentuali finali. Poi distribuisci la produzione in parti uguali.',
 formula:'P(A | rotto) = P(rotto | A) P(A) / P(rotto)',
 math:'La barra si legge “sapendo che”. Prima dell’indizio, la probabilità di A coincide con la sua quota di produzione. La verosimiglianza è la probabilità del danno se conosci il forno. Dopo l’indizio confronti soltanto i biscotti rotti. Il risultato è la probabilità a posteriori.',
 bridge:'Un classificatore probabilistico usa gli indizi osservati per aggiornare il peso delle possibili classi.',
 quiz:['Con la produzione iniziale 80/20, quanti biscotti rotti provengono da A sul totale dei rotti?', ['8 su 80','8 su 14','6 su 14'],1,'A produce 8 rotti e B ne produce 6. Sapendo che il biscotto è rotto, restano 14 candidati.'],
 refs:'MacKay capp. 2–3 · Murphy I cap. 2 · Murphy II cap. 2'
},
compressione: {
 name:'Prevedere per comprimere',question:'Dodici simboli richiedono sempre dodici bit?',
 intro:'Una lampada si accende e si spegne. Scrivi 1 quando è accesa e 0 quando è spenta. Se l’alternanza è regolare puoi prevedere il prossimo segnale osservando l’ultimo. Anche un ricevitore lontano può imparare la stessa regola.',
 try:'Confronta Alternata e Mescolata alla fine della sequenza. Entrambe contengono sei zeri e sei uni. Premi Decodifica per controllare che ogni simbolo sia tornato al suo posto.',
 formula:'Costo ideale = somma di −log₂ q(simbolo | passato)',
 math:'q è la previsione fatta prima di leggere il simbolo. Dopo ciascun 0 o 1 contiamo separatamente gli esiti successivi. Partiamo con un conteggio virtuale per esito, la regola di Laplace. La codifica aritmetica restringe un intervallo in proporzione alla probabilità osservata. Un codice binario individua un intervallo ancora più piccolo al suo interno.',
 bridge:'Il destinatario conosce la lunghezza e la regola. Per ogni prefisso mostriamo il codice che lo chiude in quel momento. Il numero intero di bit può superare il costo ideale, e una previsione inadatta può allungare il messaggio.',
 quiz:['Perché l’ordine conta, anche con lo stesso numero di zeri e di uni?', ['Cambia il numero di simboli','Lo zero pesa meno','Il modello usa il simbolo precedente'],2,'L’entropia delle frequenze singole è uguale. Cambiano le transizioni, quindi le previsioni del modello con memoria.'],
 refs:'MacKay §§ 3.2 e 6.2 · Murphy I § 6.1.4 · Murphy II § 5.2.4'
},
canale: {
 name:'Il canale rumoroso',question:'Come recuperi un segnale che si è capovolto?',
 intro:'Un sensore invia 1 per dire che una porta è aperta. Un disturbo può trasformarlo in 0. Se lo stesso segnale viaggia tre volte, il destinatario può scegliere la risposta più frequente.',
 try:'Cambia le copie disturbate. Segui prima un errore, poi due. Cerca il punto in cui la maggioranza diventa ingannevole.',
 formula:'P(errore finale) = 3p²(1−p) + p³',
 math:'Se le tre inversioni sono indipendenti e ciascuna ha probabilità p, gli errori decisivi sono due oppure tre. Due inversioni possono colpire tre coppie diverse. Tutte e tre insieme hanno probabilità p³.',
 bridge:'Per proteggere un bit hai inviato tre bit. La compressione elimina ridondanza prevedibile, la protezione del canale ne introduce di controllata.',
 quiz:['Con tre copie, quante inversioni puoi sempre correggere a maggioranza?', ['Una','Due','Tre'],0,'Due copie corrette su tre bastano. Se due sono invertite, il voto è sbagliato.'],
 refs:'MacKay capp. 1, 9 e 11 · Murphy II § 5.3'
},
mutua: {
 name:'Informazione mutua',question:'Quanto rivela la spia di un macchinario?',
 intro:'Un motore è acceso per metà del tempo. Una spia segnala il suo stato, ma a volte lo inverte. Se la spia sbaglia sempre, puoi comunque usarla. Basta leggere il significato opposto.',
 try:'Prova il 10%, il 50% e il 100% di inversioni. Confronta quanto sai prima e dopo aver guardato la spia.',
 formula:'I(X; Y) = H(X) − H(X | Y)',
 math:'X è il motore e Y la spia. H(X | Y) è l’incertezza che rimane in media quando conosci Y. La differenza è l’informazione mutua. Qui i due stati sono equiprobabili e le inversioni sono simmetriche, quindi I = 1 − H₂(p).',
 bridge:'Una variabile può essere utile anche se indica una relazione inversa. In un albero possiamo misurare in bit quanto ci aiuta una domanda.',
 quiz:['Quando la spia non dà alcuna informazione?', ['Quando inverte sempre','Quando inverte una volta su due a caso','Quando funziona sempre'],1,'Con inversioni casuali al 50% entrambe le letture sono ugualmente probabili per ciascuno stato del motore.'],
 refs:'MacKay capp. 8–9 · Murphy I § 6.3 · Murphy II § 5.3'
},
regressione: {
 name:'La retta che impara',question:'Come si corregge una previsione numerica?',
 intro:'Un laboratorio stima i minuti necessari per confezionare x pacchi. Assume che ogni pacco richieda w minuti e che a zero pacchi corrisponda zero tempo. Per due pacchi osserva un tempo di sei minuti. Con w uguale a uno ne aveva previsti due.',
 try:'Segui il primo esempio fino alla correzione del peso. Poi confronta due velocità di apprendimento sullo stesso esempio.',
 formula:'ŷ = wx     L = (ŷ − y)² / 2     w nuovo = w − η(ŷ − y)x',
 math:'ŷ è la stima e y la misura. Il quadrato rende costosi gli scarti grandi. Il gradiente è la pendenza della perdita rispetto al peso. η, il tasso di apprendimento, decide la lunghezza del passo. Qui usiamo un esempio alla volta.',
 bridge:'Questa perdita è in minuti quadrati. Per interpretarla come costo informativo dovremmo scegliere un modello del rumore e una precisione di misura. La prossima lezione parte direttamente dalle probabilità.',
 quiz:['La stima è troppo bassa e x è positivo. Con un piccolo passo come cambia w?', ['Diminuisce','Resta identico','Aumenta'],2,'Lo scarto è negativo, quindi il gradiente è negativo. Sottraendolo aumenti il peso.'],
 refs:'MacKay cap. 44 · Murphy I §§ 8.4 e 11.2 · Murphy II § 15.2'
},
classificazione: {
 name:'Imparare in bit',question:'Due previsioni giuste valgono lo stesso?',
 intro:'In una scatola, otto biglie su dieci sono blu. Un modello sceglie sempre il blu, ma deve anche dichiarare quanto ne è convinto. Il 60% e il 99% danno la stessa scelta. Quando esce una biglia gialla, la seconda previsione costa molto di più.',
 try:'Cambia la fiducia iniziale e avvia l’apprendimento. Guarda quale parte del costo rimane anche se il modello trova la probabilità giusta.',
 formula:'H(P,Q) = H(P) + Dₖₗ(P ‖ Q)',
 math:'P è la distribuzione della scatola, nota in questo esempio. Q è quella proposta dal modello. La cross-entropy è la sorpresa media calcolata con Q sugli esiti di P. La divergenza KL misura l’eccesso rispetto all’entropia di P. Con logaritmi in base due si misura in bit.',
 bridge:'Il modello impara un solo parametro z. La sigmoide 1/(1+exp(−z)) lo trasforma in probabilità q. Il gradiente della perdita in bit è (q−p)/ln 2. Su dati reali, P di solito è ignota e stimiamo la perdita su nuovi esempi.',
 quiz:['Quale probabilità minimizza il costo medio della scatola?', ['50%','80%','99%'],1,'Con q = p la divergenza KL è zero. Rimane l’incertezza della prossima estrazione.'],
 refs:'MacKay §§ 2.6 e 41.1 · Murphy I §§ 6.1–6.2 e 10.2 · Murphy II §§ 5.1–5.2'
},
alberi: {
 name:'L’albero di decisione',question:'Quale domanda separa meglio i frutti?',
 intro:'Devi riconoscere mele e pere da una fotografia. Puoi misurare soltanto la lunghezza in centimetri. Una domanda divide in due il cesto. Nei nuovi gruppi è più facile indovinare il frutto?',
 try:'Sposta la soglia e confronta le due parti. Il cerchio rappresenta una mela e il triangolo una pera. Guarda il guadagno prima di scegliere.',
 formula:'Guadagno = H(prima) − media pesata delle entropie dopo',
 math:'Per ogni gruppo calcola l’entropia delle proporzioni di mele e pere. Poi pesa ciascuna entropia con la frazione di frutti che finisce in quel gruppo. Il guadagno è l’informazione mutua empirica fra risposta alla domanda e tipo di frutto.',
 bridge:'Un albero può ripetere la ricerca su ciascun ramo. Le soglie scelte sui dati di addestramento vanno poi verificate su frutti nuovi.',
 quiz:['Quale gruppo ha entropia zero rispetto al tipo di frutto?', ['Quattro mele','Due mele e due pere','Una mela e tre pere'],0,'Se il gruppo contiene solo mele, il tipo è già noto.'],
 refs:'MacKay cap. 8 · Murphy I §§ 6.3 e 18.1'
},
gruppi: {
 name:'K-means e gruppi nascosti',question:'Dove metteresti due punti di ritiro?',
 intro:'Sei case sono allineate lungo un viale. Ogni famiglia sceglie il ritiro più vicino. I due gestori si spostano alla posizione media delle case servite. Le assegnazioni possono cambiare dopo ogni spostamento.',
 try:'Scegli due posizioni iniziali. Con Passo alterna assegnazione e spostamento. Controlla se una casa cambia gruppo.',
 formula:'Costo = somma delle distanze al quadrato dal centro assegnato',
 math:'Il centro che minimizza la somma dei quadrati è la media. K-means alterna la scelta del centro più vicino e il ricalcolo delle medie. Il costo non aumenta, ma punti iniziali diversi possono portare a soluzioni diverse.',
 bridge:'L’appartenenza a un gruppo è nascosta. In una miscela probabilistica, una casa vicina al confine può avere una probabilità per ciascun gruppo. Qui la scelta è netta.',
 quiz:['Quale posizione minimizza la somma delle distanze al quadrato da 2, 4 e 9?', ['4','5','9'],1,'La media è (2 + 4 + 9) / 3 = 5. Con distanze assolute, invece, sceglieresti la mediana.'],
 refs:'MacKay capp. 20 e 22 · Murphy I cap. 21 · Murphy II cap. 28'
},
grafi: {
 name:'Messaggi su un grafo',question:'Cosa sai del tempo se vedi un ombrello?',
 intro:'In una città piove tre giorni su dieci. Quando piove, otto passanti su dieci portano l’ombrello. Con il sole lo porta uno su dieci. Una telecamera prova a rilevare l’ombrello, con qualche errore.',
 try:'Segui il segnale dalla telecamera fino alla pioggia. Prova a rendere la telecamera inaffidabile e osserva quanto cambia la conclusione.',
 formula:'P(segnale | pioggia) = somma su o di P(segnale | o) P(o | pioggia)',
 math:'La lettera o indica i due casi, ombrello presente o assente. Moltiplica le probabilità lungo ogni percorso e somma i percorsi compatibili. Infine applica Bayes con i pesi iniziali di pioggia e sole.',
 bridge:'La freccia del modello va dalla pioggia al segnale. Per inferire la causa, il messaggio viaggia nella direzione opposta. Su catene e alberi il metodo somma-prodotto permette di calcolare probabilità esatte.',
 quiz:['Se la telecamera risponde a caso, quanto vale la probabilità di pioggia dopo il segnale?', ['50%','80%','30%'],2,'Il segnale è indipendente dal tempo. Rimane il 30% di partenza.'],
 refs:'MacKay capp. 16 e 26 · Murphy II §§ 9.2–9.3'
},
complessita: {
 name:'Imparare o ricordare?',question:'Vale la pena memorizzare ogni eccezione?',
 intro:'Due dispositivi descrivono una striscia di dodici lampadine. Il primo prevede sempre acceso. Il secondo può salvare l’intera striscia in memoria. Sul primo esempio la memoria è perfetta. Quanto costa inviare anche le istruzioni?',
 try:'Cambia il numero di luci spente. Confronta la regola e la memoria sul primo blocco e su quello di prova, con le eccezioni spostate.',
 formula:'Descrizione totale = bit del modello + bit del messaggio dato il modello',
 math:'Usiamo un codice didattico preciso. Un bit identifica il metodo. La memoria aggiunge i dodici stati. La regola elenca le posizioni spente con quattro bit per posizione e termina con 0000. La lunghezza del blocco è nota a entrambi. Altri codici darebbero costi differenti.',
 bridge:'La descrizione a due parti è un esempio di MDL. Per giudicare le previsioni future misuriamo separatamente gli errori su dati nuovi. Nel confronto bayesiano si pesa la verosimiglianza su tutti i parametri usando la distribuzione iniziale.',
 quiz:['Se c’è una sola eccezione, quanti bit usa la regola compreso il terminatore?', ['5','9','13'],1,'Un bit di scelta, quattro bit per la posizione e quattro per chiudere la lista.'],
 refs:'MacKay cap. 28 · Murphy I capp. 1 e 4 · Murphy II cap. 3'
},
rete: {
 name:'Dentro una rete neurale',question:'Come arriva un errore al primo neurone?',
 intro:'Una fotocellula invia l’intensità della luce. La rete deve stimare la probabilità che sia giorno. Un neurone nascosto sintetizza il segnale, un secondo neurone produce la probabilità. Per questo esempio sappiamo che è giorno.',
 try:'Segui i valori da sinistra a destra, poi osserva le derivate che tornano verso i pesi. Cambia l’intensità e ripeti.',
 formula:'h = σ(wx)     q = σ(vh)     L = −log₂ q',
 math:'La sigmoide σ trasforma un numero in un valore fra zero e uno. h è l’attivazione interna. Il segnale di errore in uscita vale (q−1)/ln 2. Per il primo peso va moltiplicato per v, per la derivata h(1−h) e per x. È la regola della catena.',
 bridge:'La propagazione all’indietro calcola le derivate. L’ottimizzatore le usa per aggiornare i pesi. Qui facciamo un solo passo su un esempio positivo e ricalcoliamo la sorpresa.',
 quiz:['Con luce x = 0 e senza termini costanti, come cambia il primo peso w?', ['Non cambia','Raddoppia','Diventa zero'],0,'La derivata rispetto a w contiene il fattore x. Il secondo peso può ancora cambiare.'],
 refs:'MacKay capp. 41 e 44 · Murphy I § 13.3 · Murphy II cap. 16'
},
generazione: {
 name:'Generare una sequenza',question:'Come si inventa un nuovo ritmo?',
 intro:'Un batterista alterna due suoni, A e B. Dalla registrazione contiamo quale suono tende a seguire ciascun colpo. Per produrre un nuovo ritmo estraiamo il prossimo suono secondo quelle probabilità.',
 try:'Cambia il ritmo di partenza e poi la serie di estrazioni. I numeri casuali sono ripetibili per permetterti di confrontare due modelli con le stesse estrazioni.',
 formula:'P(s₁,…,sₙ) = P(s₁) × P(s₂ | s₁) × … × P(sₙ | s₁,…,sₙ₋₁)',
 math:'La regola della catena scompone la probabilità di una sequenza. Qui approssimiamo il passato con il solo simbolo precedente. Aggiungiamo un conteggio virtuale per suono, così anche una transizione mai vista rimane possibile.',
 bridge:'Il compressore usa la previsione per descrivere il simbolo osservato. Il generatore usa la stessa idea per estrarne uno nuovo. I modelli linguistici moderni possono condizionarsi su contesti molto più lunghi.',
 quiz:['Perché lo stesso modello può produrre due sequenze diverse?', ['Cambia il testo registrato','Dimentica tutti i conteggi','Cambiano le estrazioni casuali'],2,'Il modello specifica probabilità. Estrazioni differenti possono dare esiti differenti anche a parità di modello.'],
 refs:'MacKay § 6.3 · Murphy I cap. 15 · Murphy II cap. 22'
}
};

for(const ch of chapters.slice(7)){
  units.push([ch.title,ch.title,ch.question,'',ch.labs]);
  for(const id of ch.labs)lessons[id]=advanced[id];
}
