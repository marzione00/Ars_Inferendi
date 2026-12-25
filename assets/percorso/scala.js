import {lab} from './registro.js';
import {series,bits,softmax,sum,tokens,run,evaluate,test,vocab,V,D} from './decoder.js';
import {w,prompt,at,best} from './modello.js';
import {G,C,T,M,frame as f,row,bars,grid,flow,fmt,pct,vec,text,tile,rect,line,dot} from './grafica.js';

export const sizes=[[8,256,4096,1e8],[8,512,4096,1e8],[16,512,4096,1e8],[16,512,32000,1e8],[16,512,32000,1e9],[32,4096,32000,1e11]];
const int=x=>x.toLocaleString('it-IT');
lab('dimensioni','Quanto pesa un modello',['Blocchi · d · lessico · token',sizes.map(a=>a.map(int).join(' · '))],i=>{
 const [l,d,v,p]=sizes[i],m=[v*d,4*l*d*d,8*l*d*d],n=sum(m);
 return [0,1,2].map(j=>f(['Tabella condivisa','Attenzione','Rete interna'][j],['Una riga di d coordinate per ogni voce. La stessa tabella è usata all’uscita.','Quattro matrici quadrate per blocco, per query, chiavi, valori e uscita.','Ogni blocco allarga da d a 4d e poi torna a d. Trascuriamo norme e bias.'][j],
 bars(['Tabella','Attenzione','Rete'],m.map((v,k)=>k<=j?v/2**19:0),j,'Stima dei pesi in MiB · FP16',t=>fmt(t,1)),int(sum(m.slice(0,j+1)))+' parametri stimati')).concat(
 f('Stima del lavoro','Un prodotto e una somma per peso nella lettura e circa il doppio nel ritorno. Il conto non include tutti i costi del contesto o del sistema.',
 flow(['Parametri','Token','FLOP'],[n.toExponential(2),p.toExponential(),(6*n*p).toExponential(2)],2,'Approssimazione · 6NP'),fmt(n/2**19,2)+' MiB di pesi · '+(6*n*p).toExponential(3)+' FLOP'));
},'Il simulatore usa un modello denso con tabella condivisa e rete interna larga quattro volte lo stato. I costi sono stime.','Quale parte cresce più in fretta? Raddoppia la larghezza fra le prime due configurazioni.','N ≈ Vd + 12Ld²','La memoria considera i pesi a 16 bit. Aggiungi a parte attivazioni, gradienti, cache e stato dell’ottimizzatore.','Se d raddoppia, il termine quadratico…','Raddoppia|*Quadruplica|Non cambia','Una matrice quadrata raddoppia su entrambi gli assi. La tabella a vocabolario fisso raddoppia solo in larghezza.');

lab('rope','La posizione con RoPE',['Distanza relativa',0,12,1,3,''],d=>{
 const angle=Math.PI/6,point=t=>[260+80*Math.cos(t*angle),115-80*Math.sin(t*angle)];
 return [0,1,3,6].map(i=>{
  const [x,y]=point(i),[u,v]=point(i+d);
  const a=Math.cos(i*angle)*Math.cos((i+d)*angle)+Math.sin(i*angle)*Math.sin((i+d)*angle);
  return f('Posizioni '+i+' e '+(i+d),'In ambra la query e in azzurro la chiave. Spostiamo entrambe mantenendo la distanza relativa. Se coincidono, i tratti si sovrappongono.',
   '<circle cx="260" cy="115" r="80" fill="none" stroke="'+M+'"/>'+line(162,115,358,115)+line(260,17,260,213)+line(260,115,x,y,G,6)+line(260,115,u,v,C,3)+dot(x,y,G,8)+dot(u,v,C,5)+text(74,114,'Q · '+i*30+'°',G)+text(444,114,'K · '+(i+d)*30+'°',C),
   'Prodotto scalare = cos('+d*30+'°) = '+fmt(a,5));
 });
},'Ruotiamo due vettori inizialmente identici di 30 gradi per posizione. Nel modello completo coppie diverse hanno frequenze diverse.','Quanto conta l’origine? Cambia la distanza e fai avanzare entrambe le frecce.','R(iθ)ᵀ R(jθ) = R((j−i)θ)','Una rotazione comune conserva gli angoli e il prodotto scalare.','Quale distanza rende queste frecce perpendicolari?','1|*3|6','Tre passi di 30 gradi formano un angolo retto. Il prodotto scalare vale zero.');

