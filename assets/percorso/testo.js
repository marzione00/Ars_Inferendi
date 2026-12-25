import {lab} from './registro.js';
import {series,bits,sum} from './decoder.js';
import {G,C,T,frame as f,row,bars,flow,fmt,pct,vec,text,rect} from './grafica.js';

export const corpus=['il cane del vicino abbaia','i cani del vicino abbaiano','il cane del vicino dorme','i cani del vicino dormono'].map(s=>s.split(' '));
const verbs=corpus.map(a=>a.at(-1)),tail=corpus[0].slice(0,4);
export function count(docs,ctx,target){
  const next=docs.flatMap(a=>a.filter((_,i)=>i>=ctx.length&&ctx.every((x,j)=>a[i-ctx.length+j]===x)));
  return [next.filter(x=>x===target).length,next.length];
}
const counts=a=>a.map(x=>fmt(x,2)).join(' · ');
lab('ngrammi','Contare i seguiti',['Parole di contesto',0,3,1,2,''],n=>{
  const ctx=tail.slice(4-n);
  return series(5,i=>{
    const docs=corpus.slice(0,i),nums=verbs.map(t=>count(docs,ctx,t)[0]),total=count(docs,ctx,'abbaia')[1];
    const p=nums.map(x=>total?x/total:0);
    return f(i?'Frase '+i+' di 4':'Fissa la finestra',i?docs.at(-1).join(' ')+'. '+(n===0?'Contiamo tutte le parole. Il grafico mostra solo i quattro verbi.':n===3?'Solo i seguiti dello stesso soggetto entrano nel conteggio.':'Il soggetto è fuori dal contesto.'):
      'Contiamo i seguiti esatti all’interno di ogni frase. Le parole in azzurro costituiscono la memoria del modello.',
      i?bars(verbs,p,0,ctx.join(' ')||'Nessun contesto'):row(tail,series(n,j=>4-n+j),90)+text(260,169,'Quale verbo segue?',G,24),
      total?'P(abbaia) = '+nums[0]+' / '+total+' = '+pct(p[0]):'Nessuna osservazione');
  });
},'Il predittore cerca nel corpus le ultime parole lette e conta i loro seguiti. Le frasi di prova hanno lo stesso finale «del vicino».','Quante parole servono per distinguere cane da cani? Confronta le ultime barre usando due e tre parole.','Q(w ∣ c) = N(c,w) / N(c)','N conta le occorrenze. Un trigramma usa due parole per prevedere la terza.','Quale contesto conserva il soggetto?','vicino|del vicino|*cane del vicino','Con due parole restano uguali tutti i contesti. Con tre cambia la distribuzione, anche se il modello non conosce la grammatica.');

lab('smoothing','La parola mai vista',['Conteggio virtuale α',0,2,.25,1,''],a=>[0,a,a].map((k,i)=>{
  const c=[1,1,1,1,0].map(x=>x+k),z=sum(c);
  return f(['Quattro osservazioni','Aggiungi α a tutti','Normalizza'][i],['Dopo del vicino ciascun verbo osservato compare una volta. Corre manca.','La stessa quantità di massa va a ognuno dei cinque esiti, anche a quelli già visti.','Dividi per la somma. Salvare un evento raro costa probabilità agli altri.'][i],
    bars([...verbs,'corre'],i===2?c.map(x=>x/z):c,4,i===2?'Probabilità':'Conteggi',i===2?pct:x=>fmt(x)),
    i===2?'P(corre) = '+pct(k/z)+' · '+fmt(bits(k/z))+' bit':'Totale '+z+' · '+counts(c));
}),'Il vocabolario della prova ammette cinque verbi. L’assenza di «corre» in quattro frasi non dimostra che sia impossibile.','Quanto costa una sorpresa impossibile? Porta α a zero e poi a uno. Guarda anche gli altri verbi.','Q = (N + α) / (totale + 5α)','Il denominatore cambia insieme ai conteggi. La probabilità totale deve restare uno.','Con α = 1 quanto vale Q(corre)?','1/4|*1/9|1/5','Quattro osservazioni e cinque unità virtuali fanno nove. Una sola è assegnata a corre.');

