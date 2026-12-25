import {lab} from './registro.js';
import {series,bits,softmax,sum,tokens,run,evaluate,test,vocab} from './decoder.js';
import {w,prompt,at} from './modello.js';
import {G,C,T,M,frame as f,row,bars,grid,flow,fmt,pct,vec,text,tile} from './grafica.js';

const labels=prompt.split(' '),X=[[1,0],[1,1],[0,1],[1,-1]];
const key=([a,b])=>[b,a],value=([a,b])=>[a,2*b],dot=(x,y)=>x[0]*y[0]+x[1]*y[1];
export function attention(x=X,mask=true){
 const raw=x.map(q=>x.map((k,j)=>dot(q,key(k))/Math.SQRT2));
 const weights=raw.map((r,i)=>softmax(r.map((z,j)=>mask&&j>i?-Infinity:z)));
 const result=weights.map(p=>[0,1].map(d=>sum(p.map((a,j)=>a*value(x[j])[d]))));
 return {raw,weights,result};
}
lab('qkv','Query, chiave e valore',['Token di partenza',labels,3],i=>{
 const q=X[i],k=key(q),v=value(q);
 return [f('Seleziona un token','Ogni parola ha due coordinate assegnate a mano. Applica le stesse tre operazioni in ogni posizione.',row(labels,i,67)+row(X.map(vec),i,151),'x = '+vec(q)),
 ...['Query','Chiave','Valore'].map((name,j)=>f(name,['La prima proiezione copia le due componenti.','La seconda scambia le componenti.','La terza raddoppia la seconda coordinata.'][j],
 flow(['Query','Key','Value'],[q,k,v].map((r,z)=>z<=j?vec(r):'…'),j,labels[i]+'   '+vec(q)),name+' = '+vec([q,k,v][j]))),
 f('Consulta le chiavi','Moltiplica la query scelta per ciascuna chiave e somma i prodotti. Qui mostriamo ancora i punteggi non scalati.',
 bars(labels,X.map(x=>dot(q,key(x))),1,'Prodotti scalari',x=>fmt(x)),'Con cane · '+vec(q)+' · '+vec(key(X[1]))+' = '+dot(q,key(X[1])))];
},'Una posizione chiede qualcosa con la query, offre una chiave per essere trovata e un valore da leggere.','Quanto è compatibile vicino con cane? Parti dall’ultima parola e confronta le proiezioni.','q = xWQ, k = xWK, v = xWV','Q e K determinano il peso. V è il contenuto trasmesso. In questo esempio i pesi sono scelti a mano.','Quale vettore viene mediato?','Query|Key|*Value','I prodotti fra query e chiavi regolano la media. I valori forniscono gli addendi.');

lab('attenzione','Una riga di self-attention',['Riga causale',labels,3],i=>{
 const {raw,weights,result}=attention();
 const masked=weights.map((a,r)=>a.map((v,c)=>c>r?null:v));
 return [f('Regola la scala','Ogni riga è una query, ogni colonna una chiave. Dividi i prodotti per la radice di due.',grid(raw,labels,i,'Prodotto diviso per √2'),vec(raw[i])),
 f('Nascondi il futuro','Le colonne a destra della diagonale sono escluse prima della softmax. La massa si ripartisce solo sulle posizioni consentite.',
 grid(masked,labels,i,'Pesi causali'),'Somma della riga = '+fmt(sum(weights[i]))),
 ...[0,1].map(d=>f('Componente '+(d+1),'Per ciascun token moltiplica il peso per la coordinata corrispondente del valore e somma le barre con il loro segno.',
 bars(labels,X.map((x,j)=>weights[i][j]*value(x)[d]),i,'Contributi alla media',x=>fmt(x)),d?'Vettore finale '+vec(result[i])+' · '+result[i].map(x=>fmt(x)).join(' e '):'Prima coordinata '+fmt(result[i][0])))];
},'La self-attention usa una riga di pesi per ciascuna posizione. Una maschera triangolare protegge il futuro.','Qual è la parola più pesante? Cambia riga e osserva anche le colonne escluse.','A = softmax(QKᵀ / √d + maschera)','Ogni uscita è una riga di AV. Uno zero sotto maschera è esatto.','Alla prima posizione causale il peso del primo token vale…','0|*1|1/4','Una sola chiave accessibile riceve tutta la massa. Con più chiavi si normalizza ogni riga separatamente.');

