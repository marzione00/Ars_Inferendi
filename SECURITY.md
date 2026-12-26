# Sicurezza di Ars Inferendi

## Ambito

La versione mantenuta è quella di `main` pubblicata su GitHub Pages. Il progetto è un sito statico. Il modello, le simulazioni e il testo digitato nel banco GPT restano nel browser. Il gestore dell’hosting riceve le normali richieste HTTP delle pagine e delle risorse. I collegamenti esterni aprono siti soggetti alle rispettive informative.

## Segnalare un problema

Contatta privatamente il manutentore tramite la [sezione Security del repository](https://github.com/marzione00/Ars_Inferendi/security) se il pulsante di segnalazione privata è disponibile. In alternativa usa un contatto privato indicato sul [profilo del manutentore](https://github.com/marzione00). Se manca un canale privato, chiedi soltanto un recapito in una issue. Evita dettagli tecnici sensibili, credenziali, contenuti personali e prove attive sul sito pubblico.

Includi URL, lingua, versione del browser, comportamento atteso e osservato, impatto e un caso minimo riproducibile in locale con dati inventati. Il manutentore verifica su una copia locale, aggiunge un test di regressione e controlla la distribuzione corretta prima di divulgare i dettagli.

## Controlli del progetto

| Area | Misura | Come conservarla |
| --- | --- | --- |
| Risorse | La Content Security Policy (CSP) in ogni pagina parte da `default-src 'none'` e permette script, stili, immagini e font della stessa origine. Blocca connessioni via script, form, oggetti, frame figli, worker e modifiche alla base degli URL. | Mantieni il metadato dopo il charset, prima delle risorse. Niente script o stili inline, `eval`, CDN, telemetria o eccezioni generiche. |
| Collegamenti | `no-referrer` limita la trasmissione dell’URL di provenienza. Il selettore di lingua usa destinazioni statiche e trasferisce soltanto frammenti di formato ammesso. | Usa URL relativi per i contenuti interni e HTTPS per le fonti esterne. Verifica gli ID nel registro prima di usarli. |
| Input e DOM | Il banco GPT limita la frase a 160 caratteri e lavora sugli ID del vocabolario. Celle, testo libero e titoli SVG usano API DOM testuali. | Usa `textContent`, `createElement` e `replaceChildren`. I template HTML e SVG rimasti sono contenuto locale revisionato. Mai concatenare input, URL o valori di storage al markup. Usa `escapeText` solo per il contenuto testuale XML, mai per URL o attributi. |
| Memoria | I progressi sono limitati agli ID conosciuti, con un limite di lunghezza e uno stato temporaneo se lo storage è bloccato. | Salva solo il tema, l’ultima lezione e gli esercizi risolti. Considera lo storage condiviso con gli altri siti della stessa origine. Non inserirvi informazioni riservate. |
| Pubblicazione | Il controllo precede il deploy. GitHub Actions usa riferimenti a commit completi. Il checkout evita la persistenza delle credenziali. Il job di deploy riceve i permessi di pubblicazione. | Rivedi versioni e permessi a ogni aggiornamento. Tieni chiavi e dati riservati fuori dal repository e da tutte le cartelle pubblicate. |
| Dipendenze | Nessun pacchetto a esecuzione nel sito. Prettier è uno strumento locale con versione e integrità bloccate. | Usa `npm ci --ignore-scripts`. Prima di cambiare il lockfile controlla provenienza, versione e necessità. |

## Confine della compilazione

La compilazione include le home, le risorse pubbliche, la documentazione di licenza, le due edizioni delle pagine e i rispettivi SVG. In `dist/` non entrano i manoscritti, gli script di compilazione, i test, i pacchetti di sviluppo o i metadati Git. I controlli verificano i nomi alla radice e percorrono le directory distribuite, rifiutando collegamenti simbolici e tipi inattesi.

I manoscritti contengono HTML autorizzato dal progetto. Rivedi le modifiche con la stessa attenzione riservata ai moduli JavaScript. Il compilatore risolve soltanto direttive note e non valuta espressioni inserite nel testo. Per le figure usa valori numerici verificati e applica l’escape ai testi SVG e agli attributi. Mantieni i riferimenti bibliografici in HTTPS.

## Cosa verificano i test

Dopo `npm run build`, `node tests/security.mjs` controlla la policy, i tipi di file distribuiti, i collegamenti simbolici, le risorse attive, alcune API vietate, la configurazione minima del workflow e la gestione della memoria. `npm test` include questi controlli insieme a quelli numerici e bilingui. La verifica statica riconosce le convenzioni di questo progetto. Un controllo manuale del codice resta necessario, soprattutto per ogni uso di `innerHTML`, `insertAdjacentHTML`, URL e template SVG.

Prima del rilascio prova il sito locale con storage disattivato. Controlla che il testo immesso nel GPT resti nella pagina, che il cambio di lingua non produca richieste a servizi di traduzione e che la console non mostri violazioni CSP. Ripeti un percorso di lettura e un laboratorio dopo il rilascio.

## Limiti e responsabilità dell’hosting

La CSP applicata tramite `meta` agisce dal punto in cui il browser la incontra. `frame-src` limita i frame caricati dalla pagina. Per impedire ad altri siti di incorporare la pagina serve anche una direttiva `frame-ancestors` nell’intestazione HTTP. Se si introduce un livello di hosting che controlla gli header, applicare la policy fin dall’inizio della risposta e valutare `frame-ancestors 'none'` e `X-Content-Type-Options: nosniff`. Verificare HTTPS imposto, autorizzazioni e protezione del ramo nelle impostazioni del servizio.

La stessa origine comprende eventuali altri progetti sullo stesso host. La CSP non garantisce l’integrità di script locali alterati da un account compromesso. Disponibilità, mitigazione del traffico ostile e configurazione TLS dipendono anche dal provider. Questo documento non certifica l’assenza di vulnerabilità.

## Riferimenti

- [MDN – Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
- [MDN – frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)
- [OWASP – DOM based XSS prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [GitHub – Protezione di Pages con HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [GitHub – Uso sicuro di Actions](https://docs.github.com/en/actions/reference/security/secure-use)

## Reporting in English

Use a private report under the repository’s Security tab if available, or a private contact listed by the maintainer. If neither is available, ask for a private channel without disclosing sensitive details. Include the affected URL, language, browser version, expected and actual behaviour, impact and a minimal local example with fictional data. Please keep testing on a local copy. The supported release is the Pages deployment of `main`.