export function cachedCheck(n){
 const ids=tokens('il cane del vicino abbaia . i gatti del custode miagolano .').slice(0,n+1);
 const cache={};
 run(w,ids.slice(0,n),{cache});
 const next=run(w,ids.slice(n),{cache});
 const full=run(w,ids);
 return {cache,ids,err:Math.max(...at(full.logits,V).map((x,i)=>Math.abs(x-next.logits[i]))),next};
}
lab('cache','Prefill e cache KV',['Lunghezza iniziale',1,12,1,5,' token'],n=>{
 const {ids,next,err}=cachedCheck(n);
 return series(3,j=>f(['Leggi il prefisso','Aggiungi «'+vocab[ids.at(-1)]+'»','Verifica numerica'][j],
 ['Memorizza chiavi e valori per ogni posizione in ogni blocco. La stima assume due byte per coordinata.','Il decoder proietta solo la posizione aggiunta. Risparmia '+n+' proiezioni di chiavi e altrettante di valori per blocco. La nuova query consulta anche le chiavi salvate.','Confrontiamo tutti i 26 logit con un calcolo completo. Usando gli stessi pesi e ordine delle operazioni accettiamo uno scarto massimo di 10⁻⁹.'][j],
 text(260,34,'Memoria per blocco · '+(j?n+1:n)+' posizioni')+
 ['K','V'].map((l,k)=>text(37,103+k*66,l,C)+series(n+Number(j>0),p=>rect(64+33*p,73+66*k,26,44,p===n?G:C,p===n?G:C,.5)).join('')).join(''),
 j<2?'Stima totale FP16 · '+(n+Number(j>0))*256+' byte': 'Scarto massimo '+err.toExponential(2)+' · scelta '+vocab[best(next.next)]));
},'Dopo la prima lettura basta calcolare le nuove chiavi e i nuovi valori. Le vecchie rappresentazioni causali rimangono valide.','La cache cambia la previsione? Varia il prefisso e confronta i logit, poi leggi il conto in byte.','Byte = 2 × L × T × Hₖᵥ × dₖ × byte per numero','Il primo 2 indica chiavi e valori. La memoria è stimata in FP16. Il calcolo effettivo usa numeri JavaScript.','Con la cache si evita di…','Leggere le vecchie chiavi|*Ricalcolare le vecchie proiezioni|Calcolare la nuova query','Il riuso risparmia proiezioni, ma la nuova query deve ancora consultare le posizioni consentite.');

lab('gqa','Condividere chiavi e valori',['Architettura',['MHA · 8','GQA · 2','MQA · 1']],i=>{
 const h=[8,2,1][i],m=2*12*1024*h*64*2;
 const x=(j,n)=>30+460*(j+.5)/n;
 return series(8,t=>f('Query '+(t+1),'Ogni query è assegnata a un gruppo di chiavi e valori. Evidenziamo le teste consultate finora. La condivisione non elimina query.',
 text(260,27,'8 teste query')+series(8,j=>line(x(j,8),70,x(Math.floor(j*h/8),h),152,j<=t?G:M,j===t?4:1.6)+dot(x(j,8),65,j<=t?G:M,11)).join('')+
 series(h,j=>rect(x(j,h)-18,151,36,26,C)+text(x(j,h),170,'KV',C,16)).join('')+text(260,211,h+' gruppi · '+8/h+' query per gruppo',C),
 'Cache stimata '+m/2**20+' MiB · '+int(m/2)+' numeri'));
},'Usiamo 12 blocchi, 1.024 token e 64 coordinate per testa in FP16. Cambia soltanto il numero di raccolte KV.','Quanta memoria resta? Passa da otto a due gruppi e poi a uno.','Spazio KV proporzionale a Hₖᵥ','Il confronto è strutturale. Non misura la qualità delle risposte.','Da MHA a GQA con due gruppi, la memoria diventa…','La metà|*Un quarto|Un ottavo','Due raccolte al posto di otto usano un quarto dello spazio. La qualità dipende anche dai pesi appresi.');

