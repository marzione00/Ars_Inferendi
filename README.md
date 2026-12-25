# Ars Inferendi

Laboratori in italiano per imparare teoria dell’informazione, inferenza e apprendimento automatico. Ogni esperimento parte da un problema quotidiano. Cambia i dati, ferma il diagramma, esplora la formula e metti alla prova la tua intuizione.

## Capitolo 01 · Informazione, sorpresa ed entropia

[Il capitolo illustrato](informazione/index.html) unisce il racconto, i calcoli e le dimostrazioni. Contiene esperimenti riproducibili, un esempio di compressione, l’addestramento di un predittore e quattro esercizi con soluzioni. I livelli di lettura modificano l’apertura degli approfondimenti. Il testo e le formule sono disponibili anche senza JavaScript. Le risposte agli esercizi del capitolo restano nella pagina fino a quando la si chiude o ricarica.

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

Le simulazioni usano JavaScript nel browser. In tre lezioni il codice Python equivalente segue il passo selezionato. Gli esempi Python si eseguono separatamente con Python 3. Nessun servizio esterno è necessario per i calcoli. Tema, ultima lezione ed esercizi risolti sono salvati nella memoria del browser.

## Verifiche

Con Node.js 20 o successivo esegui `npm test`. Il test percorre le impostazioni delle 14 lezioni e verifica la codifica e la ricostruzione di ogni sequenza binaria di lunghezza fra 1 e 12. Controlla inoltre il diario, i codici, la curva di entropia e il gradiente del predittore del capitolo 01.

## Letture

I riferimenti delle lezioni rimandano a C. E. Shannon, D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms* e ai due volumi *Probabilistic Machine Learning* di K. P. Murphy. La pagina Bibliografia contiene i rimandi ai capitoli. I libri non sono inclusi nella distribuzione.

## Autore e licenza

© 2026 Marzio De Corato. Testi, lezioni, esercizi, soluzioni, esempi, disegni, animazioni, documentazione e codice originali sono distribuiti con licenza [CC BY-NC-SA 4.0 Internazionale](LICENSE).

[Condizioni di riuso](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
