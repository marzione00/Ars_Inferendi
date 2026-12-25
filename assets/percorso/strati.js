import {lab} from './registro.js';
import {series,bits,softmax,logistic as sig,sum} from './decoder.js';
import {G,C,T,R,M,frame as f,row,bars,flow,fmt,pct,vec,text,line,dot} from './grafica.js';

lab('derivata','Controllare il gradiente',['Distanza ε',.05,1,.05,.5,''],e=>{
 const loss=w=>(w-3)**2/2,x=w=>47+w*112,y=w=>189-36*loss(w),a=1-e,b=1+e;
 const chart=line(47,189,495,189)+series(80,j=>line(x(j/20),y(j/20),x((j+1)/20),y((j+1)/20),C,3)).join('')+text(320,35,'L(w) = (w − 3)² / 2')+text(x(3),214,'3');
 return [a,b,1].map((w,i)=>f(['Prova a sinistra','Prova a destra','Confronta le pendenze'][i],
  i<2?'Misura la perdita senza aggiornare w. Il punto azzurro indica il minimo.':'La secante ha la stessa inclinazione della tangente in 1. Per una parabola la differenza centrata è esatta in aritmetica reale.',
  chart+dot(x(3),y(3),C)+(i===2?line(x(a),y(a),x(b),y(b),G,4):'')+[a,b,1].slice(0,i+1).map(z=>dot(x(z),y(z),G)).join(''),
  i<2?'L('+fmt(w)+') = '+fmt(loss(w),5):'ΔL / (2ε) = '+fmt((loss(b)-loss(a))/(2*e))+' · L′(1) = −2'));
},'Il gradiente calcolato da una rete si verifica con due copie quasi identiche del peso. Qui si parte da w = 1.','Di quanto varia la perdita? Accorcia la distanza fra i due punti.','L′(w) ≈ [L(w+ε) − L(w−ε)] / (2ε)','La distanza è doppia perché le due prove sono ai lati opposti del valore iniziale.','Con derivata negativa, un piccolo aumento di w…','*Riduce L|Aumenta L|Lascia L invariata','La derivata indica la variazione locale. Un passo molto grande può superare il minimo.');

const pairs=[[0,0],[0,1],[1,0],[1,1]],relu=x=>Math.max(0,x);
lab('xor','Il limite di una retta',['Regola',['Almeno uno','Entrambi','Due ReLU']],v=>{
 let errors=0;
 return pairs.map(([x,y],i)=>{
  const pred=v===2?relu(x-y)+relu(y-x):Number(x+y>=v+1),target=x^y;
  errors+=Number(pred!==target);
  const pts=pairs.map(([a,b],j)=>dot(69+146*a,186-146*b,a!==b?C:G,j===i?15:8)).join('');
  return f('Scheda '+(i+1),'I punti azzurri richiedono 1, gli ambra 0. '+(v===2?'I due confronti accendono i lati opposti della diagonale.':'La linea divide le previsioni zero e uno.'),
   line(69,186,215,186)+line(69,186,69,40)+(v===0?line(46,136,137,227):v===1?line(142,40,215,113):line(69,186,215,40,M))+pts+
   text(376,59,'Ingresso '+vec([x,y]))+text(376,119,'Previsione '+pred,pred===target?C:R,24)+text(376,177,'Bersaglio '+target),'Errori finora '+errors+' / '+(i+1));
 });
},'Due interruttori accendono la lampada solo se sono diversi. Questa è la funzione XOR.','Una soglia basta? Percorri i quattro angoli e cambia la regola.','XOR = ReLU(x−y) + ReLU(y−x)','Una ReLU conserva i valori positivi e azzera quelli negativi.','Quale coppia deve dare zero?','0 e 1|*1 e 1|1 e 0','Le due differenze positive calcolano il valore assoluto della differenza. Una sola retta non separa le diagonali.');

lab('mlp','Dentro una rete multistrato',['Scheda e attivazione',[...pairs,...pairs].map(([x,y],i)=>x+' · '+y+(i<4?' con ReLU':' senza ReLU')),1],i=>{
 const [x,y]=pairs[i%4],raw=[x-y,y-x],h=i<4?raw.map(relu):raw;
 const values=[vec([x,y]),vec(raw),vec(h),sum(h)];
 return ['Ingresso','Matrice dei pesi',i<4?'Rettificazione':'Passaggio lineare','Lettura'].map((name,j)=>f(name,
  ['Due comandi binari formano il vettore iniziale.','Usa le righe (1, −1) e (−1, 1). Qui i termini costanti valgono zero.',i<4?'Elimina i contributi negativi.':'Conserva anche i contributi negativi.','I due pesi finali valgono uno. Somma i valori nascosti.'][j],
  flow(['x, y','Wx',i<4?'ReLU':'Identità','Somma'],values.map((z,k)=>k>j?'?':z),j,'2 ingressi · 2 neuroni · 1 uscita'),'Valore corrente '+values[j]));
},'Uno strato crea due coordinate. Il successivo decide come combinarle.','Che cosa accade spegnendo le attivazioni? Ripeti la stessa scheda nelle due modalità.','y = W₂ ReLU(W₁x + b₁) + b₂','Comporre mappe affini senza attivazioni produce ancora una mappa affine.','Senza ReLU, quanto vale la somma?','*Sempre 0|Sempre 1|Dipende da x','Le due differenze si annullano. La non linearità consente di distinguere gli angoli dello XOR.');

