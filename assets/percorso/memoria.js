import {lab} from './registro.js';
import {series,bits,softmax,logistic as sig,sum} from './decoder.js';
import {C,G,frame as f,row,bars,graph,flow,fmt,pct,vec,text} from './grafica.js';

const read=h=>sig(3*h);
const cost=h=>fmt(bits(read(h)))+' bit';
lab('rnn','La rete ricorrente',['Passi dopo il soggetto',1,12,1,4,''],n=>{
 const states=[1];for(let i=0;i<n;i++)states.push(Math.tanh(.8*states[i]));
 const plots=[states.map(h=>bits(read(h))),states.map((_,i)=>i>=2?1:0),states.map((_,i)=>bits(read(.9*Math.tanh(.95**i))))];
 return states.map((h,i)=>f(i?'Passaggio '+i:'Leggi cani',
 'Costo del plurale. La finestra ideale ricorda il soggetto per due posti, poi torna al 50%. La LSTM usa le porte del laboratorio 29. Il singolare inverte il segno di h.',
 graph(plots,['RNN','Finestra','LSTM'],i,'Bit sul verbo · distanza '+i),'h = '+fmt(h)+' · plurale '+pct(read(h))+' · '+cost(h)+' · plurale con stato opposto '+pct(read(-h))));
},'Ogni lettura trasforma una memoria numerica. Nell’esempio «cani» vale +1 e tutte le parole successive portano ingresso zero.','Cosa resta del soggetto? Allunga il tratto neutro e confronta le tre curve.','h′ = tanh(0,8h + x)','Applichiamo gli stessi pesi a ogni posizione. La curva riporta la sorpresa di un verbo plurale.','Con più parole neutre quale peso cambia?','Il primo|L’ultimo|*Nessuno','La rete riutilizza lo stesso parametro nel tempo. Lo stato cambia a ogni parola.');

lab('bptt','Gradiente nel tempo',['Derivata locale',['0,6','1,6','1,6 con limite']],i=>{
 const a=i?1.6:.6,g=series(7,t=>a**t);
 return series(i===2?8:7,t=>{
  const j=Math.min(t,6),v=t===7?1:g[j];
  return f(t===7?'Limita il risultato':'Ritorno di '+j+' passi',t===7?'Il segnale grezzo resta registrato. Per la correzione lo riportiamo alla norma massima di uno.':'In questa catena lineare ogni passaggio moltiplica la sensibilità in arrivo per lo stesso fattore.',
   graph([g],['Gradiente grezzo'],j,'Dal verbo verso il soggetto'),fmt(a)+'^'+j+' = '+fmt(g[j],5)+' · valore usato '+fmt(v,5));
 });
},'Il segnale dall’uscita attraversa la catena al contrario. Un fattore appena sopra o sotto uno può avere un effetto notevole.','Quale segnale torna al primo passo? Confronta il prodotto dopo sei fattori e la correzione limitata.','g iniziale = g finale × a⁶','Qui si segue la derivata rispetto allo stato iniziale. Il limite viene applicato alla fine.','Con a = 0,6 quanto rimane dopo sei passi?','60%|*Circa 5%|0%','Il prodotto vale 0,046656. Limitare i gradienti grandi non ripristina quelli piccoli.');

lab('lstm','Le porte della LSTM',['Politica',['Conserva','Dimentica','Chiudi uscita','Indizio opposto']],v=>{
 let c=1;
 return series(5,t=>{
  const forget=v===1?0:.95,o=v===2?0:.9,i=v===3&&t===2?1:0,old=c;
  if(t)c=forget*old-i;
  const h=o*Math.tanh(c);
  return f(t?'Aggiorna la cella · '+t:'Memoria iniziale',t?'La memoria moltiplicata per f riceve il contributo i × g. Il distrattore scrive −1 solo al passo due.':'Il soggetto è plurale. Distingui la memoria c dal valore h esposto alla lettura.',
   flow(['Conserva f','Aggiungi i·g','Esponi o'],[fmt(forget),-i,fmt(o)],t?2:0,'c = '+fmt(c)+'    h = '+fmt(h)),'P(plurale) = '+pct(read(h))+' · '+cost(h));
 });
},'Un percorso conserva la memoria e un altro decide quanto mostrarne. I valori delle porte sono fissati a mano.','Chiudere l’uscita cancella il ricordo? Confronta c e h nelle diverse modalità.','c′ = f c + i g   ·   h′ = o tanh(c′)','La porta di uscita agisce su h. Con o = 0 il lettore vede zero e assegna metà a ciascun verbo.','Con f = 1 e i = 0, la memoria…','*Resta invariata|Si dimezza|Scompare','Una via diretta consente di conservare un valore per molti passi. Una porta chiusa può comunque impedirne la lettura.');