lab('esperti','Il router degli esperti',['Selezione',['Top 1','Top 2']],m=>{
 const n=m+1,load=[0,0,0],scores=[[3,1,0],[2,1,0],[1,2,0],[3,0,1],[2,1,0],[1,0,3]];
 return scores.map((s,i)=>{
  const which=[0,1,2].sort((a,b)=>s[b]-s[a]).slice(0,n);which.forEach(j=>load[j]++);
  const mix=softmax(which.map(j=>s[j]));
  return f('Token '+(i+1)+' · '+['il','cane','del','vicino','abbaia','.'][i],
  'Punteggi didattici '+vec(s)+'. Il router seleziona '+which.map(j=>'E'+(j+1)).join(' e ')+' e normalizza fra i selezionati. Pesi '+vec(mix)+'.',
  bars(['E1','E2','E3'],load,which[0],'Token ricevuti fino a qui',v=>v),'4 M totali · '+(n+1)+' M attivi per token');
 });
},'Tre esperti da un milione di parametri ciascuno condividono un altro milione. I punteggi sono esempi fissati a mano.','Il carico si distribuisce in modo uniforme? Segui sei token e confronta i conteggi finali.','Attivi = condivisi + k × dimensione di un esperto','Trascuriamo il costo del router. Uno stesso esperto può essere chiamato da molti token.','Con top 2 quanti milioni sono attivi per token?','2|*3|4','Ai due esperti selezionati si aggiunge la parte condivisa. Tutti gli esperti richiedono comunque memoria.');

export function quantize(u,b){
 const max=2**(b-1)-1,scale=Math.max(...u.map(Math.abs))/max||1;
 const codes=u.map(x=>Math.round(x/scale));
 return {scale,codes,values:codes.map(x=>x*scale),bytes:4+Math.ceil(u.length*b/8)};
}
lab('quantizzazione','Pesi a pochi bit',['Precisione',['8 bit','4 bit','2 bit'],1],i=>{
 const b=[8,4,2][i],a=quantize(w.U,b),base=evaluate(w,test),loss=evaluate({...w,U:a.values},test);
 return [w.U,a.codes,a.values].map((x,j)=>f(['Pesi originali','Interi','Ricostruzione'][j],
 'Prime 32 celle della proiezione finale, con colori normalizzati nella singola tavola. Il calcolo considera tutti gli 832 pesi. Scala unica '+fmt(a.scale,6)+'.',
 text(260,30,['Float32','Codici a '+b+' bit','Valori ricostruiti'][j])+tile(x.slice(0,32))+text(260,209,vec(x.slice(0,5)),C),'Prima cella '+fmt(x[0],6)+' · '+(j?a.bytes:w.U.length*4)+' byte teorici')).concat(
 f('Misura sul test','Si sostituisce solo U. Quattro byte sono riservati alla scala. Il browser simula la griglia e usa aritmetica in virgola mobile.',
 bars(['Originale','Ridotta'],[base,loss],1,'Bit per token sul test',x=>fmt(x,4)),'Variazione '+fmt(loss-base,5)+' bit/token'));
},'La proiezione del piccolo GPT viene arrotondata a una griglia simmetrica. Una singola scala converte gli interi in pesi.','Meno bit di memoria significano meno sorpresa? Cambia precisione e ricalcola il costo del testo.','Scala = max |w| / (2^(b−1) − 1)','La memoria teorica include una scala FP32. Nessun risparmio di tempo è implicito nella simulazione.','Quanti livelli usiamo a 2 bit su una griglia simmetrica con zero?','2|*3|4','Usiamo −1, 0, 1. Il quarto codice resta inutilizzato. La perdita sui dati misura un effetto diverso dal risparmio di memoria.');
