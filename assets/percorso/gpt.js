import {lab} from './registro.js';
import {series,bits,sum,tokens,run,evaluate,train,test,valid,vocab,V,D,update,words,init} from './decoder.js';
import {inspect,w,rank,best,choices,at,methods} from './modello.js';
import {C,G,T,M,frame as f,row,bars,graph,flow,fmt,pct,vec,text,tile} from './grafica.js';
import {count} from './testo.js';

export function top(p,n=4,title='Primi candidati',chosen=best(p)){
 const a=rank(p).slice(0,n);
 return bars(a.map(x=>vocab[x[1]]),a.map(x=>x[0]),a.findIndex(x=>x[1]===chosen),title);
}
const examples=['il cane del vicino','i cani del vicino','il lupo del vicino'];
lab('lessico','Corpus e vocabolario',['Testo',examples],s=>{
 const a=examples[s],v=words(a),ids=tokens(a).slice(1),out=ids.map(i=>vocab[i]);
 return [f('Separazione','Il lessico è costruito solo sul training. Aggiungiamo un indice di inizio e uno per gli sconosciuti.',flow(['Training','Validazione','Test'],[28,4,4],0,'Documenti separati'),V+' voci, segni speciali inclusi'),
 f('Cerca gli indici','La normalizzazione passa alle minuscole. Lo spazio separa le parole. Il punto finale è un token distinto.',row(v,1,65)+row(ids,1,159,G),'Con inizio · '+tokens(a).join(' ')),
 f('Leggi al contrario','Un identificativo sconosciuto non conserva la grafia di partenza. La ricostruzione riguarda il testo normalizzato.',row(out,out.indexOf(vocab[1]),110,G),out.join(' ')===a?'Sequenza ricostruita':'Una parola persa · '+out.join(' '))];
},'Il piccolo GPT ha un vocabolario chiuso. L’insieme di prova non partecipa alla sua costruzione.','Cosa accade con lupo? Confronta gli indici e la sequenza ricostruita.','parola → indice → riga di E','Un simbolo di riserva permette il calcolo ma raggruppa termini diversi.','Da quali documenti ricaviamo il lessico?','Test|*Training|Tutti','Scegliere prima lo spazio dei token evita di trattare gli esempi di prova come dati già noti.');

lab('bersagli','Bersagli sfalsati',['Frase di prova',test],j=>{
 const a=tokens(test[j]),r=run(w,a.slice(0,-1));
 return a.slice(1).map((id,i)=>f('Colonna '+(i+1),'In alto gli ingressi. I token azzurri sono visibili. In basso il bersaglio ambra, una posizione più avanti. La rete calcola le righe in parallelo.',
 row(a.slice(0,-1).map(k=>vocab[k]),series(i+1,t=>t),65)+text(260,121,'Prevedi la parola sotto',T,18)+row(a.slice(1).map(k=>vocab[k]),i,168,G),
 'P('+vocab[id]+') = '+pct(r.probs[i][id])+' · '+fmt(bits(r.probs[i][id]))+' bit'));
},'Il testo fornisce da sé le risposte corrette. Il decoder impara a prevedere la parola immediatamente successiva al prefisso visibile.','Dove si paga il costo del verbo? Segui le colonne dall’inizio al punto.','Bersaglio alla posizione t = token alla posizione t + 1','La maschera impedisce alla riga in esame di leggere a destra.','Chi predice il primo token?','Il verbo|*La riga di inizio|L’ultimo token','L’indice iniziale consente di assegnare una probabilità anche alla prima parola.');

lab('forward','Dal prefisso ai logit',['Prefisso',choices],i=>{
 const a=inspect(choices[i]),t=a.ids.length-1;
 const states=[['Ingresso',a.blocks[0].input,'Somma la riga del token al vettore della posizione.'],
 ['Blocco 1',a.blocks[0].out,'Le due teste possono combinare gli ingressi fino alla posizione corrente.'],
 ['Blocco 2',a.blocks[1].out,'Una seconda coppia di teste legge le rappresentazioni già trasformate.'],
 ['Normalizzazione',a.final,'Centra le coordinate e dividile per la radice della varianza più ε.']];
 const j=a.id,terms=Array.from(at(a.final),(x,k)=>x*w.U[k*V+j]);
 return [...states.map(([s,v,b])=>f(s,b+' Intensità relativa al massimo della riga, ambra per il segno negativo.',
 text(260,34,'Ultima posizione · '+a.labels[t])+tile(at(v))+text(260,210,vec(at(v).slice(0,4)),C),'32 coordinate · norma '+fmt(Math.hypot(...at(v))))),
 f('Proietta sul lessico','Ogni cella è il prodotto di una coordinata finale per il peso verso il candidato più probabile. La somma restituisce il suo logit.',
 text(260,34,'Contributi per «'+vocab[j]+'»')+tile(terms)+text(260,210,'Somma dei 32 termini',C),'z = '+fmt(sum(terms),6)),
 f('Applica la softmax','I 26 numeri diventano una distribuzione. Le quattro barre mostrano solo la parte più probabile.',top(a.p),'P('+vocab[j]+') = '+pct(a.p[j])+' · '+fmt(bits(a.p[j]))+' bit')];
},'Un passaggio in avanti usa le matrici salvate del piccolo GPT. Le sue coordinate cambiano a ogni blocco.','Che cosa prevede il modello? Confronta la frase singolare con quella plurale.','zⱼ = ∑ᵢ hᵢ Uᵢⱼ','Per ogni token j, il modello somma 32 contributi e confronta il totale con tutti gli altri.','Quanti punteggi per posizione?','2|32|*26','Il numero di colonne della proiezione finale coincide con il vocabolario, inclusi i simboli speciali.');

