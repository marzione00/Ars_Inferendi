import {examples,machine,logit} from './calcoli.js';
import {instruments,names} from './strumenti.js';

const f=(v,d=4)=>Number(v.toFixed(d)).toLocaleString('it-IT',{maximumFractionDigits:d});
const pct=v=>f(v*100,3)+'%';
const bits=v=>f(v)+' bit';
const bitsFine=v=>f(v,5)+' bit';
const excess=v=>v>1e-12&&v<.00005?'< 0,0001 bit':bits(v);
const signed=v=>v<0?'('+f(v,5)+')':f(v,5);
const decimal=v=>f(v,6);

export function inspection(s,finished=false){
  const event=s.wet?'pioggia':'sole';
  const chance=s.wet?'q':'1 − q';
  const delta=s.future-s.expected;
  const direction=s.grad>0?'diminuisce':'aumenta';
  return [
    ['Da dove arriva il bollettino?',
     'Apri una pagina del diario. Leggi «'+event+'». Conosci il clima della città perché stai osservando la simulazione. La macchina riceve soltanto i bollettini.',
     'P(pioggia) = '+pct(s.p)+'   ·   P(sole) = '+pct(1-s.p)],
    ['Conta le osservazioni',
     'Nel diario conti '+(s.rain===1?'un giorno':f(s.rain)+' giorni')+' di pioggia e '+(s.n-s.rain)+' di sole. La frequenza r è la quota di giorni piovosi.'+(s.p===s.r?' Qui coincide con la probabilità del clima.':' Qui differisce dalla probabilità del clima ('+pct(s.p)+').'),
     'r = '+s.rain+' / '+s.n+' = '+pct(s.r)],
    ['Che probabilità aveva assegnato?',
     'Il modello usa la stessa previsione q per ogni pagina. Per valutare la pagina scelta, leggi la probabilità che aveva dato all’esito «'+event+'» prima di conoscerlo.',
     'Q('+event+') = '+chance+' = '+pct(s.chance)],
    ['Quanto costa questa pagina?',
     'La perdita è la sorpresa calcolata con la previsione del modello. Se il programma avesse assegnato a questo esito metà della probabilità, pagherebbe un bit in più.',
     '−log₂('+decimal(s.chance)+') ≈ '+bits(s.cost)],
    ['Quale media stai misurando?',
     'Sul diario il modello spende '+bits(s.loss)+' al giorno. Sul clima reale ci aspettiamo '+bits(s.expected)+'. Sottrai l’entropia del clima per vedere il costo della previsione imperfetta.',
     'KL = H(P,Q) − H(P)\n'+f(s.expected,6)+' − '+f(s.h,6)+(s.gap>1e-12&&s.gap<.00005?' < 0,0001 bit':' ≈ '+bitsFine(s.gap))],
    ['Come cambia la prossima previsione?',
     Math.abs(s.grad)<1e-10?'La stima coincide con la frequenza osservata. Il gradiente è nullo e il peso resta fermo.':
     finished?'La simulazione si è fermata. La formula mostra quale sarebbe il prossimo aggiornamento. Puoi annullare una correzione o cambiare la stima iniziale.':
       'Il gradiente misura la pendenza del costo sul diario. Sottraendolo dal peso, la stima '+direction+' da '+pct(s.q)+' a '+pct(s.proposed)+'. '+
       (delta>1e-10?'Il costo atteso sul clima sale, anche se il costo sul diario scende.':'Premi «Applica» per registrare la modifica.'),
     'w′ = w − (q − r) / ln 2 ≈ '+f(s.w,5)+' − '+signed(s.grad)+' ≈ '+f(s.next,5)]
  ];
}