lab('causalita','Il futuro invisibile',['Lettura e modifica',['Libera · scambia','Causale · scambia','Libera · sostituisci','Causale · sostituisci'],3],s=>{
 const mask=s%2===1,swap=s<2;
 const a=attention(X,mask),b=attention(swap?[X[0],X[1],X[3],X[2]]:[...X.slice(0,3),[-2,1]],mask);
 return [a,b].map(({result,weights},j)=>{
   const names=j?(swap?['il','cane','vicino','del']:['il','cane','del','gatto']):labels;
   const delta=Math.hypot(...result[1].map((v,k)=>v-a.result[1][k]));
   return f(j?'Modifica il futuro':'Registra la seconda uscita',j?(swap?'Senza posizioni, permutare insieme chiavi e valori lascia invariata la somma.':'La nuova ultima parola ha vettore (−2, 1). La seconda posizione può usarla solo in modalità libera.'):'Mantieni la query di cane. Il confronto non usa codifiche di posizione.',
    grid(weights.map((r,i)=>r.map((v,l)=>mask&&l>i?null:v)),names,1,mask?'Accesso causale':'Accesso libero'),'Uscita 2 = '+vec(result[1])+' · scarto '+fmt(delta,5));
 });
},'Una previsione corretta può derivare da una fuga di informazione, se il modello legge anche la risposta.','Come controllare la causalità? Prova a scambiare e poi a sostituire i token futuri.','Scarto = norma delle differenze','Confrontiamo il vettore alla posizione due prima e dopo l’intervento.','Quale prova distingue i due casi qui?','Scambiare le ultime parole|*Cambiare l’ultimo vettore','Una permutazione può lasciare intatta la media persino con accesso libero. Una sostituzione è più informativa.');

lab('teste','Spegnere una testa',['Teste attive',['Entrambe','Solo prima','Solo seconda']],i=>{
 const keepHeads=[+(i!==2),+(i!==1)],r=run(w,tokens(prompt),{keepHeads});
 const a=r.blocks[0].att.map((h,j)=>h.at(-1).map(x=>x*keepHeads[j]));
 const totalCost=evaluate(w,test),maskedCost=evaluate(w,test,{keepHeads});
 const pair=softmax(['abbaia','abbaiano'].map(s=>r.logits.at(vocab.indexOf(s)-vocab.length)));
 return [0,1].map(j=>f('Prima lettura · testa '+(j+1),'Ultima posizione del blocco 1. Mostriamo i pesi effettivi dopo l’intervento. Una testa spenta invia un vettore nullo in ciascuno dei due blocchi.',
 bars(['Via',...labels],a[j],1,'Contributi della testa '+(j+1)),'Somma '+sum(a[j]).toFixed(0)+' · 16 coordinate')).concat(
 f('Concatena e proietta','Le due uscite affiancate vengono moltiplicate per la matrice di uscita. Ripeti il calcolo nel secondo blocco. Qui rinormalizziamo su due soli verbi.',
 bars(['abbaia','abbaiano'],pair,0,'Solo i due verbi'),'Costo condizionato '+fmt(bits(pair[0]))+' bit'),
 f('Misura sul test','Misura effettiva del piccolo GPT su tutte le posizioni di quattro frasi di prova, con vocabolario completo. I pesi rimangono fermi.',
 bars(['Entrambe','Selezione'],[totalCost,maskedCost],1,'Bit per token',x=>fmt(x)),'Variazione '+fmt(maskedCost-totalCost)+' bit/token'));
},'Le teste elaborano lo stesso contesto con proiezioni diverse. Usiamo il decoder addestrato nel capitolo seguente.','Quale testa aiuta sul test? Disattivane una e confronta sia il verbo sia il costo complessivo.','Uscita = [testa₁, testa₂] Wₒ','La concatenazione conserva entrambe le rappresentazioni prima della proiezione.','Una testa riceve il 70% su cane. Il verbo ha probabilità 70%?','Sì|*Non si può dedurre','L’attenzione ripartisce il peso fra posizioni. Le probabilità lessicali riguardano il vocabolario dopo le altre trasformazioni.');