export function merge(tokens){
  const pairs=new Map();
  for(let i=1;i<tokens.length;i++){
    const s=JSON.stringify(tokens.slice(i-1,i+1));pairs.set(s,(pairs.get(s)||0)+1);
  }
  const [key,n]=[...pairs].sort((a,b)=>b[1]-a[1])[0],pair=JSON.parse(key),out=[];
  for(let i=0;i<tokens.length;i++){
    if(tokens[i]===pair[0]&&tokens[i+1]===pair[1]){out.push(pair.join(''));i++}
    else out.push(tokens[i]);
  }
  return {pair,n,out};
}
lab('bpe','Dentro un token',['Numero di fusioni',0,5,1,3,''],n=>{
  const src='cane cani cane',display=s=>s.replaceAll(' ','␣');
  let a=[...src],events=[f('Stessa frase','Il simbolo ␣ conserva lo spazio tra le parole.',row(['cane','cani','cane'],[],70)+row(a.map(display),[],154),'3 parole · '+a.length+' caratteri')];
  for(let i=0;i<n;i++){
    const {pair,out,n:freq}=merge(a);
    events.push(f('Fusione '+(i+1),'Conta le coppie adiacenti, scegli la prima tra quelle più frequenti e unisci le occorrenze senza sovrapporle.',
      row(a.map(display),a.flatMap((v,j)=>v===pair[0]&&a[j+1]===pair[1]?[j,j+1]:[]),49)+text(260,120,pair.map(display).join(' + ')+'   × '+freq,G,24)+row(out.map(display),out.flatMap((t,j)=>t===pair.join('')?[j]:[]),180,G),
      out.length+' token · '+display(pair.join(''))+' entra nel lessico'));a=out;
  }
  events.push(f('Ricostruisci','Ricongiungi i simboli mantenendo gli spazi. La sequenza originale è intatta.',row(a.map(display),[],65)+text(260,162,a.join(''),C,28),a.join('')===src?'Testo identico · '+a.length+' token':'Differenza'));
  return events;
},'Le unità di un modello possono essere frammenti di parola. Questa versione di BPE parte dai caratteri e consente fusioni anche sugli spazi.','Quanto si accorcia la lista? Aumenta il numero di fusioni, poi ricostruisci la frase.','(a, b) diventa ab','La segmentazione si apprende sui dati di addestramento. Per testi nuovi si applicano le fusioni apprese nello stesso ordine.','Prima fusione, a parità da sinistra?','an|ne|*ca','Le coppie ca e an compaiono tre volte. Ca è la prima incontrata. Una lista più corta può richiedere più bit per identificativo.');

lab('matrici','Scegliere una riga',['Parola',['cane','cani','vicino']],s=>{
 const m=[[1,0],[1,1],[0,1]],a=m.map((_,j)=>Number(j===s));
 return series(4,i=>{
  const v=[0,1].map(k=>sum(a.slice(0,i).map((b,j)=>b*m[j][k])));
  return f(i?'Aggiungi la riga '+i:'Accendi un solo indice',i?'Moltiplica la riga per il selettore a sinistra. Aggiungi il risultato alle due coordinate accumulate.':'Uno solo dei tre coefficienti vale uno.',
    m.map((r,j)=>text(90,60+j*55,['cane','cani','vicino'][j],j===s?C:T)+text(230,60+j*55,a[j]+'  ×  '+vec(r),i===j+1?G:T,22)).join('')+rect(330,76,151,64,C)+text(405,116,vec(v),C,26),'Somma parziale '+vec(v));
 });
},'Il vettore one-hot è un selettore. Una matrice contiene una rappresentazione per ogni parola.','Quale riga sopravvive? Seleziona cani e procedi una riga alla volta.','eᵢ E = Eᵢ','Il prodotto di una riga di tre numeri per una matrice 3 × 2 produce due numeri.','Quante componenti restituisce questa tabella?','1|*2|3','Le righe contano le parole e le colonne contano le caratteristiche. In una rete questi valori si possono imparare.');

