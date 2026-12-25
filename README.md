# Ars Inferendi

Laboratori in italiano per imparare teoria dell’informazione, inferenza e apprendimento automatico. Ogni esperimento parte da un problema quotidiano. Cambia i dati, ferma il diagramma, esplora la formula e metti alla prova la tua intuizione.

## Il libro interattivo

L’[indice](index.html#libro) riunisce sette capitoli illustrati. Ogni capitolo parte da una domanda, introduce la teoria con esempi numerici e si conclude con quattro esercizi e le relative soluzioni ragionate.

| Capitolo | Una prova da fare |
| --- | --- |
| [01 · Informazione, sorpresa ed entropia](informazione/index.html) | Confronta la sorpresa di un temporale con la media di migliaia di giorni. |
| [02 · Indizi, cause e probabilità](inferenza/index.html) | Restringi il campione ai biscotti rotti e risali al forno. |
| [03 · Prevedere per comprimere](compressione/index.html) | Osserva come cambia l’intervallo di codifica a ogni simbolo. |
| [04 · Il segnale e il rumore](comunicazione/index.html) | Confronta i guasti indipendenti con un guasto comune alle tre copie. |
| [05 · Imparare dagli errori](apprendimento/index.html) | Muovi un peso e controlla la pendenza della curva di perdita. |
| [06 · Dividere e raggruppare](strutture/index.html) | Sposta una soglia e conta gli errori su due cesti di frutta. |
| [07 · Dai neuroni alle sequenze](generazione/index.html) | Verifica i gradienti di due pesi e genera una sequenza con un modello di Markov. |

Il selettore del livello di lettura regola l’apertura dei calcoli e delle dimostrazioni. Il testo, le formule e le soluzioni sono disponibili anche senza JavaScript. Le risposte ai 28 esercizi del libro restano nella pagina fino a quando la si chiude o ricarica. I 14 esercizi dei laboratori autonomi hanno un conteggio separato.

## Laboratori

| Area | Esperimenti |
| --- | --- |
| Informazione e probabilità | Scelta binaria, sorpresa ed entropia |
| Inferenza e compressione | Bayes, codifica aritmetica adattiva |
| Comunicazione e rumore | Ripetizione, voto di maggioranza, informazione mutua |
| Modelli e previsioni | Regressione, cross-entropy e KL, albero di decisione |
| Gruppi, grafi e complessità | K-means, messaggi probabilistici, lunghezza di descrizione |
| Reti neurali e generazione | Propagazione all’indietro, campionamento autoregressivo |

## Esecuzione

Il sito è statico. Per provarlo dalla cartella del progetto, esegui `python3 -m http.server 8000` e apri [localhost](http://localhost:8000/). Usa un server HTTP per caricare i moduli. Per GitHub Pages la cartella di pubblicazione è la radice del ramo `main`.

Le simulazioni usano JavaScript nel browser. In tre lezioni il codice Python equivalente segue il passo selezionato. Gli esempi Python si eseguono separatamente con Python 3. Nessun servizio esterno è necessario per i calcoli. Tema, ultima lezione ed esercizi risolti nei laboratori autonomi sono salvati nella memoria del browser.

## Verifiche

Con Node.js 20 o successivo esegui `npm test`. Il test percorre le impostazioni delle 14 lezioni e verifica la codifica e la ricostruzione di ogni sequenza binaria di lunghezza fra 1 e 12. Controlla inoltre il diario, i codici, la curva di entropia e il gradiente del predittore del capitolo 01. Le verifiche del libro coprono i collegamenti interni, gli esercizi e tutte le impostazioni delle sei nuove animazioni, incluse le derivate numeriche dei due pesi.

## Letture

I riferimenti delle lezioni rimandano a C. E. Shannon, D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms* e ai due volumi *Probabilistic Machine Learning* di K. P. Murphy. La pagina Bibliografia contiene i rimandi ai capitoli. I libri non sono inclusi nella distribuzione.

## Autore e licenza

© 2026 Marzio De Corato. Testi, lezioni, esercizi, soluzioni, esempi, disegni, animazioni, documentazione e codice originali sono distribuiti con licenza [CC BY-NC-SA 4.0 Internazionale](LICENSE).

[Condizioni di riuso](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
