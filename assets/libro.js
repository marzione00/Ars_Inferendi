import {assembly} from './fasi.js';
import {cronometro} from './percorso/misura.js';
import {zoom} from './diagrammi.js';
import {banco} from './percorso/banco.js';
import {reader} from './lettura.js';
import {demos} from './prove.js';
import {settings,traces,decode} from './experiments.js';
import {python} from './python.js';

// I capitoli e i laboratori autonomi eseguono le stesse tracce numeriche.
let active=null;
function stop(){
  if(!active)return;
  clearInterval(active.timer);
  active.button.textContent='Avvia';
  active=null;
}
const pauseOutside='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  if(entries.some(entry=>!entry.isIntersecting&&entry.target===active?.panel))stop();
}):null;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
function attach(panel){
  const key=panel.dataset.lesson, demo=demos[panel.dataset.demo],id=key||'prova-'+panel.dataset.demo;
  const [label,choices,upper,step,initial,suffix]=demo?
    [demo.label,demo.choices||demo.min,demo.max,demo.step,demo.start,demo.unit]:settings[key];
  const options=Array.isArray(choices);
  const local=s=>panel.querySelector(s);
  let seed=1,pos=0,mode=0,frames;
  let value=options?upper||0:initial;
  const input=options?
    '<select id="p-'+id+'">'+choices.map((name,i)=>`<option value="${i}">${name}</option>`).join('')+'</select>':
    `<output for="p-${id}"></output><input type="range" min="${choices}" max="${upper}" step="${step}" id="p-${id}">`;
  const modes=demo?.modes?.map((t,i)=>`<button data-mode="${i}">${t}</button>`).join('');
  const code=key&&python(key,value,0);
  local('.js').innerHTML=`
    ${key?'<div class="parts"></div>':''}
    <div class="param">
      <label for="p-${id}">${label}</label>${input}
      ${key==='generazione'?'<button class="draw">Altre estrazioni</button>':''}
    </div>
    ${modes?'<div class="tools modes">'+modes+'</div>':''}
    <div class="board"><svg role="img" aria-labelledby="tit-${id}" viewBox="0 0 520 230"></svg></div>
    <div class="tools bar">
      <button class="primary play">Avvia</button><button class="prev">Indietro</button>
      <button class="next">Passo</button><button class="reset">Ricomincia</button>
      <select class="speed" aria-label="Velocità di riproduzione"><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="2">2×</option></select>
    </div>
    ${key?'<div class="seek"><input type="range" min="0" aria-label="Passaggio corrente"></div>':''}
    <div class="explain" aria-live="polite" aria-atomic="true">${key?'<h3></h3>':''}<p></p><div class="number"></div></div>
    ${key==='compressione'?'<div class="decode tools"><button>Decodifica</button><output></output></div>':''}
    ${code?'<details class="source"><summary>Segui il codice Python</summary><p>La riga evidenziata segue il diagramma. Il codice si può eseguire separatamente con Python 3.</p><pre></pre></details>':''}
  `;
  const field=local('#p-'+id),display=local('.param output'),play=local('.play'),speed=local('.speed'),seek=local('.seek input');
  const end=()=>demo?(options?choices.length-1:Math.round((upper-choices)/step)):frames.length-1;
  const follow=key?assembly(local('.parts'),key,move):null;
  function refresh(){
    if(demo)pos=options?value:Math.round((value-choices)/step);
    else frames=traces[key](value,seed);
    pos=Math.min(pos,end());
  }
  function show(){
    if(demo)value=options?pos:Number((choices+step*pos).toFixed(6));
    const s=demo?demo.show(value,mode):frames[pos];
    follow?.(frames,pos);
    field.value=value;
    if(display){
      display.textContent=value.toLocaleString('it-IT')+suffix;
      field.setAttribute('aria-valuetext',display.textContent);
    }
    for(const b of panel.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(+b.dataset.mode===mode));
    local('.board svg').innerHTML='<title id="tit-'+id+'">'+(s.name||'')+' '+s.body+' '+s.calc+'</title>'+s.diagram;
    if(seek){
      const label='Passo '+(pos+1)+' di '+frames.length;
      local('.position').textContent=label;
      local('.explain h3').textContent=s.name;
      seek.max=end();seek.value=pos;seek.setAttribute('aria-valuetext',label);
    }
    local('.explain p').textContent=s.body;
    local('.number').textContent=s.calc;
    if(code){
      const py=python(key,value,pos);
      local('pre').replaceChildren(...py.lines.map((l,i)=>{
        const span=document.createElement('span');
        span.textContent=l+'\n';
        if(py.active.includes(i))span.className='running';
        return span;
      }));
    }
    if(local('.decode'))local('.decode output').textContent='';
    local('.prev').disabled=pos===0;
    local('.next').disabled=pos===end();
    if(pos===end()&&active?.panel===panel)stop();
    play.textContent=pos===end()?'Rivedi':active?.panel===panel?'Pausa':'Avvia';
  }
  function move(to){stop();pos=to;show()}
  function tick(){pos=pos===end()?0:pos+1;show()}
  function start(){
    stop();
    const ms=demo&&end()>20?170:demo&&end()>10?1100:2500;
    active={panel,button:play,timer:setInterval(tick,ms/Number(speed.value))};
    play.textContent='Pausa';
  }
  field.oninput=()=>{stop();value=Number(field.value);refresh();show()};
  for(const b of panel.querySelectorAll('[data-mode]'))b.onclick=()=>{stop();mode=+b.dataset.mode;show()};
  play.onclick=()=>{if(active?.panel===panel)stop();else{start();tick()}};
  local('.prev').onclick=()=>move(pos-1);
  local('.next').onclick=()=>move(pos+1);
  local('.reset').onclick=()=>move(0);
  speed.onchange=()=>{if(active?.panel===panel)start()};
  if(seek)seek.oninput=()=>move(+seek.value);
  if(local('.draw'))local('.draw').onclick=()=>{seed=seed%999+1;refresh();move(pos||1)};
  if(local('.decode'))local('.decode button').onclick=()=>{
    stop();
    const {sequence,code}=frames[pos];
    const out=decode(sequence.length,code);
    local('.decode output').textContent=out+(out===sequence?' · messaggio identico':' · verifica fallita');
  };
  if(key==='quantizzazione')cronometro(local('.js'),field,stop);
  refresh();show();
  pauseOutside?.observe(panel);
}
for (const el of document.querySelectorAll('.compare, .lab'))attach(el);
banco(document.getElementById('mini-gpt'));
zoom(document);
reader(stop);
