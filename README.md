# Ars Inferendi

[Italiano](https://marzione00.github.io/Ars_Inferendi/) · [English](https://marzione00.github.io/Ars_Inferendi/en/) · [Indice dei capitoli](https://marzione00.github.io/Ars_Inferendi/#libro) · [Percorso LLM](https://marzione00.github.io/Ars_Inferendi/#percorso)

Un libro interattivo in italiano e inglese sulla teoria dell’informazione, l’inferenza e l’apprendimento automatico. Diciotto capitoli introducono le definizioni, ricavano le formule e dimostrano i risultati. I 74 laboratori permettono di rifare gli stessi conti con altri dati.

[Standard di sviluppo e revisione](CONTRIBUTING.md) · [Revisione didattica dei 18 capitoli](docs/revisione-didattica.md) · [Sicurezza e segnalazioni](SECURITY.md)

**English** · Read [the book](https://marzione00.github.io/Ars_Inferendi/en/#libro), follow [the LLM track](https://marzione00.github.io/Ars_Inferendi/en/#percorso) or [try the tiny GPT](https://marzione00.github.io/Ars_Inferendi/en/gpt/#banco). Explanations and controls are available in both languages. The training sentences stay in Italian so that the two editions use the same model. See the [contributor checklist](CONTRIBUTING.md#english-contributor-checklist).

## Il libro illustrato

Il racconto segue gli annali di Mneme, l’archivio orbitale di una piccola luna. Ogni capitolo raccoglie la difficoltà lasciata aperta dal precedente, dalla [data perduta di una pioggia](https://marzione00.github.io/Ars_Inferendi/informazione/#mneme) al [viaggio di chi va a cercarla](https://marzione00.github.io/Ars_Inferendi/curiosita/). La tabella più avanti indica una prova per ciascuno.

Le tavole interne accompagnano i passaggi del conto. Sono ventidue nel primo capitolo, diciannove nel secondo, undici nel terzo e nel quarto, dodici in quelli sulle misure nel tempo, quindici nell’ultimo, dieci in ciascuno degli altri e in ogni quaderno. La macchina dell’inferenza e Mathematica ne hanno una. Ogni tavola si apre a grandezza naturale e ha una didascalia nelle due edizioni.

[Inventario](INVENTORY.md) · [Piano in nove parti](CURRICULUM.md) · [Architettura](ARCHITECTURE.md) · [Redazione](EDITORIAL.md) · [Storia delle idee](HISTORY.md) · [Matematica](MATHEMATICS.md) · [Disegno](VISUAL.md)

**English** · The story follows the annals of Mneme, the archive in orbit around a small moon. Each of the eighteen chapters takes up the difficulty left open by the one before, from the [lost date of a rainfall](https://marzione00.github.io/Ars_Inferendi/en/informazione/#mneme) to the [journey made to look for it](https://marzione00.github.io/Ars_Inferendi/en/curiosita/). Every plate opens at full size. Run `npm run build` with Node.js 24 and serve `dist/` to preview both editions locally.

## La teoria

La pagina iniziale è l’indice del libro e riporta, sotto ogni capitolo, i concetti che esso spiega. Dal menu si raggiunge il primo capitolo di ciascuna parte, e i laboratori hanno una [pagina propria](https://marzione00.github.io/Ars_Inferendi/#laboratori). Ogni laboratorio si apre con il rinvio alla sezione che ne contiene la teoria.

In ogni capitolo la teoria è scritta per esteso accanto al racconto e precede i laboratori, come in quello sul [Transformer](https://marzione00.github.io/Ars_Inferendi/transformer/#riga). Comprende 51 definizioni, 58 esempi svolti e 250 teoremi e proposizioni con la dimostrazione, seguiti dalla discussione delle ipotesi. Le formule richiamate nel testo sono numerate. La trattazione segue i libri di MacKay, di Murphy, di Polyanskiy e Wu, di Floreano e Mattiussi e di Parr, Pezzulo e Friston, citati con il paragrafo. In fondo al capitolo «La teoria in breve» riunisce i concetti e gli enunciati con il collegamento al punto in cui si trovano.

**English** · In every chapter the theory is set out in full beside the story, before the laboratories. It contains 51 definitions, 58 worked examples and 250 theorems and propositions with their proofs, and follows the reference books paragraph by paragraph. “The theory in brief” closes each chapter with links to every statement.

## Strumenti e quaderni

La [macchina dell’inferenza](https://marzione00.github.io/Ars_Inferendi/macchina/#neuroni) confronta otto modelli con comandi comuni. Per la rete neurale scegli l’esito di una giornata e i due segnali meteorologici. Avanza fino al registro, verifica il gradiente di ogni peso e confronta i costi in bit prima e dopo un singolo passo. La rete ha pesi iniziali didattici. La scheda dedicata al piccolo GPT usa il decoder del libro.

[Mathematica](https://marzione00.github.io/Ars_Inferendi/mathematica/) raccoglie sei lezioni, dalle probabilità all’inferenza. Il [glossario](https://marzione00.github.io/Ars_Inferendi/glossario/) spiega 147 termini in italiano e in inglese. Ogni voce ha un disegno isometrico, i rimandi alle sezioni del libro e, quando descrive un procedimento, i passi da scorrere. La stessa pagina contiene l’indice analitico e l’indice dei nomi. Nei 18 capitoli trovi anche un problema aperto con soluzione e un rimando al glossario prima delle letture.

I [sei quaderni](https://marzione00.github.io/Ars_Inferendi/#quaderni) sono percorsi tematici autonomi. Si può passare da una simulazione alla teoria e alle fonti. I loro diciassette esperimenti, i sei di Mathematica e la rete neurale della macchina sono integrati nelle pagine e non rientrano nel conteggio dei 74 laboratori della pagina iniziale.

| Quaderno | Esperimenti | Legame con il libro |
| --- | --- | --- |
| [Margini, foreste e correzioni](https://marzione00.github.io/Ars_Inferendi/confini/) | SVM, Random Forest, gradient boosting | Dai punteggi alle probabilità |
| [Proiezioni e miscele](https://marzione00.github.io/Ars_Inferendi/proiezioni/) | PCA, regola di Oja, miscele gaussiane | Distorsione e incertezza sulla classe |
| [Come vede una rete](https://marzione00.github.io/Ars_Inferendi/visione/) | CNN, ResNet, autoencoder | Informazione conservata e perduta |
| [Imparare a generare](https://marzione00.github.io/Ars_Inferendi/sintesi/) | GAN, VAE, diffusione | Il giudice, il prezzo di un codice e il rumore |
| [Imparare a scegliere](https://marzione00.github.io/Ars_Inferendi/azioni/) | Q-learning, premi lontani, policy gradient | Il merito di una scelta e RLHF |
| [Popolazioni che imparano](https://marzione00.github.io/Ars_Inferendi/selezione/) | Mutazione, incrocio | Bit acquisiti per selezione |

**English** · Explore the [inference machine](https://marzione00.github.io/Ars_Inferendi/en/macchina/), [Mathematica](https://marzione00.github.io/Ars_Inferendi/en/mathematica/), the [glossary](https://marzione00.github.io/Ars_Inferendi/en/glossario/), with a drawing for each of its 147 terms, and the [six notebooks](https://marzione00.github.io/Ars_Inferendi/en/#quaderni). The experiments isolate specific operations. The generative examples use scalar calculations and simulated populations for teaching. They do not train image generators.

## Sette esperimenti in bit

Le 98 schede **In bit** propongono una domanda, un calcolo e un rimando ai principi di MacKay e Murphy. Nella pagina iniziale e nella macchina si può entrare direttamente nei sette approfondimenti. I pulsanti sotto il diagramma ricaricano casi riproducibili. I valori nell’esempio a mano si riferiscono ai parametri indicati nel testo.

| Esperimento | Cosa si confronta | English |
| --- | --- | --- |
| [CNN](https://marzione00.github.io/Ars_Inferendi/visione/#pooling) | Informazione conservata sull’immagine e sul suo orientamento | [Pooling](https://marzione00.github.io/Ars_Inferendi/en/visione/#pooling) |
| [Transformer](https://marzione00.github.io/Ars_Inferendi/transformer/#ablazione) | Entropia sulle posizioni, sorpresa del verbo e KL sulle previsioni | [Head ablation](https://marzione00.github.io/Ars_Inferendi/en/transformer/#ablazione) |
| [VAE](https://marzione00.github.io/Ars_Inferendi/sintesi/#elbo) | Costo del codice e ricostruzione nel modello binario | [Variational bound](https://marzione00.github.io/Ars_Inferendi/en/sintesi/#elbo) |
| [GAN](https://marzione00.github.io/Ars_Inferendi/sintesi/#discriminatore) | Informazione sull’origine e divergenza di Jensen–Shannon | [Optimal discriminator](https://marzione00.github.io/Ars_Inferendi/en/sintesi/#discriminatore) |
| [Diffusione](https://marzione00.github.io/Ars_Inferendi/sintesi/#inversa) | Rumore cumulato e distribuzione inversa di un pixel | [Reverse process](https://marzione00.github.io/Ars_Inferendi/en/sintesi/#inversa) |
| [Piccolo GPT](https://marzione00.github.io/Ars_Inferendi/gpt/#contesto) | Contesto ridotto, sorpresa, costo totale e perplessità | [Context length](https://marzione00.github.io/Ars_Inferendi/en/gpt/#contesto) |
| [LLM](https://marzione00.github.io/Ars_Inferendi/scala/#bilancio) | Costo della matrice finale e costo atteso del testo | [Two-part code](https://marzione00.github.io/Ars_Inferendi/en/scala/#bilancio) |

Il modello linguistico usa un vocabolario italiano di 26 token e quattro frasi di prova. I costi proiettati su testi più lunghi sono scenari ipotetici. Gli esempi di CNN e di generazione usano distribuzioni discrete scelte per permettere il calcolo a mano.

**English** · Each of the 98 **In bits** notes pairs a question with a worked example and a reading pointer. Use the buttons below the diagrams to reproduce the comparisons. The language model has an Italian vocabulary of 26 tokens and four test sentences. Longer-text costs are projections. The vision and generative examples use discrete distributions to make exact calculations possible.

## Il libro interattivo

L’[indice](https://marzione00.github.io/Ars_Inferendi/#libro) riunisce diciotto capitoli illustrati. Ogni capitolo parte da una domanda, introduce la teoria con esempi numerici e si conclude con quattro esercizi e le relative soluzioni ragionate.

| Capitolo | Una prova da fare |
| --- | --- |
| [01 · Informazione, sorpresa ed entropia](https://marzione00.github.io/Ars_Inferendi/informazione/) | Confronta la sorpresa di un temporale con la media di migliaia di giorni. |
| [02 · Indizi, cause e probabilità](https://marzione00.github.io/Ars_Inferendi/inferenza/) | Ricostruisci la data della pioggia dal primo scatto del relè e dagli undici silenzi che lo precedono. |
| [03 · Prevedere per comprimere](https://marzione00.github.io/Ars_Inferendi/compressione/) | Codifica tre strisce con lo stesso totale e scopri quale supera la lunghezza originaria. |
| [04 · Il segnale e il rumore](https://marzione00.github.io/Ars_Inferendi/comunicazione/) | Confronta i guasti indipendenti con un guasto comune alle tre copie. |
| [05 · Imparare dagli errori](https://marzione00.github.io/Ars_Inferendi/apprendimento/) | Muovi un peso e controlla la pendenza della curva di perdita. |
| [06 · Dividere e raggruppare](https://marzione00.github.io/Ars_Inferendi/strutture/) | Sposta una soglia e conta gli errori su due fasci di schede. |
| [07 · Il passato di una misura](https://marzione00.github.io/Ars_Inferendi/serie/) | Misura quanto pesa ieri, confronta due cisterne estranee e prova una differenza a metà. |
| [08 · Una catena nascosta](https://marzione00.github.io/Ars_Inferendi/catena/) | Ricostruisci dieci giorni di tempo dal nastro di un relè e trova da te i due livelli del Nilo. |
| [09 · Seguire una rotta](https://marzione00.github.io/Ars_Inferendi/rotta/) | Unisci una previsione e una lettura, segui una navetta senza misure e un battello nella nebbia. |
| [10 · Dai neuroni alle sequenze](https://marzione00.github.io/Ars_Inferendi/generazione/) | Verifica i gradienti di due pesi e componi una striscia nuova, una cifra alla volta. |
| [11 · Dal testo alla previsione](https://marzione00.github.io/Ars_Inferendi/testo/) | Conta i seguiti di quattro dispacci, riserva una quota alle parole nuove e misura i bit per byte. |
| [12 · Strati e rappresentazioni](https://marzione00.github.io/Ars_Inferendi/strati/) | Cerca una retta per sedici tabelle, aggiungi uno strato e segui le righe delle parole mentre si correggono. |
| [13 · La memoria di una sequenza](https://marzione00.github.io/Ars_Inferendi/memoria/) | Segui l’appunto sul soggetto attraverso RNN, LSTM e GRU, poi togli il primo dei tre appunti consultati. |
| [14 · Dentro il Transformer](https://marzione00.github.io/Ars_Inferendi/transformer/) | Ricostruisci la media di una riga e scopri quale di due prove riveli che il futuro è leggibile. |
| [15 · Un piccolo GPT in italiano](https://marzione00.github.io/Ars_Inferendi/gpt/#banco) | Completa una frase, ricostruisci un punteggio dai suoi 32 addendi e provane una con due complementi. |
| [16 · Alla scala degli LLM](https://marzione00.github.io/Ars_Inferendi/scala/) | Confronta la cache con una lettura rifatta da capo e arrotonda i pesi finché la previsione si guasta. |
| [17 · Dal testo all’assistente](https://marzione00.github.io/Ars_Inferendi/assistente/) | Sposta il peso del premio, cambia l’avviso consultato e giudica sette risposte. |
| [18 · Agire per sapere](https://marzione00.github.io/Ars_Inferendi/curiosita/) | Cerca la credenza meno costosa, tieni asciutta una stanza, scegli la prima tappa e conta i viaggi a vuoto. |

Il testo, le formule, le dimostrazioni e le soluzioni sono disponibili anche senza JavaScript. Nei quaderni un selettore regola l’apertura dei calcoli e delle derivazioni. Le risposte ai 72 esercizi del libro restano nella pagina fino a quando la si chiude o ricarica. I 74 esercizi dei laboratori autonomi hanno un conteggio separato.

Nei capitoli 2, 4, 14, 15, 16 e 17 il pulsante **Verifica** accanto a un risultato apre il laboratorio al passo corrispondente. Nel capitolo 12 puoi [rivelare le leve di XOR](https://marzione00.github.io/Ars_Inferendi/strati/#indizi) e misurare quanta incertezza rimane.

## La macchina dell’inferenza

Nel [primo capitolo](https://marzione00.github.io/Ars_Inferendi/informazione/#macchina) sei strumenti mostrano come si corregge una previsione. Puoi scegliere un diario oppure trasferire un campione dal [laboratorio del meteo](https://marzione00.github.io/Ars_Inferendi/informazione/#diary). La macchina usa la frequenza osservata per aggiornare un peso. La probabilità del clima serve soltanto a valutare il costo atteso.

Per provare un caso in cui la perdita sul campione scende e il costo atteso sale, usa **Imposta questa prova** sotto la macchina. Nell’[esperimento sul verbo](https://marzione00.github.io/Ars_Inferendi/informazione/#parole) lo stesso calcolo in bit si applica alle probabilità del decoder del capitolo 15.

## I primi 14 laboratori

| Area | Esperimenti |
| --- | --- |
| Informazione e probabilità | Scelta binaria, sorpresa ed entropia |
| Inferenza e compressione | Bayes, codifica aritmetica adattiva |
| Comunicazione e rumore | Ripetizione, voto di maggioranza, informazione mutua |
| Modelli e previsioni | Regressione, cross-entropy e KL, albero di decisione |
| Gruppi, grafi e complessità | K-means, messaggi probabilistici, lunghezza di descrizione |
| Reti neurali e generazione | Propagazione all’indietro, campionamento autoregressivo |

## Le misure nel tempo

I laboratori 15–26 appartengono ai capitoli 7, 8 e 9, quattro ciascuno. Trattano i modelli ARIMA e FARIMA, i modelli di Markov nascosti e il filtro di Kalman. Le cento portate del Nilo ad Assuan, dal 1871 al 1970, attraversano i tre capitoli e nell’ultimo si confrontano cinque descrizioni dello stesso secolo. I due registri storici sono in [assets/common/annali.js](assets/common/annali.js). `tests/tempo.mjs` rifà i conti per altra via, elencando tutte le storie di una catena e condizionando direttamente una campana in molte dimensioni.

## Il percorso LLM

La [mappa](https://marzione00.github.io/Ars_Inferendi/#percorso) collega i laboratori 27–68, sei per ciascuno dei capitoli dall’11 al 17. I laboratori 69–74 appartengono al capitolo 18. Il [piccolo GPT](https://marzione00.github.io/Ars_Inferendi/gpt/#banco) è un decoder causale con 18.560 pesi, due blocchi da due teste, 32 coordinate, 16 posizioni e 26 token. Le sequenze sono create dal progetto e sono visibili per intero nel banco. Le 28 frasi di addestramento, le 4 di validazione e le 4 di test condividono una grammatica molto limitata. I risultati riguardano soltanto questo compito. Il testo inserito resta nella pagina.

La cartella [assets/percorso](assets/percorso) contiene il decoder con la retropropagazione, i dati, il vocabolario, i pesi e le tracce interattive. Il comando `npm run addestra` rigenera `assets/percorso/pesi.js` con 120 passi di Adam da otto frasi, passo 0,006 e semi fissati. La lezione 54 esegue invece cinque aggiornamenti SGD su copie temporanee. Ricaricando la pagina si ritrova il modello salvato.

I capitoli distinguono misure sul decoder, esempi semplificati e stime di memoria e calcolo. Le prove su SFT, LoRA, RLHF, DPO e RAG isolano singoli meccanismi con modelli ridotti e fonti locali. Non richiedono un’API.

## Tavole e simulazioni

Le 26 copertine e le 276 figure interne per edizione sono disegni SVG. Le scene dei capitoli si trovano in [scripts/tavole.mjs](scripts/tavole.mjs), le copertine dei percorsi complementari in [scripts/atlante](scripts/atlante) e le figure interne in [scripts/figure](scripts/figure). Il comando `npm run build` ricostruisce tutte le pagine di lettura e i disegni. Le tavole e i simboli condividono la proiezione isometrica di [assets/solidi.js](assets/solidi.js). Curve e matrici restano sul piano per facilitare il confronto dei valori.

Nei laboratori seleziona un simbolo per passare alla fase corrispondente. La cornice ambra segue il calcolo. [assets/fasi.js](assets/fasi.js) associa ogni simbolo a un passo della simulazione. `npm test` controlla queste associazioni e verifica che le tavole pubblicate corrispondano alle sorgenti.

## Esecuzione

Il sito è statico. Per provarlo dalla cartella del progetto, esegui `npm run build` con Node.js 24, poi `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` e apri [localhost](http://127.0.0.1:8000/). Usa un server HTTP per caricare i moduli.

## Pubblicazione su GitHub Pages

Ogni aggiornamento di `main` avvia il flusso [Pubblica](https://github.com/marzione00/Ars_Inferendi/actions/workflows/pubblica.yml). GitHub Actions esegue `npm test` e, se tutti i controlli passano, pubblica la pagina iniziale, i capitoli, le risorse e le licenze. Puoi anche avviare il flusso manualmente dalla scheda Actions.

Le simulazioni usano JavaScript nel browser. In tre lezioni il codice Python equivalente segue il passo selezionato. Gli esempi Python si eseguono separatamente con Python 3. Nessun servizio esterno è necessario per i calcoli. Tema, ultima lezione ed esercizi risolti nei laboratori autonomi sono salvati nella memoria del browser.

## Verifiche

Per riprodurre le verifiche di sviluppo usa Node.js 24, esegui `npm ci --ignore-scripts` e poi `npm run check`. Il formatter è l’unica dipendenza di sviluppo. Le verifiche eseguite prima della pubblicazione con `npm test` comprendono la parità fra le edizioni, i collegamenti, le risposte corrette, le geometrie di ogni fotogramma, le risorse distribuite e la politica di sicurezza.

Il test percorre le impostazioni delle 74 lezioni e verifica la codifica e la ricostruzione di ogni sequenza binaria di lunghezza fra 1 e 12. Controlla inoltre il diario, i codici, la curva di entropia e il gradiente del predittore del capitolo 01. Il test della macchina confronta le stime su 2.020 configurazioni e verifica le probabilità di sei esempi linguistici contro il decoder. Le verifiche del libro coprono i collegamenti interni, gli esercizi e tutte le impostazioni delle sei animazioni supplementari, incluse le derivate numeriche dei due pesi.

La suite controlla inoltre la separazione dei documenti, le proiezioni sul vocabolario, una derivata per ciascuna delle 15 matrici, la maschera causale, l’equivalenza con la cache, i filtri di campionamento e gli errori di quantizzazione.

## Letture

I riferimenti delle lezioni rimandano a C. E. Shannon, D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, a Y. Polyanskiy e Y. Wu, *Information Theory: From Coding to Learning*, ai due volumi *Probabilistic Machine Learning* di K. P. Murphy, a D. Floreano e C. Mattiussi, *Bio-Inspired Artificial Intelligence*, e a T. Parr, G. Pezzulo e K. J. Friston, *Active Inference*. La pagina Bibliografia contiene i rimandi ai capitoli. I libri non sono inclusi nella distribuzione.

## Autore e licenza

© 2026 Marzio De Corato. Testi, lezioni, esercizi, soluzioni, esempi, disegni, animazioni, documentazione, dati, pesi e codice originali sono distribuiti con licenza [CC BY-NC-SA 4.0 Internazionale](LICENSE).

[Condizioni di riuso](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
