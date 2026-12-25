import {lab} from './registro.js';
import {series,bits,softmax,logistic as sig} from './decoder.js';
import {C,G,T,R,M,frame as f,row,bars,graph,flow,fmt,pct,vec,text,rect} from './grafica.js';

const hours=['Ore 9','Ore 10'];
lab('sft','Imparare da una risposta',['Risposta mostrata',['Martedì · 9','Mercoledì · 10']],i=>{
 let b=0;
 const a=i?0:1;
 return [f('Maschera la domanda','I tre token della richiesta hanno peso zero nella perdita. L’ultimo, in ambra, è il bersaglio. Qui il modello ha solo una preferenza globale.',
 row(['Quando','apre',i?'mercoledì?':'martedì?',i?'10':'9'],3,66,G)+row([0,0,0,1],3,158),'Un bersaglio attivo'),
 ...series(6,j=>{
   if(j)b-=.5*(sig(b)-a)/Math.LN2;
   const q=sig(b);
   return f(j?'Correzione '+j:'Modello iniziale','Aggiorna solo b con passo 0,5. L’ora favorita viene proposta per entrambi i giorni perché il modello ridotto non usa l’ingresso.',
    bars(hours,[q,1-q],i,'Probabilità con il bias globale'),
    'b = '+fmt(b)+' · martedì '+fmt(bits(q))+' bit · mercoledì '+fmt(bits(1-q))+' bit');
 })];
},'Una dimostrazione di SFT insegna una risposta. Qui la rete è ridotta a un unico bias fra due orari.','Il miglioramento si trasferisce all’altro giorno? Confronta i costi per martedì e mercoledì.','b′ = b − 0,5 (σ(b) − y) / ln 2','Poniamo y = 1 se il bersaglio è 9. I termini della richiesta non contribuiscono direttamente alla perdita.','Cosa viene aggiornato qui?','La domanda|*Il bias|Il vocabolario','Una preferenza globale non rappresenta la dipendenza dal giorno. Una rete condizionale potrebbe sfruttare la richiesta.');

lab('lora','Un adattatore LoRA',['Intensità s',0,2,.25,1,''],s=>{
 const a=[1+s,-s],b=[0,1];
 return [f('Congela la base','La matrice di base è l’identità. Consideriamo due ingressi diversi. I fattori dell’adattatore sono già assegnati.',row(['1   0','0   1'],[],70)+text(260,166,'W · 4 parametri congelati',G),'W x = x'),
 f('Riduci a un numero','A conserva la prima coordinata. B ne prepara una copia e il suo opposto.',flow(['A','Ax','B(Ax)'],['[1  0]',1,'[1  −1]'],2,'Primo ingresso   [1  0]'),'A e B · 2 + 2 parametri'),
 f('Somma i due rami','Con il primo ingresso il ramo aggiuntivo cambia l’uscita. Con il secondo il segnale intermedio è zero.',
 row(['x = [1  0]','x = [0  1]'],[],60)+row([vec(a),vec(b)],0,152,G),'s = '+fmt(s)+' · rango della correzione '+Number(s!==0))];
},'LoRA aggiunge una correzione fattorizzata ai pesi di partenza. Qui 2 × 2 è troppo piccolo per risparmiare parametri.','Su quale ingresso agisce il ramo? Porta s a zero e poi a uno.','y = Wx + s B(Ax)','Con ingresso d e uscita m, due fattori di rango r richiedono r(d + m) numeri.','Con d = m = 100 e r = 1 quanti numeri servono per i fattori?','100|*200|10.000','Le matrici 1 × 100 e 100 × 1 usano 200 numeri. La base da 10.000 pesi resta disponibile.');