export function trainTrace(mode){
 const model=mode===2?init():structuredClone(w),batch=mode===1?[train[0]]:train.filter((_,i)=>i%7===1);
 const records=series(6,i=>{
   if(i)update(model,batch,.035);
   return [evaluate(model,batch),evaluate(model,valid),model.U[4]];
 });
 return records.map(([b,v,u],i)=>f('Passo SGD '+i,'Aggiorniamo tutti i pesi di una copia temporanea. In ambra il costo sul gruppo di '+batch.length+' frasi, in azzurro quello su quattro frasi di validazione escluse dalle correzioni.',
 graph([records.map(r=>r[0]),records.map(r=>r[1])],['Gruppo','Validazione'],i,'Bit per token · η = 0,035'),
 'Gruppo '+fmt(b)+' · validazione '+fmt(v)+' · U[0,4] = '+fmt(u,6)));
}
lab('addestramento','Cinque passi di addestramento',['Partenza',['GPT · gruppo','GPT · una frase','Pesi iniziali · gruppo']],trainTrace,
'Qui il browser calcola davvero i gradienti e aggiorna le matrici. Ogni esperimento riparte da una copia indipendente.','Imparare il gruppo aiuta anche altrove? Confronta i costi all’inizio e dopo cinque correzioni.','θ′ = θ − 0,035 ∇L','SGD usa la media delle perdite per frase. Le curve riportano il costo totale diviso per il numero dei token bersaglio.','Quali frasi entrano nel gradiente?','*Quelle del gruppo|Quelle di validazione|Quelle di test','Il divario fra le curve segnala quanto sia rischioso valutare solo gli esempi già usati.');

lab('campionamento','Come si sceglie un token',['Regola',methods],m=>{
 const a=inspect('il cane',m,.42);
 return [f('Leggi i pesi iniziali','Dopo il cane sono possibili diversi seguiti. Le barre rappresentano le prime cinque voci.',top(a.p,5),'Contesto · il cane'),
 f('Trasforma la distribuzione','Il massimo elimina ogni scelta. La temperatura ridimensiona i logit. Top-k conserva k voci e top-p il prefisso che raggiunge p. Poi si normalizza.',top(a.dist,5,methods[m],a.id),'Voci attive '+a.dist.filter(x=>x>0).length),
 f('Estrai','Percorri le voci in ordine di probabilità decrescente fino a superare 0,42. Il costo sotto usa la probabilità originale.',top(a.dist,5,'Esce «'+a.word+'»',a.id),fmt(bits(a.p[a.id]))+' bit secondo il GPT')];
},'Il decoder assegna i punteggi. Una regola separata decide come estrarre un token dalla distribuzione.','Quale scelta cambia con lo stesso numero casuale? Mantieni fisso 0,42 e cambia regola.','Qᵀ = softmax(z / T)','Una temperatura più alta appiattisce la distribuzione. I filtri eliminano una parte dei candidati.','Quale metodo conserva al massimo tre voci?','Temperatura 1,6|*Top-k con k = 3|Top-p con p = 1','Top-k fissa il numero di candidati. Top-p fissa invece la soglia di massa da raggiungere.');

export function compare(prefix,verb){
 const ids=tokens(prefix),target=vocab.indexOf(verb);
 const [a,b]=count(train.map(tokens),ids.slice(-2),target);
 const q=(a+1)/(b+V),p=run(w,ids).next[target];
 return [q,p];
}
lab('completa','Generazione e verifica',['Prefisso',choices],i=>{
 const verb=['abbaia','abbaiano','miagola','miagolano','abbaia'][i],p=compare(choices[i],verb);
 const cost=p.map(bits);
 let s=choices[i];
 const frames=[f('Prova sul verbo','Confronto sul solo verbo atteso «'+verb+'». Il trigramma riceve gli stessi documenti, gli stessi 26 simboli e un conteggio virtuale per simbolo.',
 bars(['Trigramma','GPT'],cost,1,'Bit per il verbo',x=>fmt(x)),'Trigramma '+fmt(cost[0])+' bit · GPT '+fmt(cost[1])+' bit')];
 for(let k=0;k<4;k++){
   const a=inspect(s);
   frames.push(f('Scrivi «'+a.word+'»','Scegli il massimo dal prefisso «'+s+'». '+(a.word==='.'?'Il punto conclude la frase. Controlla se manca il verbo.':'Aggiungi il token e ripeti con gli stessi parametri.'),top(a.p,4,'Passo '+(k+1)),s+(a.word==='.'?'':' ')+a.word));
   s+=' '+a.word;
   if(a.word==='.')break;
 }
 return frames;
},'Il modello produce una distribuzione per volta. Il token selezionato diventa parte del contesto successivo.','Il GPT batte sempre i conteggi? Prova anche il prefisso lungo con due complementi.','L(verbo) = −log₂ Q(verbo ∣ prefisso)','Fissiamo la risposta attesa prima di guardare la generazione. La quinta prova è un caso costruito fuori dal test.','Durante questa generazione che cosa cambia?','I gradienti|I pesi|*Il prefisso','Il testo cresce ma i parametri restano gli stessi. Un completamento molto probabile può essere grammaticalmente incompleto.');