export function mountMachine({stop,play,isPlaying}){
  const $=sel=>document.querySelector(sel);
  const set=(sel,value)=>{$(sel).textContent=value};
  const source=$('#sample'),slider=$('#guess'),loop=$('#cycle'),fit=$('#fit');
  const board=$('#instruments');
  let sample,own=null,pos=0,w=0;
  const weights=[];
  const pictures=[];
  const units=names.map((name,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.innerHTML='<span class="sequence-no">0'+(i+1)+'</span><span class="device"></span><span class="unit-name">'+name+'</span><b></b>';
    b.onclick=()=>jump(i);
    board.append(b);
    return b;
  });

  function show(n){
    pos=n;
    const s=machine(sample,w);
    const done=Math.abs(s.q-s.r)<.00005;
    const limit=weights.length>=200;
    const finish=done||limit;
    const [title,body,formula]=inspection(s,finish)[pos];
    if((n===5&&isPlaying(loop))||(finish&&isPlaying(fit)))stop();
    loop.dataset.idle=n===5?'Rivedi':'Avvia';
    if(!isPlaying(loop))loop.textContent=loop.dataset.idle;
    $('#go-back').disabled=n===0;
    $('#go-next').disabled=n===5;
    $('#fit-step').disabled=fit.disabled=finish;
    $('#fit-undo').disabled=!weights.length;
    set('#phase','Fase '+(pos+1)+' di 6');
    set('#machine-title',title);
    set('#machine-note',body);
    set('#machine-math',formula);
    set('#guess-out',slider.value+'%');
    slider.setAttribute('aria-valuetext',slider.value+'%');
    set('#current-q',pct(s.q));
    set('#pass-count',String(weights.length));
    set('#weather-p',pct(s.p));
    set('#frequency-r',pct(s.r));
    set('#mean-loss',bits(s.loss));
    set('#model-cost',bits(s.expected));
    set('#ideal-cost',bits(s.h));
    set('#extra-cost',excess(s.gap));
    const first=weights.length?machine(sample,weights[0]):s;
    const max=Math.max(first.loss,first.expected,1,s.expected);
    for(const [id,value] of [['#sample-bar',s.loss],['#climate-bar',s.h],['#extra-bar',s.gap]]){
      $(id).style.width=(100*value/max)+'%';
    }
    const sign=s.future-s.expected;
    const previous=weights.length?machine(sample,weights.at(-1)):null;
    set('#penalty', previous&&s.p!==s.r?
      'Ultima correzione · Diario '+f(previous.loss,5)+' → '+bitsFine(s.loss)+' · Clima '+f(previous.expected,5)+' → '+bitsFine(s.expected)+'.'+
      (s.expected-previous.expected>1e-8?' Il costo sul diario scende, quello atteso sul clima sale.':''):
      s.p===s.r?'Il diario riproduce le proporzioni del clima. Le due medie coincidono.':
      sign>1e-10&&!finish?'Attenzione alla prossima correzione. Sul diario il costo scenderà a '+bits(s.estimated)+', sul clima salirà a '+bits(s.future)+'.':
      'Giorni di pioggia nel diario '+pct(s.r)+' · Probabilità secondo il clima '+pct(s.p)+'. Il programma impara dal diario.');
    set('#fit-note', (done?'La stima è entro 0,005 punti percentuali dalla frequenza del diario.':limit?'Limite di 200 correzioni raggiunto. La stima si sta avvicinando alla frequenza del diario.':
      'Prossima stima di pioggia '+pct(s.proposed)+'.')+' Peso '+f(s.w,5)+' · Gradiente '+f(s.grad,5)+'.');
    $('#page-rain').disabled=!s.rain;
    $('#page-sun').disabled=s.n===s.rain;
    $('#page-rain').setAttribute('aria-pressed',String(s.wet));
    $('#page-sun').setAttribute('aria-pressed',String(!s.wet));

    instruments(s).forEach(({name,image,value},i)=>{
      const b=units[i];
      if(i===n)b.setAttribute('aria-current','step');
      else b.removeAttribute('aria-current');
      b.classList.toggle('seen',i<n);
      b.setAttribute('aria-label',(i+1)+' · '+name+' · '+value);
      b.querySelector('b').textContent=value;
      if(pictures[i]!==image){
        b.querySelector('.device').innerHTML=image;
        pictures[i]=image;
      }
    });
  }
  function reset(){
    stop();w=logit(Number(slider.value)/100);
    weights.length=0;show(0);
  }
  function jump(n){stop();show(n)}
  function update(){
    weights.push(w);
    w=machine(sample,w).next;
    show(5);
  }
  function choose(){
    sample={...(source.value==='diario'?own:examples[source.value])};
    reset();
  }
  function selectEvent(wet){sample.wet=wet;jump(3)}
  $('#page-rain').onclick=()=>selectEvent(true);
  $('#page-sun').onclick=()=>selectEvent(false);
  function openSample(){
    choose();
    $('#predictor').scrollIntoView();
    source.focus({preventScroll:true});
  }
  $('#anomaly').onclick=()=>{
    source.value='insolito';
    slider.value=1;
    openSample();
  };
  source.onchange=choose;
  slider.oninput=reset;
  loop.onclick=()=>play(loop,()=>show((pos+1)%6),Number($('#tempo').value));
  $('#tempo').onchange=stop;
  $('#go-back').onclick=()=>jump(pos-1);
  $('#go-next').onclick=()=>jump(pos+1);
  $('#fit-reset').onclick=reset;
  $('#fit-step').onclick=()=>{stop();update()};
  $('#fit-undo').onclick=()=>{stop();w=weights.pop();show(5)};
  fit.onclick=()=>play(fit,update,Math.max(180,Number($('#tempo').value)/8));
  if(source.value==='diario'||!source.value)source.value='rocca';
  choose();
  return snapshot=>{
    own=snapshot;
    const opt=source.querySelector('[value="diario"]');
    opt.disabled=false;
    opt.textContent='Il tuo diario · '+snapshot.n+(snapshot.n===1?' giorno':' giorni');
    source.value='diario';
    openSample();
  };
}