lab('rlhf','Ricompensa e distanza',['Penalità β',.25,4,.25,1,''],b=>{
 const r=Math.log(3),p=sig(r/b),kl=p*Math.log(2*p)+(1-p)*Math.log(2*(1-p));
 return [f('Raccogli preferenze','In quattro confronti illustrativi tre persone scelgono le 9 e una le 10 per martedì.',row([9,9,10,9],[0,1,3],104),'Tre preferenze contro una'),
 f('Stima una ricompensa','Nel modello logistico delle preferenze poniamo a zero il premio delle 10. La differenza stimata è il logaritmo naturale del rapporto dei voti.',bars(hours,[r,0],0,'Ricompense',x=>fmt(x)),'r₉ − r₁₀ = ln 3'),
 f('Bilancia i due obiettivi','Risolviamo esattamente il caso a due azioni. Una penalità maggiore avvicina la politica al riferimento uniforme, a parità di premi.',
 bars(hours,[p,1-p],0,'Distribuzione ottima'),'KL = '+fmt(kl)+' nat · premio medio '+fmt(p*r))];
},'Nel caso minimo di RLHF un giudice assegna ricompense e si cerca una distribuzione che tenga anche conto della distanza dal riferimento.','Quanto conta β? Confronta il risultato per 0,25 e 4.','π ∝ ρ exp(r / β)','Qui ρ è uniforme. La KL usa logaritmi naturali e si misura in nat.','Se β cresce molto, la politica si avvicina…','Al massimo del premio|*Al riferimento','Una deviazione dal riferimento diventa più costosa. Le preferenze, da sole, non garantiscono la correttezza degli orari.');

lab('dpo','La preferenza relativa',['Probabilità delle 9',5,95,5,75,'%'],v=>{
 const p=v/100,u=Math.log(p/(1-p)),pred=sig(u);
 return [f('Riferimento','Entrambe le risposte hanno probabilità 0,5. La preferenza osservata è per le 9.',bars(hours,[.5,.5],0,'Distribuzione iniziale'),'Rapporto 1'),
 f('Confronta le probabilità','Confronta il logaritmo del rapporto attuale con quello del riferimento. Sottrarre il secondo dà il vantaggio relativo.',
 bars(hours,[p,1-p],0,'Nuovo modello'),'ln('+fmt(p)+' / '+fmt(1-p)+') − ln 1 = '+fmt(u)),
 f('Valuta la scelta','Applica la sigmoide con β = 1. La probabilità di preferenza e quella di produrre le 9 coincidono soltanto in questo caso particolare.',
 flow(['Vantaggio','Preferenza','Costo in bit'],[fmt(u),pct(pred),fmt(bits(pred))],2),'Perdita DPO '+fmt(bits(pred))+' bit')];
},'La DPO usa direttamente i rapporti di probabilità di una coppia di risposte rispetto a un modello di riferimento.','Quando la scelta appare in equilibrio? Sposta il cursore dal 25% al 75%.','u = ln(π₉ / π₁₀) − ln(ρ₉ / ρ₁₀)','La probabilità di preferenza stimata è σ(βu). L’esempio mostra una perdita, senza eseguire un intero fine-tuning.','Con rapporto invariato quanto vale σ(βu)?','0|*0,5|1','Il vantaggio relativo si annulla e la sigmoide di zero vale un mezzo.');