lab('blocco','Anatomia del blocco',['Blocco',['Primo','Secondo']],j=>{
 const a=run(w,tokens(prompt)).blocks[j];
 return [['input','Ingresso','Conserva una copia del vettore.'],['n','LayerNorm','Centra e normalizza le 32 coordinate.'],['mix','Attenzione','Concatena e proietta le due teste.'],['mid','Primo residuo','Somma il risultato al vettore iniziale.'],['wide','Espansione','Normalizza di nuovo, espandi a 64 coordinate e applica GELU.'],['ff','Contrazione','Torna da 64 a 32 coordinate.'],['out','Secondo residuo','Aggiungi il vettore salvato dopo il primo residuo.']].map(([key,title,desc])=>{
  const v=at(a[key],key==='wide'?64:32);
  return f(title,desc+' Ultima posizione di «il cane del vicino». Azzurro positivo, ambra negativo. Intensità relativa al massimo di ciascuna mappa.',
   text(260,34,title+' · '+v.length+' coordinate')+tile(v)+text(260,211,'Prime quattro   '+vec(v.slice(0,4)),C,18),'Norma '+fmt(Math.hypot(...v))+' · prima coordinata '+fmt(v[0],5));
 });
},'Qui i numeri provengono dai pesi addestrati. I due collegamenti residui fanno passare direttamente il vettore di partenza.','Dove cambia la dimensione? Segui il vettore nei due rami e verifica le somme sulla prima coordinata.','u = x + Attn(LN(x))','Il secondo sottoblocco applica ancora una normalizzazione, una trasformazione e una somma.','Quale dimensione deve avere il termine aggiunto al residuo di 32 numeri?','16|*32|64','L’addizione è coordinata per coordinata. La proiezione finale riporta l’uscita alla dimensione richiesta.');

lab('famiglie','Tre famiglie di Transformer',['Tipo',['Encoder · BERT','Encoder-decoder · T5','Decoder · GPT']],v=>{
 const names=v===1?['A','B','C','D']:labels;
 const mask=series(4,i=>series(4,j=>(v===0||(v===1&&i<2?j<2:j<=i))?1:null));
 return series(4,i=>f('Posizione '+(i+1),['Un encoder bidirezionale legge anche a destra. Nel compito di ricostruzione il token da trovare è sostituito da una maschera.','A e B rappresentano la sorgente. C e D sono ingressi della risposta sfalsata. Riuniamo in uno schema i permessi di tre attenzioni distinte.','Un decoder causale vede il prefisso incluso il token corrente e predice quello successivo.'][v],
  grid(mask,names,i,'Accessi consentiti',()=> '✓'),'Posizioni leggibili · '+names.filter((_,k)=>mask[i][k]).join(', ')));
},'L’architettura dipende da quale informazione è disponibile durante il compito. La matrice sintetizza gli accessi, senza mostrare i pesi.','Chi vede la fine della sorgente? Confronta la prima riga nelle tre famiglie.','Accesso causale · j ≤ i','Le posizioni successive al token corrente sono escluse nella parte autoregressiva.','T5 può leggere tutta la sorgente durante la generazione?','*Sì|No','L’attenzione incrociata usa l’intero ingresso, mentre il decoder protegge il futuro della risposta.');