lab('gru','Una memoria con due porte',['Impostazione',['z = 0,8 e r = 0,5','r = 0','z = 0']],i=>{
 let h=1;
 return series(5,t=>{
   const z=i===2?0:.8,r=i===1?0:.5,u=Math.tanh(r*h),old=h;
   if(t)h=z*h+(1-z)*u;
   return f(t?'Mescola al passo '+t:'Un solo stato','Per una coordinata di ingresso e una di stato, con un bias per trasformazione, contiamo 9 parametri GRU contro 12 LSTM. Confrontiamo i costi sullo stesso plurale.',
   flow(['Precedente','Proposta','Stato'],[fmt(old),t?fmt(u):'—',fmt(h)],t?2:0,'z = '+fmt(z)+'    r = '+fmt(r)),
   'GRU '+cost(h)+' · LSTM di base '+cost(.9*Math.tanh(.95**t)));
 });
},'La GRU usa lo stesso vettore come memoria e come uscita. Il reset agisce sulla proposta.','Quale via conserva il vecchio valore? Confronta la prima transizione mettendo a zero una porta alla volta.','h′ = zh + (1−z) tanh(rh)','Secondo la convenzione scelta, z è la frazione di stato che passa direttamente.','Con r = 0 e z = 0,8, da +1 si arriva a…','0|*0,8|1','Il reset azzera la proposta ma lascia disponibile la via diretta.');

lab('encoder','Encoder e decoder',['Espressione',['Cane nero','Cane bianco','Cane nero · senza colore','Cane bianco · senza colore']],v=>{
 const en=v%2?'white':'black',it=v%2?'bianco':'nero',has=v<2;
 const mid=has?vec([1,v%2?1:-1]):'[1]';
 return series(4,j=>f(['Leggi il nome','Codifica il colore','Genera l’aggettivo','Recupera il nome'][j],
 ['Usiamo un dizionario minimo. Il primo numero identifica il cane.','La seconda coordinata conserva il colore solo quando lo spazio lo consente.','Il decoder legge prima il colore. Se manca, le due alternative sono equiprobabili.','Conservare il nome è sufficiente per produrre dog.'][j],
 flow(['Lettura','Stato','Scrittura'],['cane'+(j?' '+it:''),j?mid:'[1]',j<2?'…':(has?en:'?')+(j===3?' dog':'')],Math.min(2,j)),'Costo del colore '+(has?'0 bit':'1 bit')));
},'Per tradurre due parole con ordine invertito, un piccolo encoder simbolico riassume nome e colore. Il decoder rilegge l’appunto in ordine diverso.','Quale informazione scompare? Prova entrambi i colori con lo stato ridotto.','P(colore ∣ solo nome) = 1/2','Supponiamo che i due colori siano ugualmente frequenti.','Con il solo nome i due ingressi…','*Coincidono nello stato|Restano distinti|Cambiano lingua','Se due frasi generano lo stesso riassunto, un decoder che legge soltanto quello non può distinguerle.');

lab('additiva','Attenzione additiva',['Memoria',['Tre indizi','Senza soggetto']],i=>{
 const k=[1,0,-1].slice(i),labels=['cani','del','vicino'].slice(i);
 const scores=k.map(x=>Math.tanh(x)),p=softmax(scores),weighted=k.map((x,j)=>x*p[j]),h=sum(weighted);
 return [scores,p,weighted].map((v,j)=>f(['Confronto','Normalizzazione','Media dei valori'][j],
 ['Con richiesta zero, pesi unitari e chiavi uguali ai valori, il punteggio è la tangente iperbolica della chiave.','Dividi la massa disponibile fra le posizioni rimaste. La somma dei pesi è uno.','Somma i contributi e applica la lettura logistica al triplo del risultato.'][j],
 bars(labels,v,0,['Punteggio','Peso','Peso × valore'][j],j===1?pct:x=>fmt(x)),
 j<2?vec(v):'h = '+fmt(h)+' · plurale '+pct(read(h))+' · '+cost(h)));
},'L’attenzione permette al decoder di scegliere quanto usare di ogni appunto, incluso un nome che suggerisce il numero sbagliato.','Cosa accade senza il soggetto? Toglilo e osserva anche il peso di vicino.','eᵢ = vᵀ tanh(Wq + Ukᵢ)','Nel caso scalare i tre pesi sono uno. La softmax normalizza prima di combinare i valori.','I pesi di attenzione sommano a…','0|*1|Numero di parole','Una nuova normalizzazione redistribuisce la massa fra le posizioni rimaste. Un peso di attenzione non è la probabilità di un verbo.');