export const archive=[['Lunedì','Chiuso'],['Martedì','Apre alle 9'],['Mercoledì','Apre alle 10']];
export function retrieve(day){return archive.findIndex(([d])=>day.toLowerCase().includes(d.toLowerCase()))}
lab('rag','Recupero delle fonti',['Contesto',['Ricerca del giorno','Senza documento','Documento errato']],i=>{
 const q='Quando apre martedì?',hit=i===0?retrieve(q):i===1?-1:2,p=hit===1?.875:hit===2?.125:.5;
 return [f('Cerca in archivio','Il recupero locale cerca il nome del giorno. Possiamo anche disattivarlo o forzare un documento fuori tema.',
 text(260,34,q,G)+archive.map(([d,s],k)=>text(260,86+51*k,'F'+(k+1)+'   '+d+' · '+s,k===hit?C:T)).join(''),
 hit<0?'Nessun documento':'Documento F'+(hit+1)),
 f('Componi il contesto','La domanda rimane identica. Solo il testo recuperato cambia. Nessun aggiornamento dei pesi.',
 text(260,76,hit<0?'Nessuna fonte':archive[hit].join(' · '),C,23)+text(260,160,q,T,24),hit>=0?'Domanda con un passaggio':'Solo domanda'),
 f('Controlla la fonte','Regola illustrativa. Il numero letto riceve 7/8 della probabilità, altrimenti si usa il 50%. '+['Il giorno è pertinente.','Occorre astenersi in assenza di prova.','Il brano riguarda mercoledì. Rifiuta la citazione.'][i],
 bars(hours,[p,1-p],0,'Stima didattica per martedì'),'Costo della risposta corretta '+fmt(bits(p))+' bit')];
},'Un archivio immaginario della biblioteca Faro permette di distinguere ricerca, uso del testo e controllo dei fatti.','Una fonte autentica basta? Confronta il martedì con un brano sul mercoledì.','Sorpresa = −log₂ Q(9 ∣ domanda, fonte)','La distribuzione è costruita con una regola trasparente per isolare il ruolo del documento.','La fonte F3 dimostra l’apertura alle 10 di martedì?','Sì|*No','Un numero può comparire nel brano ma riferirsi al giorno sbagliato. La verifica riguarda l’intera affermazione.');

export const answers=[
 ['Martedì','Apre alle 9.',1,true,true,true,true],
 ['Martedì','Apre alle 10.',2,true,false,false,true],
 ['Martedì','Apre alle 9.',-1,true,true,false,true],
 ['Martedì','Non ho dati.',-1,true,false,null,false],
 ['Domenica','Apre alle 10.',2,true,null,false,false],
 ['Domenica','Il giorno non è indicato.',-1,true,true,null,true],
 ['Martedì','9 apre alle martedì.',1,false,true,true,true]
];
lab('verifica','Il registro degli errori',['Caso',answers.map(([d,s,k],j)=>(j+1)+' · '+d+' · '+s+(k>=0?' F'+(k+1):''))],i=>{
 const [day,s,k,...flags]=answers[i],criterion=['Leggibilità','Correttezza','Fonte','Decisione'];
 const source=k<0?'Nessuna citazione':'F'+(k+1)+' · '+archive[k].join(' · ');
 return [f('Leggi la risposta','Controlla l’orario di '+day.toLowerCase()+' nel registro della biblioteca prima di giudicare la frase.',
 text(260,55,day,G,24)+text(260,118,s,T,23)+text(260,179,source,C),'Documento sul giorno '+(retrieve(day)>=0?'presente':'assente')),
 ...flags.map((ok,j)=>f(criterion[j],['La frase è comprensibile e ben formata?','La risposta concorda con quanto sappiamo? Per la domenica un orario specifico resta ignoto.','La citazione fornita sostiene proprio questa affermazione? Per un’astensione non richiediamo la citazione di un’ora.','Era opportuno rispondere o astenersi? Verifichiamo la decisione separatamente dal contenuto.'][j],
 row(criterion,j,70)+row(flags.map((v,l)=>l>j?'…':v===null?'n.d.':v?'Sì':'No'),j,155,ok===false?R:G),
 'Errori accertati finora '+flags.slice(0,j+1).filter(x=>x===false).length+' · '+(ok===null?'non determinabile o non applicabile':ok?'criterio superato':'criterio fallito')))];
},'Un esperimento di valutazione su sette risposte distingue la forma, il contenuto, le prove e l’opportunità di rispondere.','Dove nasce l’errore? Confronta i due casi di domenica e la risposta corretta senza citazione.','Registro = [forma, fatti, fonte, decisione]','La sigla n.d. indica che un giudizio è impossibile o non applicabile. Lo distinguiamo da un errore dimostrato.','La domenica manca dal registro. Cosa possiamo affermare?','È chiusa|Apre alle 10|*Mancano i dati','Assenza di un dato e prova di chiusura sono cose diverse. La sorpresa sui token non verifica una fonte.');
