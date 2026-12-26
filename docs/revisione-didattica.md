# Revisione didattica dei 14 capitoli

La domanda guida è «quali informazioni ha il modello quando fa la previsione?». Per ogni capitolo la tabella indica un punto in cui il lettore rischia di fare un salto logico e una prova per controllare la spiegazione. I collegamenti portano alle due edizioni dello stesso esempio.

## Dalle osservazioni alle previsioni

| Capitolo | Punto da chiarire | Intervento e prova di lettura |
| --- | --- | --- |
| 01 · Informazione [IT](https://marzione00.github.io/Ars_Inferendi/informazione/#compressione) · [EN](https://marzione00.github.io/Ars_Inferendi/en/informazione/#compressione) | Quando si può elevare a potenza la probabilità di sole? | Esplicitata l’indipendenza dei giorni prima del calcolo del mese. Confronta il mese con la sequenza alternata, nella quale basta conoscere il primo giorno. Conservati la macchina dell’inferenza e il passaggio al token. |
| 02 · Inferenza [IT](https://marzione00.github.io/Ars_Inferendi/inferenza/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/inferenza/#confronto) | Uno scatto più probabile sotto la pioggia basta per concludere che abbia piovuto? | Si confrontano i collaudi con il 70% e l’80% di prove asciutte. Nel fascicolo la probabilità di pioggia entro il 12 passa dal 43,75% al 39,10% includendo i silenzi. La copia la lascia invariata, la fotografia la porta al 53,71%. |
| 03 · Compressione [IT](https://marzione00.github.io/Ars_Inferendi/compressione/#laboratorio) · [EN](https://marzione00.github.io/Ars_Inferendi/en/compressione/#laboratorio) | Perché i bit inviati superano il costo ideale? | Il costo ideale si ricava a mano da 1/84, 1/504 e 1/16.800. Sulla striscia alternata dividi entrambi i costi per dodici. Confronta 0,533 e 0,583 bit per simbolo. Il rinvio al capitolo 8 riutilizza la media delle sorprese. |
| 04 · Comunicazione [IT](https://marzione00.github.io/Ars_Inferendi/comunicazione/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/comunicazione/#confronto) | Un indicatore quasi sempre invertito è inutile? | Con ingressi equiprobabili confronta le barre al 10%, al 50% e al 90%. Precisata anche la condizione per la correzione garantita degli errori. Una parola ricevuta può avere due origini ammissibili a distanze diverse. |
| 05 · Apprendimento [IT](https://marzione00.github.io/Ars_Inferendi/apprendimento/#unita) · [EN](https://marzione00.github.io/Ars_Inferendi/en/apprendimento/#unita) | Una densità basta a dare una probabilità a una lettura? | Modifica la precisione dell’orologio. A parità di rumore, con intervalli abbastanza piccoli, una risoluzione dieci volte maggiore costa circa 3,32 bit in più. Ripristinate le coppie di dati della regressione in inglese. |
| 06 · Strutture [IT](https://marzione00.github.io/Ars_Inferendi/strutture/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/strutture/#confronto) | Che cosa si perde se si trasmette solo il gruppo di una casa? | Ricostruisci la posizione al chilometro 3 dal centro 2. Serve anche lo scarto +1. Collegate distorsione e descrizione del residuo. Uniformate le unità nell’esempio inglese della frutta. |
| 07 · Generazione [IT](https://marzione00.github.io/Ars_Inferendi/generazione/#contesto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/generazione/#contesto) | Lo stesso numero di A e B implica lo stesso costo? | Dopo una A iniziale confronta le continuazioni AB e BA. Il secondo fattore cambia con il contesto. Ripristinata la base esponenziale nella sigmoide inglese. |

## Dalle parole agli assistenti

| Capitolo | Punto da chiarire | Intervento e prova di lettura |
| --- | --- | --- |
| 08 · Testo [IT](https://marzione00.github.io/Ars_Inferendi/testo/#costo) · [EN](https://marzione00.github.io/Ars_Inferendi/en/testo/#costo) | Come si confrontano bit medi e perplessità? | Verifica che il risparmio medio di circa 0,718 bit per token corrisponda a un rapporto di perplessità di circa 1,65. La riga era già nel corpus. Ripeti la valutazione senza duplicati. |
| 09 · Strati [IT](https://marzione00.github.io/Ars_Inferendi/strati/#indizi) · [EN](https://marzione00.github.io/Ars_Inferendi/en/strati/#indizi) | Due ingressi singolarmente privi di informazione possono bastare insieme? | La tabella XOR permette di rivelare i due interruttori in entrambi gli ordini. Con quattro schede equiprobabili l’incertezza passa da un bit a un bit e infine a zero. Corretta la notazione delle coordinate in inglese. |
| 10 · Memoria [IT](https://marzione00.github.io/Ars_Inferendi/memoria/#laboratorio) · [EN](https://marzione00.github.io/Ars_Inferendi/en/memoria/#laboratorio) | Una risposta meno sicura dimostra che la rete ha perso l’indizio? | Al livello avanzato arrotonda gli stati opposti dopo quattro passi. Il segno distingueva ancora i due soggetti. Dopo l’arrotondamento entrambi gli stati sono zero. |
| 11 · Transformer [IT](https://marzione00.github.io/Ars_Inferendi/transformer/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/transformer/#confronto) | Il costo su un singolo verbo predice la variazione su tutto il test? | Spegni la seconda testa del primo blocco. Il costo fra due verbi sale ma la perdita media sul vocabolario completo scende. Distingui sempre la selezione dei bersagli e il denominatore della softmax. |
| 12 · GPT [IT](https://marzione00.github.io/Ars_Inferendi/gpt/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/gpt/#confronto) | La perdita sul gruppo di addestramento rivela quanto si è imparato? | Esegui cinque passi dagli stessi pesi su una frase e sul gruppo di quattro. Confronta la perdita sulle stesse frasi di validazione. Il rinvio a Helion-9 riprende la differenza tra diario osservato e previsione su nuovi dati. |
| 13 · Scala [IT](https://marzione00.github.io/Ars_Inferendi/scala/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/scala/#confronto) | Risparmiare bit sui pesi fa risparmiare bit sul testo? | Le barre misurano byte di archiviazione e il dato accanto misura la variazione di perdita. Il passaggio da 4 a 2 bit per peso risparmia 208 byte sulla proiezione finale e costa circa 0,418 bit aggiuntivi per token sul test. |
| 14 · Assistente [IT](https://marzione00.github.io/Ars_Inferendi/assistente/#confronto) · [EN](https://marzione00.github.io/Ars_Inferendi/en/assistente/#confronto) | Quanto conta recuperare la fonte giusta? | Mantieni fissa la risposta corretta. Confronta archivio assente, martedì e mercoledì. Il confronto isola il costo di un esito. Verifica poi se la fonte sostiene davvero la risposta. Precisato il significato della divergenza KL come costo aggiuntivo atteso. |

## Come interpretare le prove

Le barre dei capitoli 2 e 4 derivano da modelli probabilistici espliciti. Quelle dei capitoli 11–13 usano i pesi inclusi nel progetto. La biblioteca del capitolo 14 usa probabilità illustrative. Il piccolo GPT è addestrato su 28 frasi in italiano, con quattro frasi di validazione e quattro di test. Le misure descrivono questo modello e questi dati. Le frasi condividono una struttura e la numerosità limita le conclusioni sulla generalizzazione.

I controlli automatici confrontano i laboratori nelle due lingue, le espressioni matematiche in blocco, i dati dei diagrammi e alcuni esempi numerici citati nel testo. La revisione editoriale ha interessato soprattutto le traduzioni tecniche, le interpretazioni dei risultati e i collegamenti fra capitoli. Rimangono utili una lettura indipendente in inglese e una prova con lettori alle prime armi.

Per la prossima revisione, chiedere al lettore di prevedere l’esito prima di aprire il calcolo, indicare l’unità e il campione, poi spiegare quale ipotesi cambia fra due prove. Annotare i punti in cui serve aiuto prima di aggiungere nuove figure.

## Letture di riferimento

- [D. J. C. MacKay, indice del libro](https://www.inference.org.uk/itila/toc.html) per probabilità, inferenza, codifica e dipendenze fra variabili.
- [MIT, cap. 6](https://mtlsites.mit.edu/Courses/6.050/2003/notes/chapter6.pdf) per canali e capacità.
- [D. Jurafsky e J. H. Martin, modelli linguistici a n-grammi](https://web.stanford.edu/~jurafsky/slp3/3.pdf) per valutazione e perplessità.
- [A. Vaswani e colleghi](https://arxiv.org/abs/1706.03762) per l’attenzione multi-testa e [S. Jain e B. C. Wallace](https://arxiv.org/abs/1902.10186) per l’interpretazione dei pesi di attenzione.
- [R. Rafailov e colleghi](https://arxiv.org/abs/2305.18290) per l’apprendimento dalle preferenze.
