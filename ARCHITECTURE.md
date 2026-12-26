# Come si costruisce Ars Inferendi

## Dalla sorgente alla pagina

Il libro ha due edizioni statiche. Un capitolo ha un indirizzo stabile, due manoscritti e un insieme comune di esperimenti. Il nome della cartella identifica il capitolo anche quando cambia il suo posto nel piano di lettura. Per le nuove pagine si consulta prima [l’inventario](INVENTORY.md).

| Responsabilità | Sorgente | Prodotto |
| --- | --- | --- |
| Ordine pubblico, titoli e laboratori | `assets/indice.js`, `assets/atlante/indice.js` | Percorsi e indirizzi delle due edizioni |
| Home e selettore dei laboratori | `index.html`, `en/index.html`, `assets/app.js` | Due ingressi autonomi |
| Corpo dei capitoli | `content/chapters/<percorso>/it.html` e `en.html` | Prosa, formule, esercizi e rimandi in posizione |
| Corpo dei quaderni riscritti | `content/notebooks/<percorso>/it.html` e `en.html` | Le stesse direttive, con `{{fotogramma:…}}` per ogni laboratorio. L’elenco è in `scripts/atlante/manoscritti.mjs` |
| Macchina, Mathematica e quaderni | `scripts/atlante/` | Pagine costruite da sezioni, guide ed esercizi |
| Cornice delle pagine di lettura | `scripts/libro/pagina.mjs` | Metadati, stili, navigazione, preferenze, licenza |
| Calcoli e interazione | `assets/` e `informazione/` | Risultati numerici e controlli locali |
| Copertine e figure | `scripts/tavole.mjs`, `scripts/atlante/`, `scripts/figure/` | SVG locali per lingua |
| Riferimenti | `assets/common/fonti.js` | Indirizzi condivisi, richiamati per chiave |
| Mappa di lavoro | `scripts/inventario.mjs` | `INVENTORY.md`, controllato in fase di test |

Le sezioni del libro e quelle dei quaderni hanno forme editoriali differenti. Il modello di pagina e il meccanismo che registra i file sono comuni. I moduli sotto `assets/` possono essere importati dal generatore. Il browser non importa moduli da `scripts/`.

Il modello di Vesper-3 si trova in `assets/inferenza/calcoli.js`. Il generatore delle figure, i laboratori della pagina iniziale e i primi tre pannelli del secondo capitolo importano i calcoli dallo stesso modulo. Il pannello `fascicolo` distingue lo scatto isolato dal primo scatto e conserva la data di apertura quando si sposta il cursore. In `tests/inferenza.mjs` una seconda enumerazione moltiplica le probabilità giorno per giorno per verificare tutti i trenta calendari. Per il banco degli apprendisti, `assets/inferenza/geometria.js` calcola le leggi dei conteggi e la distanza. Le tavole e il pannello richiamano i medesimi disegni da `assets/inferenza/quadrante.js`.

## Compilazione

Dalla radice si esegue `npm run build` con Node.js 24. `scripts/build.mjs` prepara una directory temporanea, copia le risorse pubbliche e avvia un processo per lingua. L’isolamento evita che un catalogo già importato per l’italiano resti in memoria durante la produzione inglese. `scripts/libro/edizione.mjs` costruisce la mappa dei percorsi una volta sola. Due produttori che rivendicano lo stesso file causano un errore.

Durante la scrittura, `scripts/risorse.mjs` assegna agli URL dei moduli JavaScript, delle loro dipendenze, dei fogli di stile, delle tavole interne e delle copertine dei capitoli una revisione ricavata dai sorgenti. Così un nuovo testo può richiamare le etichette aggiornate anche se il browser ha in memoria quelle della pubblicazione precedente. Gli indirizzi dei capitoli restano stabili.

Le pagine finite non vengono riaperte per inserire materiale. La generazione delle due lingue deve completarsi prima di sostituire `dist/`. Questa cartella è riservata alla compilazione e viene ricreata a ogni esecuzione. Resta fuori da Git. I comandi storici `atlante`, `tavole` e `confronti` invocano la medesima compilazione. L’addestramento dei pesi è un’operazione distinta.

## Contratto del manoscritto

La prima riga contiene la descrizione in un elemento `meta`. Seguono la copertina e la griglia di lettura. Il manoscritto è HTML editoriale fidato, soggetto a revisione come il codice. Il compilatore accetta i seguenti richiami.

| Richiamo | Effetto |
| --- | --- |
| `{{preferenze}}` | Comandi di lettura della lingua corrente |
| `{{figura:gradini}}` | Disegno, testo alternativo, numero e didascalia |
| `{{nota:entropia}}` | Scheda In bit, nell’ordine dei laboratori del capitolo |
| `{{confronto:bayes}}` | Righe calcolate dalla simulazione, nella figura del confronto |
| `{{indice-misure}}` e `{{misure}}` | Coppia richiesta nelle pagine con approfondimenti |
| `{{fonte:shannon1948}}` | URL del riferimento bibliografico, riutilizzabile |

Una chiave ignota o ripetuta, salvo le fonti riutilizzabili, interrompe il lavoro. La serie di figure e la loro geometria devono coincidere in italiano e inglese. Nel quaderno si seleziona la figura in `scripts/atlante/render.mjs` tramite lo stesso registro di disegni.

## Verifica e manutenzione

1. Individuare la sorgente responsabile e i rimandi da conservare. Le chiavi di progresso, gli identificatori di laboratorio, le ancore e i nomi delle directory sono dati persistenti.
2. Cambiare insieme le due edizioni. Per la parte numerica scrivere un controllo indipendente prima di collegarla alla pagina.
3. Eseguire `npm run inventory` quando cambiano i contenuti censiti. Rivedere le differenze nella mappa. `npm run check` controlla anche che due compilazioni successive producano file identici.
4. Servire `dist/` via HTTP. Provare gli stessi indirizzi con e senza JavaScript, quindi il cambio lingua su un’ancora interna. Seguono le verifiche di [CONTRIBUTING.md](CONTRIBUTING.md) e [SECURITY.md](SECURITY.md).

Per la migrazione iniziale la base di confronto è [b5866d6](https://github.com/marzione00/Ars_Inferendi/commit/b5866d664e97e688b2f6a3cea530f9f425127deb). Il confronto ha escluso le nuove figure, i commenti tecnici e gli spazi di impaginazione. Le copertine sono state confrontate byte per byte. I test permanenti misurano la coerenza delle sorgenti correnti e lasciano libera la revisione della prosa.
