import {contest,draws,surprise} from './calcoli.js';
import {inspect,rank} from '../assets/percorso/modello.js';
import {vocab} from '../assets/percorso/decoder.js';

const $=s=>document.querySelector(s);
const set=(key,v)=>{$(key).textContent=v};
const f=(v,d=4)=>Number(v.toFixed(d)).toLocaleString('it-IT',{maximumFractionDigits:d});
const bit=(v,d=3)=>f(v,d)+' bit';

export function tokenReading(context,verb){
  const {p}=inspect(context);
  const [a,b]=['abbaia','abbaiano'].map(v=>p[vocab.indexOf(v)]);
  const q=p[vocab.indexOf(verb)];
  return {q,cost:surprise(q),top:vocab[rank(p)[0][1]],parts:[a,b,1-a-b]};
}
function words(){
  const context=$('#phrase').value,verb=$('#verb').value;
  const {q,cost,top,parts}=tokenReading(context,verb);
  const tokens=context.split(' ').concat(verb).map(word=>{
    const token=document.createElement('span');
    token.textContent=word;
    return token;
  });
  $('#letters').replaceChildren(...tokens);
  ['#singular','#plural','#others'].forEach((id,i)=>{
    $(id).style.width=(100*parts[i])+'%';
    $(id).closest('.token-row').classList.toggle('highlight',i===$('#verb').selectedIndex);
    set(['#sg-value','#pl-value','#rest-value'][i],f(100*parts[i],3)+'%');
  });
  set('#token-explain','Dopo «'+context+'» il modello assegna la probabilità più alta a «'+top+'». Leggendo «'+verb+'» spende '+bit(cost,4)+'.');
  set('#token-math','−log₂ Q(«'+verb+'» | contesto) ≈ −log₂('+f(q,7)+') ≈ '+bit(cost,4));
}
function ladder(k){
  const rocca=!Number.isInteger(k);
  const p=rocca ? .01 : 2**(-k);
  const fraction=rocca?'1/100':k?'1/'+(2**k):'1';
  $('#power').value=k;
  $('#power').setAttribute('aria-valuetext',fraction+' · '+bit(k));
  set('#halves',bit(k));
  set('#fraction',fraction);
  $('#halves-grid').innerHTML=Array.from({length:128},(_,i)=>{
    const fill=Math.min(1,Math.max(0,128*p-i));
    return '<i style="--filled:'+fill*100+'%"></i>';
  }).join('');
  $('#twice').disabled=k===0;
  $('#half').disabled=k===7;
  set('#twice',rocca?'Vai a 1/64':'Raddoppia');
  set('#half',rocca?'Vai a 1/128':'Dimezza');
  $('#hundredth').setAttribute('aria-pressed',String(rocca));
  set('#half-note',rocca?'Un centesimo copre una casella intera e il 28% della successiva. La sorpresa è compresa fra 6 e 7 bit.':
    k===0?'L’esito è certo. Non hai eliminato alcuna alternativa, quindi la sorpresa è zero.':
    (k===7?'Resta una casella':'Restano '+128*p+' caselle')+' su 128. La probabilità è '+fraction+'. La sorpresa vale '+bit(k)+'.');
}
function compare(){
  const n=Number($('#horizon').value);
  const [a,b]=contest(n);
  const lead=a<b?'Anna':'Bruno';
  $('#horizon').setAttribute('aria-valuetext',n===1?'Un giorno':n+' giorni');
  set('#contest-label','Giorno '+n);
  for(const [id,v] of [['a',a],['b',b]]){
    set('#bill-'+id,bit(v));
    $('#bar-'+id).style.width=(100*v/Math.max(a,b))+'%';
  }
  for(const button of document.querySelectorAll('[data-days]')){
    button.setAttribute('aria-pressed',String(+button.dataset.days===n));
  }
  set('#contest-result',(n===1?'Oggi piove. ':'Una pioggia e '+(n-1)+(n===2?' giorno':' giorni')+' di sole. ')+
    lead+' ha speso '+bit(Math.abs(a-b))+' in meno. In media Anna paga 1 bit al giorno e Bruno '+bit(b/n,4)+'.');
}
function contextExample(stop){
  let seed=8,covered=false;
  function show(){
    const series=draws(seed,8).map(x=>x<.5);
    const alternation=series.map((_,i)=>i%2?!series[0]:series[0]);
    const days=(seq,mask)=>seq.map((wet,i)=>mask&&i?'<span>?</span>':'<span class="'+(wet?'wet':'dry')+'">'+(wet?'P':'S')+'</span>').join('');
    $('#random-weather').innerHTML=days(series,covered);
    $('#alternate-weather').innerHTML=days(alternation,false);
    $('#first-only').setAttribute('aria-pressed',String(covered));
    set('#first-only',covered?'Mostra tutti i giorni':'Conosci solo il primo giorno');
    const report=seq=>seq.map(x=>x?'P':'S').join('');
    set('#sequence-result',covered?'Il primo giorno c’è '+(series[0]?'pioggia':'sole')+'. Nella prima riga mancano 7 bit. Nella seconda puoi già ricostruire tutti i giorni seguendo la regola.':
      'Con i lanci indipendenti leggi '+report(series)+'. Con l’alternanza leggi '+report(alternation)+'. Il costo dipende da come nasce la sequenza, anche quando le due righe si assomigliano.');
  }
  $('#first-only').onclick=()=>{stop();covered=!covered;show()};
  $('#second-sequence').onclick=()=>{stop();seed+=1373;show()};
  show();
}
export function illustrate(stop){
  const power=$('#power');
  power.oninput=()=>{stop();ladder(Math.round(+power.value))};
  power.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    $('#'+(['ArrowLeft','ArrowDown'].includes(e.key)?'twice':'half')).click();
  };
  $('#twice').onclick=()=>{stop();ladder(Math.ceil(+power.value)-1)};
  $('#half').onclick=()=>{stop();ladder(Math.floor(+power.value)+1)};
  $('#hundredth').onclick=()=>{stop();ladder(surprise(.01))};
  ladder(3);
  $('#horizon').oninput=()=>{stop();compare()};
  for(const button of document.querySelectorAll('[data-days]')){
    button.onclick=()=>{stop();$('#horizon').value=button.dataset.days;compare()};
  }
  compare();
  contextExample(stop);
  $('#phrase').onchange=$('#verb').onchange=()=>{stop();words()};
  words();
}