lab('softmax','Softmax e sorpresa',['Punteggio di abbaia',-4,4,.1,1,''],z=>{
 const logits=[z,0,0],weights=logits.map(Math.exp),p=softmax(logits),names=['abbaia','abbaiano','dorme'];
 return [logits,weights,p].map((a,i)=>f(['Punteggi','Esponenziali','Distribuzione'][i],['I punteggi non hanno vincoli di somma o segno.','Trasforma ogni numero in un peso strettamente positivo.','Dividi tutti i pesi per il loro totale. La sorpresa si calcola sul verbo osservato.'][i],
 bars(names,a,0,['Logit','Pesi','Probabilità'][i],i===2?pct:x=>fmt(x)),
 [vec(logits),'Somma '+fmt(sum(weights)),'Abbaia costa '+fmt(bits(p[0]))+' bit'][i]));
},'Tre candidati competono per il posto dopo «il cane del vicino». La softmax li rende confrontabili come probabilità.','Quanto costa abbaia? Sposta il punteggio da zero a due e osserva anche le altre barre.','pᵢ = exp(zᵢ) / Σ exp(zⱼ)','Tutti i termini condividono il denominatore.','Se i logit sono 0, 0, 0, quanto vale ogni probabilità?','0|*1/3|1','A punteggi uguali corrispondono probabilità uguali. Una previsione uniforme su tre esiti costa log₂ 3 bit.');

lab('ottimizzatori','Dal gradiente al passo',['Aggiornamento',['SGD · un sì','SGD · gruppo','Adam · gruppo']],i=>{
 const target=i?.75:1,g=(.5-target)/Math.LN2,w=-.2*g/(i===2?Math.abs(g)+1e-8:1),q=sig(w);
 return [f('Leggi i bersagli','Il modello parte da w = 0. Il gruppo di valutazione resta lo stesso.',row(['Sì','Sì','Sì','No'],i?[0,1,2,3]:[0],110),'q = 0,5 · costo medio 1 bit'),
 f('Torna al peso','Deriva rispetto al logit. Il divisore ln 2 converte la perdita in bit.',flow(['q iniziale','Media y','Gradiente'],[.5,fmt(target),fmt(g,4)],2),'g = (0,5 − '+fmt(target)+') / ln 2'),
 f('Correggi',i===2?'Al primo passo Adam usa g e g² corretti per l’avvio. Il denominatore è |g| + 10⁻⁸.':'Sottrai 0,2 volte il gradiente. Poi misura di nuovo la perdita sui quattro casi.',bars(['Prima','Dopo'],[.5,q],1,'Probabilità di sì'),'w = '+fmt(w,4)+' · '+fmt(.75*bits(q)+.25*bits(1-q))+' bit/esempio')];
},'Il gradiente riassume gli errori degli esempi selezionati. L’ottimizzatore usa quel numero per cambiare il peso.','Che differenza fa vedere quattro esempi? Confronta la probabilità dopo il primo passo.','SGD · w′ = w − ηg','Adam normalizza la correzione con una stima della sua scala. Usiamo η = 0,2.','Con tre sì e un no, la media è…','1|0,5|*0,75','A q = 0,5 il gradiente medio ha modulo dimezzato rispetto al primo sì. Un esempio può indicare una direzione poco rappresentativa.');

lab('vettori','Embedding e Word2Vec',['Parola da interrogare',['cane','cani','gatto']],idx=>{
 let words=[[.2,.1],[-.2,.1],[.1,-.1]],out=[[.3,.1],[-.3,-.1]];
 const names=['cane','cani','gatto'];
 return series(11,step=>{
  const red=words.map(x=>softmax(out.map(w=>w[0]*x[0]+w[1]*x[1])));
  const z=words[idx],dist=words.map((a,i)=>i===idx?Infinity:Math.hypot(a[0]-z[0],a[1]-z[1]));
  const state=f('Aggiornamenti · '+step,'Tre coppie di addestramento. Cane e cani sono associati ad abbaia, gatto a miagola. Correggiamo sia gli ingressi sia i vettori di uscita.',
   bars(names,red.map(x=>x[0]),idx,'Probabilità di abbaia'),
   names[idx]+' '+vec(z)+' · vicino più prossimo '+names[dist.indexOf(Math.min(...dist))]+' · costo '+fmt(bits(red[idx][idx===2?1:0]))+' bit');
  const err=red.map((p,i)=>p[0]-Number(i!==2)),rate=.75/3;
  const next=words.map((a,i)=>a.map((v,k)=>v-rate*err[i]*(out[0][k]-out[1][k])));
  out=out.map((w,j)=>w.map((v,k)=>v-rate*(j?-1:1)*sum(err.map((e,i)=>e*words[i][k]))));
  words=next;return state;
 });
},'In questa miniatura di skip-gram ogni parola deve prevedere un contesto. La softmax considera entrambi i suoni.','Quali vettori si avvicinano? Guarda le coordinate e la probabilità prima e dopo dieci aggiornamenti.','zⱼ = v(parola) · u(contesto j)','Usiamo il gradiente medio della perdita in logaritmi naturali con passo 0,75 e riportiamo il costo in bit.','Cosa guidano i due suoni osservati?','L’ordine alfabetico|*I vettori appresi|La lunghezza','Gli impieghi condivisi possono avvicinare i vettori. Un simile esperimento non identifica da solo il significato delle parole.');
