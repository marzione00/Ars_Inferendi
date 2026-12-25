// Funzioni pure. La traccia si può ricalcolare, riavvolgere e confrontare.
const gold='var(--gold)', cyan='var(--cyan)', ink='var(--ink)', soft='var(--soft)', red='var(--red)', edge='var(--line-2)', base='var(--surface)';
const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const fmt=(x,k=2)=>Number(x.toFixed(k)).toLocaleString('it-IT',{maximumFractionDigits:k});
const pct=x=>fmt(x*100,1)+'%';
const f=(name,body,diagram,calc)=>({name,body,diagram,calc});
const log=Math.log2;
export const entropy=p=>p<=0||p>=1?0:-p*log(p)-(1-p)*log(1-p);
const sigmoid=x=>1/(1+Math.exp(-x));
const line=(x,y,a,b,c=edge,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}" stroke-linecap="round"/>`;
const dot=(x,y,r,c=gold,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const box=(x,y,w,h,stroke=edge,fill=base)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${stroke}" fill="${fill}" stroke-width="1.6"/>`;
const txt=(x,y,v,color=ink,size=18,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-family="var(--sans)" font-size="${size}" font-weight="600">${v}</text>`;
const curve=(d,c=cyan,w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
function link(x,y,X,Y,c=gold){
 const a=Math.atan2(Y-y,X-x);
 return line(x,y,X,Y,c,2.4)+[-.52,.52].map(d=>line(X,Y,X-10*Math.cos(a+d),Y-10*Math.sin(a+d),c,2.4)).join('');
}
function signal(x,y,X,Y,c){
 return `<g class="signal" style="--dx:${X-x}px;--dy:${Y-y}px">${dot(x,y,5,c,base)}</g>`;
}
function node(x,y,title,value,c=gold,w=132){
 return box(x-w/2,y-35,w,70,c)+txt(x,y-8,title,soft,17)+txt(x,y+21,value,c,23);
}
function row(values,active=-1,y=55){
 const step=474/values.length;
 return list(values.length,i=>box(24+i*step,y-22,step-5,43,i===active?gold:edge,i===active?'var(--gold-bg)':base)+txt(21+i*step+step/2,y+7,values[i],i===active?gold:ink,21));
}
function meter(y,title,p,val,c=cyan){
 return txt(23,y,title,soft,18,'start')+txt(494,y,val,c,20,'end')+box(24,y+12,469,14,edge,'var(--line)')+box(24,y+12,469*Math.min(1,Math.max(0,p)),14,'none',c);
}
function arcChart(p,fn,name){
 const X=t=>58+425*t,Y=h=>182-140*h;
 return line(58,42,58,182)+line(58,182,485,182)+line(58,42,483,42,edge,1,'4 6')+
  txt(38,48,'1',soft)+txt(38,187,'0',soft)+txt(57,208,'0%',soft)+txt(270,208,'50%',soft)+txt(472,208,'100%',soft)+
  curve(list(101,i=>(i?'L':'M')+X(i/100)+' '+Y(fn(i/100))))+
  line(X(p),182,X(p),Y(fn(p)),gold,2,'4 5')+dot(X(p),Y(fn(p)),7,gold,base)+
  txt(260,24,name+' = '+fmt(fn(p),3)+' bit',gold,20);
}
// Il primo simbolo è equiprobabile. Ogni contesto ha prior Beta(1,1).
function stream(text,code){
 const decoding=code!==undefined, n=decoding?text:text.length;
 const point=decoding?(parseInt(code,2)+.5)/2**code.length:0;
 const count=[[1,1],[1,1]],result=[];
 let low=0,high=1,last=null,sequence='',total=0;
 for(let i=0;i<n;i++){
   const pair=last===null?[1,1]:count[last];
   const p=pair[0]/(pair[0]+pair[1]),split=low+p*(high-low);
   const v=decoding?Number(point>=split):Number(text[i]);
   if(v)low=split;else high=split;
   const cost=-log(v?1-p:p);total+=cost;
   sequence+=v;
   result.push({low,high,p,cost,total,v,last,sequence});
   pair[v]++;last=v;
 }
 return result;
}
export function binary(low,high){
 for(let n=1;n<40;n++){
   const a=Math.ceil(low*2**n-1e-10);
   if(a+1<=high*2**n+1e-10)return a.toString(2).padStart(n,'0');
 }
 throw Error('Intervallo fuori precisione');
}
export const encode=s=>stream(s);
export const decode=(n,code)=>stream(n,code).at(-1).sequence;

export const settings={
 bit:['Cassetto con la chiave',1,8,1,6,''],
 entropia:['Probabilità di testa',0,100,5,80,'%'],
 bayes:['Biscotti prodotti da A',10,90,10,80,' su 100'],
 compressione:['Ordine dei simboli',['Alternata','A blocchi','Mescolata']],
 canale:['Copie disturbate',['Nessuna','Prima','Prima e terza','Tutte'],1],
 mutua:['Probabilità di inversione',0,100,5,10,'%'],
 regressione:['Tasso di apprendimento η',0.01,0.12,0.01,0.1,''],
 classificazione:['Fiducia iniziale nel blu',1,99,1,50,'%'],
 alberi:['Soglia di lunghezza',4,10,1,6,' cm'],
 gruppi:['Posizioni iniziali',['1 e 4 km','6 e 10 km','2 e 9 km']],
 grafi:['Errore della telecamera',0,50,5,10,'%'],
 complessita:['Luci spente',0,5,1,1,''],
 rete:['Intensità della luce',0,1,.1,.8,''],
 generazione:['Ritmo registrato',['Alternato','A blocchi','Irregolare']]
};

export const traces={
 bit(target){
  const frames=[];let lo=1,hi=8,bits='';
  function draw(){
   let s='';
   for(let i=1;i<=8;i++){
    const x=27+(i-1)%4*119,y=i<=4?17:96,on=i>=lo&&i<=hi,c=on?gold:edge;
    s+=box(x,y,108,66,c,on?'var(--gold-bg)':base)+line(x+37,y+12,x+71,y+12,c,4)+txt(x+54,y+49,i,on?ink:'var(--muted)',24);
    if(on&&lo===hi)s+=dot(x+23,y+40,7,base,cyan)+line(x+23,y+47,x+23,y+57,cyan,3);
   }
   return s+txt(260,204,bits?'Risposte  '+bits.split('').join('  ·  '):'8 possibilità iniziali',cyan,20);
  }
  frames.push(f('Parti da otto possibilità','La chiave è in uno solo degli otto cassetti. Una risposta sì vale 1 e una risposta no vale 0.',draw(),'Ogni cassetto ha probabilità 1/8'));
  while(lo<hi){
   const mid=(lo+hi)>>1,yes=target>mid;
   if(yes)lo=mid+1;else hi=mid;bits+=yes?1:0;
   frames.push(f('Il numero supera '+mid+'?',(yes?'Sì. ':'No. ')+(lo===hi?'Hai trovato il cassetto '+target+'. Le tre risposte identificano una scelta su otto.':'Restano i cassetti da '+lo+' a '+hi+'. La prossima domanda dimezzerà ancora il gruppo.'),draw(),bits.length+' bit · '+(hi-lo+1)+(lo===hi?' possibilità rimasta':' possibilità rimaste')));
  }
  return frames;
 },
 entropia(v){
  const p=v/100,info=r=>r?fmt(-log(r),3)+' bit':'esito impossibile';
  const coins=txt(260,26,'Su 20 lanci, in media',soft,20)+list(20,i=>{
   const x=49+i%10*47,y=i<10?78:141,head=i<Math.round(20*p);
   return dot(x,y,19,base,head?gold:cyan)+txt(x,y+6,head?'T':'C',head?gold:cyan);
  })+txt(260,202,'Testa '+pct(p)+'   ·   Croce '+pct(1-p),ink,19);
  return [
   f('Prima del lancio','Le lettere indicano testa e croce. Il disegno rappresenta le frequenze attese. In venti lanci reali i conteggi possono variare.',coins,'P(testa) = '+pct(p)),
   f('Quanto sorprende un esito?','La sorpresa cresce quando la probabilità scende. Un esito impossibile non viene osservato.',meter(58,'Testa',p,info(p),gold)+meter(128,'Croce',1-p,info(1-p))+txt(260,206,'Le barre indicano le probabilità',soft,17),'Sorpresa = −log₂ p'),
   f('Pesa le due sorprese','La curva mostra l’incertezza media per lancio. Il punto indica la moneta scelta. Spostalo alle estremità e al centro.',arcChart(p,entropy,'Entropia'),'H = '+fmt(entropy(p),3)+' bit per lancio')
  ];
 },
 bayes(a){
  const b=100-a,r=a/10,s=b*3/10,total=r+s;
  function draw(stage){
   return node(261,41,'Produzione','100',gold)+link(210,77,142,99,gold)+link(310,77,378,99,cyan)+
    node(140,136,'Forno A',a,gold)+node(380,136,'Forno B',b,cyan)+
    (stage?txt(140,204,r+' rotti',gold,21)+txt(380,204,s+' rotti',cyan,21):'');
  }
  return [
   f('Prima di vedere il biscotto','Un biscotto scelto a caso arriva più spesso dal forno che produce di più.',draw(0),'P(A) = '+pct(a/100)),
   f('Tieni soltanto i rotti','A rompe il 10% della sua produzione, B il 30%. Somma i biscotti rotti dei due gruppi.',draw(1),r+' + '+s+' = '+total+' rotti'),
   f('Ricalcola le quote','Ora il denominatore è il numero di biscotti rotti. Il forno più probabile dipende anche da quanto produce.',meter(60,'Forno A',r/total,pct(r/total),gold)+meter(137,'Forno B',s/total,pct(s/total)),'P(A | rotto) = '+r+'/'+total+' ≈ '+pct(r/total))
  ];
 },
 compressione(choice){
  const text=['010101010101','000000111111','001101100011'][choice];
  return encode(text).map(({low,high,p,cost,total,v,last,sequence},i)=>{
   const code=binary(low,high),width=452*p;
   const diagram=row([...text],i,37)+txt(260,94,last===null?'Prima previsione':'Probabilità dopo '+last,soft)+
     box(34,112,width,19,'none',gold)+box(34+width,112,452-width,19,'none',cyan)+
     txt(34,159,'0 · '+pct(p),gold,18,'start')+txt(486,159,'1 · '+pct(1-p),cyan,18,'end')+
     txt(260,203,'Costo ideale del blocco   '+fmt(total)+' bit',ink,20);
   return {...f('Arriva il simbolo '+v,'La previsione assegna al simbolo una probabilità pari a '+pct(v?1-p:p)+'. Il costo ideale è '+fmt(cost)+' bit. Una previsione fissa al 50% avrebbe richiesto '+(i+1)+' bit per il blocco fin qui letto.',diagram,code+' · '+code.length+(code.length===1?' bit effettivo':' bit effettivi')),code,sequence};
  });
 },
 canale(choice){
  const bits=[[1,1,1],[0,1,1],[0,1,0],[0,0,0]][choice],vote=Number(bits.reduce((a,b)=>a+b)>=2);
  function draw(step){
   return node(80,110,'Segnale',1,gold,112)+list(3,i=>{
    const y=38+72*i,b=step>0?bits[i]:1,c=b?cyan:red;
    return link(136,110,224,y,c)+(step===1?signal(136,110,224,y,c):step===2?signal(287,y,387,110,c):'')+dot(260,y,26,base,c)+txt(260,y+7,b,c,23)+(step===2?link(287,y,387,110,c):'');
   })+(step===2?node(446,110,'Voto',vote,vote?cyan:red,110):'');
  }
  return [f('Ripeti il segnale','Tre copie dello stesso bit percorrono il canale.',draw(0),'1 diventa 111'),
   f('Attraversa il canale','Le copie disturbate si capovolgono. Quelle arrivate intatte conservano il valore 1.',draw(1),'Ricevuto  '+bits.join('')),
   f('Vota a maggioranza',vote?'La porta viene riconosciuta come aperta.':'La maggioranza sbaglia. Il destinatario conclude che la porta è chiusa.',draw(2),vote?'Segnale recuperato':'Errore di decodifica')];
 },
 mutua(v){
  const p=v/100,h=entropy(p);
  const a=20*(1-p),b=20*p;
  return [f('Due stati possibili','Considera 40 istanti rappresentativi, con il motore acceso per metà del tempo.',meter(59,'Acceso',.5,'20 su 40',gold)+meter(139,'Spento',.5,'20 su 40'),'Prima della lettura · 1 bit'),
   f('Guarda solo le spie accese','Nella colonna di destra trovi gli stati reali che corrispondono alla stessa lettura. Una spia invertita può essere utile.',txt(260,30,'Spia accesa · 20 casi',ink,20)+meter(79,'Motore acceso',1-p,fmt(a)+' casi',gold)+meter(149,'Motore spento',p,fmt(b)+' casi'),'Incertezza residua · '+fmt(h,3)+' bit'),
   f('Sottrai l’incertezza residua','La curva indica quanta informazione dà la spia al variare della probabilità di inversione. Una spia sempre invertita è perfettamente leggibile.',arcChart(p,r=>1-entropy(r),'Informazione mutua'),'1 − '+fmt(h,3)+' = '+fmt(1-h,3)+' bit')];
 },
 regressione(rate){
  let w=1;const frames=[],data=[[2,6],[4,8],[3,5],[1,3]];
  data.forEach(([x,y],i)=>{
    const pred=x*w,e=pred-y,g=e*x,after=w-rate*g;
    const steps=[
     ['Leggi la misura','Per '+x+' pacchi il tempo osservato è '+y+' minuti. La linea indica la stima per ogni quantità di pacchi.','x = '+x+'   y = '+y+'   w = '+fmt(w,4)],
     ['Fai una previsione','Moltiplica il numero di pacchi per i minuti stimati per pacco. Il cerchio vuoto è la previsione.',fmt(w,4)+' × '+x+' = '+fmt(pred,4)],
     ['Confronta con il tempo reale','Il segmento verticale separa la previsione dalla misura. Un valore negativo indica una sottostima.','Scarto = '+fmt(e,4)+' min'],
     ['Calcola la perdita','Eleva lo scarto al quadrato e dimezza. Perdite piccole indicano stime vicine alla misura.','L ≈ '+fmt(e*e/2,4)+' min²'],
     ['Trova il gradiente','Moltiplica lo scarto per x. Il segno indica in quale direzione cresce la perdita rispetto al peso.','Gradiente = '+fmt(g,4)],
     ['Aggiorna il peso','Sottrai il gradiente moltiplicato per η. La linea tratteggiata indica il modello precedente. La nuova stima è '+fmt(after*x,4)+' minuti.','w da '+fmt(w,4)+' a '+fmt(after,4)]
    ];
    steps.forEach(([title,body,calc],k)=>{
     const m=k===5?after:w,X=t=>54+104*t,Y=t=>183-15*t;
     const chart=list(6,j=>line(54,Y(2*j),475,Y(2*j),edge,1)+txt(34,Y(2*j)+5,2*j,soft,16))+
       txt(55,20,'Minuti',ink,17,'start')+txt(261,20,'Dato '+(i+1)+' di 4',soft,17)+
       txt(480,20,'w = '+fmt(m,4),gold,18,'end')+
       list(4,j=>txt(X(j+1),206,j+1,soft,16))+txt(59,206,'Pacchi',ink,16,'start')+
       (k===5?line(X(0),Y(0),X(4),Y(4*w),soft,2,'5 6'):'')+
       `<g class="slope" style="transform-origin:54px 183px;--delta:${k===5?15*(after-w)/104:0}">`+line(X(0),Y(0),X(4),Y(4*m),cyan,3)+'</g>'+
       (k>=2?line(X(x),Y(y),X(x),Y(x*m),red,4):'')+
       (k===5?signal(X(x),Y(pred),X(x),Y(after*x),cyan):'')+
       data.map(([a,b],j)=>dot(X(a),Y(b),j===i?8:5,j===i?gold:soft,base)).join('')+
       (k?dot(X(x),Y(x*m),6,base,cyan):'');
     frames.push(f(title,body,chart,calc));
    });
    w=after;
  });
  return frames;
 },
 classificazione(v){
  let z=Math.log(v/(100-v));const p=.8,h=entropy(p),frames=[];
  for(let i=0;i<10;i++){
   const q=sigmoid(z),cost=-p*log(q)-(1-p)*log(1-q),kl=cost-h,gradient=(q-p)/Math.LN2;
   const max=5.5;
   const view=list(10,j=>dot(50+j*46,30,15,j<8?cyan:gold)+txt(50+j*46,36,j<8?'B':'G','var(--bg)',16))+
    meter(91,'Blu previsto',q,pct(q),cyan)+
    txt(24,156,'Entropia '+fmt(h,3),gold,17,'start')+txt(494,156,'KL '+fmt(kl,3),cyan,17,'end')+
    box(24,168,470,18,edge,'var(--line)')+box(24,168,470*h/max,18,'none',gold)+box(24+470*h/max,168,470*kl/max,18,'none',cyan)+
    txt(260,213,'Costo medio · '+fmt(cost,3)+' bit',ink,18);
   frames.push(f(i?'Dopo '+i+(i===1?' aggiornamento':' aggiornamenti'):'La previsione iniziale','La parte oro è la sorpresa inevitabile della scatola. La parte azzurra è il sovraccosto della previsione. '+(Math.abs(q-p)<.001?'Le due distribuzioni quasi coincidono.':'Il prossimo passo corregge la fiducia nel blu '+(q<p?'verso l’alto.':'verso il basso.')),view,'z = '+fmt(z,3)+'  ·  gradiente = '+fmt(gradient,3)));
   z-=1.7*gradient;
  }
  return frames;
 },
 alberi(t){
  const fruit=[1,1,1,0,1,0,0,0],n=t-3,a=fruit.slice(0,n).reduce((x,y)=>x+y),b=4-a;
  const h1=entropy(a/n),h2=entropy(b/(8-n)),mean=(n*h1+(8-n)*h2)/8;
  function plot(k){
   return txt(260,26,'Lunghezza in centimetri',soft)+list(8,i=>{
    const x=43+i*62;
    return (fruit[i]?dot(x,73,14,gold):curve('M'+x+' 57l16 30h-32z',cyan,4))+txt(x,115,i+4,ink);
   })+(k?line(12+62*n,45,12+62*n,126,red,3)+node(129,175,'Fino a '+t+' cm',a+' M · '+(n-a)+' P',gold,183)+node(388,175,'Oltre '+t+' cm',b+' M · '+(8-n-b)+' P',cyan,183):txt(260,176,'4 mele e 4 pere',ink,21));
  }
  return [f('Conta i frutti','Mele e pere sono in parti uguali. Prima della domanda l’incertezza è massima.',plot(0),'H = 1 bit'),
   f('Dividi il cesto','Ogni frutto prende un solo ramo. M indica le mele e P le pere.',plot(1),'H a sinistra = '+fmt(h1,3)+' · a destra = '+fmt(h2,3)),
   f('Misura il guadagno','La soglia riduce l’incertezza media di '+fmt(1-mean,3)+' bit. Confronta tutte le soglie spostando il cursore.',plot(2),'Guadagno = 1 − '+fmt(mean,3)+' = '+fmt(1-mean,3)+' bit')];
 },
 gruppi(choice){
  const points=[1,2,3,6,9,10];let centers=[[1,4],[6,10],[2,9]][choice],groups=[];
  const frames=[],X=x=>25+43*x;
  function plot(){
   return txt(260,28,'Posizioni sul viale · km',soft)+line(25,92,495,92)+list(11,i=>txt(X(i),75,i,soft,16))+
    points.map((p,i)=>{
     const g=groups[i],c=g===0?gold:g===1?cyan:ink;
     return (g===undefined?'':line(X(p),100,X(centers[g]),164,c,2))+dot(X(p),92,9,c,base);
    }).join('')+
    centers.map((p,i)=>box(X(p)-8,157,16,16,i?cyan:gold,i?cyan:gold)+txt(X(p),201,fmt(p),i?cyan:gold,18)).join('');
  }
  const cost=()=>points.reduce((s,p,i)=>s+(p-centers[groups[i]])**2,0);
  frames.push(f('Scegli i due centri','I cerchi sono le case. I quadrati sono i punti di ritiro. Ogni casa conta allo stesso modo.',plot(),'Centri a '+centers.join(' e ')+' km'));
  for(let i=0;i<10;i++){
   const next=points.map(p=>Number(Math.abs(p-centers[0])>Math.abs(p-centers[1])));
   if(next.every((x,j)=>x===groups[j])){frames.push(f('I gruppi sono stabili','Nessuna casa cambia gruppo. Il costo è rimasto fermo. Prova un’altra inizializzazione.',plot(),'Costo = '+fmt(cost())+' km²'));break}
   groups=next;
   frames.push(f('Assegna le case','Confronta le due distanze per ogni casa. A parità di distanza scegli il centro a sinistra.',plot(),'Costo = '+fmt(cost())+' km²'));
   centers=centers.map((c,j)=>{const a=points.filter((p,k)=>groups[k]===j);return a.reduce((x,y)=>x+y)/a.length});
   frames.push(f('Sposta i centri','Ogni quadrato raggiunge la media delle case del suo gruppo. Ricontrolla ora le distanze.',plot(),'Costo = '+fmt(cost())+' km²'));
  }
  return frames;
 },
 grafi(v){
  const p=v/100,a=.8*(1-p)+.2*p,b=.1*(1-p)+.9*p,r=.3*a/(.3*a+.7*b);
  function plot(k){
   let s=node(77,102,'Pioggia',k===3?pct(r):'30%',k===3?cyan:gold,130)+node(260,102,'Ombrello','sì / no',gold,126)+node(442,102,'Segnale','sì',cyan,128);
   s+=link(143,102,194,102)+link(325,102,375,102);
   if(k>=1)s+=link(444,147,264,147,cyan);
   if(k===1)s+=signal(444,147,264,147,cyan);
   if(k===2)s+=signal(260,147,77,147,cyan);
   if(k>=2)s+=link(260,147,77,147,cyan);
   return s+txt(260,31,'Dalla causa al segnale',soft)+txt(260,191,k?'Dal segnale alla causa':'Prima dell’osservazione',k?cyan:soft);
  }
  return [f('Parti dalla causa','La pioggia influenza l’uso dell’ombrello. L’ombrello influenza ciò che rileva la telecamera.',plot(0),'P(pioggia) = 30%'),
   f('Osserva un segnale positivo','Con un ombrello la telecamera segnala sì nel '+pct(1-p)+' dei casi. Senza ombrello lo fa nel '+pct(p)+' dei casi.',plot(1),'Errore simmetrico = '+pct(p)),
   f('Somma le due possibilità','Calcola la probabilità del segnale considerando sia la presenza sia l’assenza dell’ombrello, con pioggia e con sole.',plot(2),'Con pioggia '+pct(a)+' · con sole '+pct(b)),
   f('Aggiorna la probabilità','Pesa i due risultati con il 30% e il 70% iniziali. Dividi il primo contributo per la loro somma.',plot(3),'P(pioggia | sì) = '+pct(r))];
 },
 complessita(k){
  const a=Array.from({length:12},(_,i)=>Number(i>=k)),b=a.slice().reverse(),price=5+4*k;
  const chart=txt(24,34,'Addestramento',gold,18,'start')+row(a,-1,74)+txt(24,140,'Prova su dati nuovi',cyan,18,'start')+row(b,-1,179);
  return [f('Confronta due strategie','La memoria conserva tutti i valori. La regola prevede sempre 1 e trasmette le posizioni in cui deve correggersi.',chart,'Errori iniziali · regola '+k+' · memoria 0'),
   f('Paga anche il modello','La regola usa un bit di scelta, quattro bit per ogni luce spenta e quattro per terminare. La memoria usa un bit di scelta e dodici bit di dati.',meter(59,'Regola e correzioni',price/25,price+' bit',gold)+meter(140,'Memoria',13/25,'13 bit',cyan),price===13?'Stesso costo':price<13?'La regola è più corta':'La memoria è più corta'),
   f('Prova entrambe le previsioni','Le eccezioni sono passate all’altro estremo. Prima di inviare correzioni, confronta le previsioni con il nuovo blocco.',chart,'Errori di prova · regola '+k+' · memoria '+2*k)];
 },
 rete(x){
  const w=1,v=-1,h=sigmoid(w*x),q=sigmoid(v*h),d=(q-1)/Math.LN2,gv=d*h,gw=d*v*h*(1-h)*x;
  const v2=v-.8*gv,w2=w-.8*gw,h2=sigmoid(w2*x),q2=sigmoid(v2*h2);
  const items=[
   ['Leggi la fotocellula','Il bersaglio è 1, cioè giorno. La rete ha due pesi iniziali e nessun termine costante.','w = 1 · v = −1'],
   ['Attiva il neurone nascosto','Moltiplica x per w e applica la sigmoide. Il valore interno si chiama h.','h = '+fmt(h,4)],
   ['Prevedi la classe','Moltiplica h per v e applica ancora la sigmoide. Il risultato è la probabilità stimata che sia giorno.','q = '+pct(q)],
   ['Misura la sorpresa','È davvero giorno. Quanto meno probabile lo riteneva la rete, tanto maggiore è la perdita.','−log₂ q = '+fmt(-log(q),3)+' bit'],
   ['Torna al secondo peso','La derivata della perdita rispetto al segnale di uscita prima della sigmoide è (q−1)/ln 2. Moltiplicala per h.','Gradiente di v = '+fmt(gv,4)],
   ['Torna al primo peso','Il segnale torna indietro attraverso v e la sigmoide nascosta. Moltiplicalo per h(1−h) e per x.','Gradiente di w = '+fmt(gw,4)],
   ['Correggi e riprova','Aggiorna entrambi i pesi con passo 0,8. La nuova probabilità di giorno è '+pct(q2)+'. Confronta la sorpresa prima e dopo.','Da '+fmt(-log(q),3)+' a '+fmt(-log(q2),3)+' bit']
  ];
  return items.map(([name,body,calc],k)=>{
   const end=k===6;
   let svg=node(69,100,'Luce x',fmt(x),gold,110)+node(260,100,'Nascosto',k?fmt(end?h2:h,3):'?',k?cyan:soft,123)+node(450,100,'Giorno',k>1?pct(end?q2:q):'?',k>1?cyan:soft,115)+
    link(125,100,196,100,k?cyan:edge)+link(323,100,390,100,k>1?cyan:edge)+txt(160,47,'w = '+fmt(end?w2:w,3),gold)+txt(360,47,'v = '+fmt(end?v2:v,3),gold);
   if(k>=4&&!end)svg+=link(450,157,260,157,red)+txt(355,189,fmt(gv,3),red);
   if(k===5)svg+=link(255,157,69,157,red)+txt(161,189,fmt(gw,3),red);
   if(k===1||end)svg+=signal(125,100,196,100,cyan);
   if(k===2||end)svg+=signal(323,100,390,100,cyan);
   if(k===4)svg+=signal(450,157,260,157,red);
   if(k===5)svg+=signal(255,157,69,157,red);
   if(k===3||end)svg+=txt(260,189,'Perdita  '+fmt(-log(end?q2:q),3)+' bit',gold,20);
   return f(name,body,svg,calc);
  });
 },
 generazione(choice,seed=1){
  const src=['ABABABABABAB','AAAAAABBBBBB','AABBABBAAABB'][choice],counts={A:[1,1],B:[1,1]};
  for(let i=1;i<src.length;i++)counts[src[i-1]][Number(src[i]==='B')]++;
  let state=seed*13007,out='A';const frames=[];
  const draw=()=>txt(24,24,'Registrazione',soft,18,'start')+row([...src],-1,65)+txt(24,145,'Nuovo ritmo',cyan,18,'start')+row([...out.padEnd(12,'·')],out.length-1,183);
  frames.push(f('Impara le transizioni','Parti sempre da A. Conta cosa segue ciascuna lettera nella registrazione e aggiungi uno a ogni conteggio.',draw(),'Dopo A · pesi di A e B = '+counts.A.join(' e ')));
  for(let i=1;i<12;i++){
   const last=out.at(-1),[a,b]=counts[last],p=a/(a+b);
   state=state*16807%2147483647;
   const u=state/2147483647;out+=u<p?'A':'B';
   frames.push(f('Dopo '+last+' arriva '+out.at(-1),'La probabilità di A è '+pct(p)+'. Estrai un numero fra 0 e 1. Se è inferiore alla probabilità di A, suona A, altrimenti B.',draw(),'Estrazione '+fmt(u,4)+' · soglia '+fmt(p,4)));
  }
  return frames;
 }
};

import {settings as controls,traces as simulations} from './percorso/indice.js';
Object.assign(settings,controls);
Object.assign(traces,simulations);