lab('duplicati','Documenti mai visti',['Addestramento',['Separato','Con duplicato']],i=>{
 const docs=corpus.slice(i?0:1),[a,b]=count(docs,['del','vicino'],'abbaia'),p=(a+1)/(b+10);
 const chart=bars(['Separato','Duplicato'],[bits(1/13),bits(2/14)],i,'Costo di abbaia in bit',x=>fmt(x));
 return [f('Separa i documenti','La prima frase è il test. Il lessico di dieci parole è fissato a priori per entrambe le condizioni.',row(['Test','Doc. 2','Doc. 3','Doc. 4'],0,66)+row(['Doc. 1','Doc. 2','Doc. 3','Doc. 4'],i?[0,1,2,3]:[1,2,3],158,G),'Training · '+docs.length+' documenti'),
 f('Conta i seguiti','Dopo del vicino contiamo quante volte compare abbaia. Usiamo un conteggio virtuale per parola.',flow(['Occorrenze','Contesto','Probabilità'],[a,b,pct(p)],2),'Q = '+(a+1)+' / '+(b+10)),
 f('Confronta il costo','Con il duplicato il verbo sembra più facile perché era già stato visto. Una stima onesta richiede documenti indipendenti.',chart,fmt(bits(p))+' bit per il verbo')];
},'Una frase di controllo finita nel training può far apparire il predittore migliore. Qui misuriamo un solo verbo mantenendo fisso il lessico.','Quanto vale aver già visto la risposta? Riporta dentro il primo documento e confronta i bit.','L = −log₂ Q(abbaia ∣ del vicino)','Il test dovrebbe misurare la capacità di prevedere nuovi dati.','Quale confronto è contaminato?','Separato|*Con duplicato','Un vantaggio sul documento duplicato non prova che il beneficio si ripeta su un altro testo.');

lab('perplessita','Bit e perplessità',['Modello',['Unigramma','Trigramma'],1],m=>{
 const doc=corpus[0],bytes=new TextEncoder().encode(doc.join(' ')).length;let z=0;
 const out=doc.map((w,i)=>{
  const [a,b]=count(corpus,doc.slice(Math.max(0,i-2*m),i),w),p=(a+1)/(b+10);z+=bits(p);
  return f('Leggi «'+w+'»','Usa solo ciò che precede questa posizione nella frase. Il modello è stimato sulle quattro righe, compresa questa.',
   row(doc,i,53)+'<g transform="translate(0 39)">'+flow(['Conteggio','Probabilità','Sorpresa'],[(a+1)+' / '+(b+10),pct(p),fmt(bits(p))],2)+'</g>','Costo cumulato '+fmt(z)+' bit');
 });
 out.push(f('Cambia unità','Usa lo stesso testo e gli stessi confini. Non contiamo un token finale. Un carattere accentato può usare più byte.',flow(['Bit / token','Perplessità','Bit / byte'],[fmt(z/5),fmt(2**(z/5)),fmt(z/bytes)],2,'5 parole · '+bytes+' byte'),fmt(z)+' bit · '+fmt(z/bytes)+' bit/byte'));
 return out;
},'La perplessità trasforma un costo medio in un numero equivalente di alternative equiprobabili. Il corpus qui serve per fare i conti a mano.','Quanto conviene leggere il contesto? Confronta i totali dei due predittori.','PPL = 2 elevato ai bit medi per token','Somma le sorprese prima di dividere. Tokenizzatori diversi richiedono un denominatore comune, per esempio i byte originali.','Con 3 bit medi la perplessità vale…','3|6|*8','Tre decisioni binarie distinguono otto alternative. Confronta sempre lo stesso testo con gli stessi confini.');
