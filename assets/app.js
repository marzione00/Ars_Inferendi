import {chapters} from './indice.js';
import {python} from './python.js';
import {units,lessons} from './lessons.js';
import {traces,settings,decode} from './experiments.js';
import {preview,icon} from './pictures.js';
import {pages} from './pages.js';

const $=q=>document.querySelector(q);
const main=$('main'),root=document.documentElement;
const ids=units.flatMap(u=>u[4]);
const data={};
function remember(key,value){
 data[key]=value;
 try{localStorage.setItem('ars-inferendi-'+key,value)}catch{}
}
function read(key){
 if(key in data)return data[key];
 try{return localStorage.getItem('ars-inferendi-'+key)||''}catch{return ''}
}
const done=new Set(read('risolti').split(',').filter(id=>ids.includes(id)));
function theme(){
 const light=root.dataset.theme==='chiaro';
 $('#theme').textContent=light?'Tema scuro':'Tema chiaro';
 $('meta[name=theme-color]').content=light?'#f4efe2':'#0c0b09';
}
$('#theme').onclick=()=>{
 const light=root.dataset.theme!=='chiaro';
 root.dataset.theme=light?'chiaro':'scuro';
 try{localStorage.setItem('lab-tema',root.dataset.theme)}catch{}
 theme();
};
theme();
$('#skip').onclick=e=>{e.preventDefault();main.focus()};
function home(){
 const last=read('ultima');
 main.className='page';
 main.innerHTML=`<div class="opening"><div><h1>Ars <em>Inferendi</em></h1>
 <p class="ask">Come si impara dai dati?</p></div>
 <p class="lead">Dalla prima domanda sì o no a una rete neurale. Scegli un laboratorio di teoria dell’informazione e machine learning. Puoi cambiare i dati, osservare ogni calcolo al rallentatore e mettere alla prova quello che hai capito. Tutto nel browser, senza installare nulla.</p></div>
 <div class="book-entry"><div><span class="eyebrow">Il libro interattivo</span><strong>Da Shannon alle reti neurali</strong></div><div class="tools"><a class="button" href="informazione/">Inizia dal primo</a><a class="button primary" href="#libro">Tutti i 7 capitoli</a></div></div>
 ${ids.includes(last)?'<div class="again tools"><a class="button primary" href="#'+last+'">Riprendi · '+lessons[last].name+'</a><span>'+done.size+' di '+ids.length+' esercizi risolti</span></div>':''}
 <ol class="choices">${units.map((u,i)=>`<li>${icon(i)}<div><h2><a href="#${u[4][0]}">${u[1]}</a></h2><p class="use">${u[2]}</p><p>${u[3]}</p></div>${preview(i)}</li>`).join('')}</ol>
 <section class="machine-path">${icon(0)}<div><h2><a href="#guida">Percorso completo</a></h2><p>Quattordici esperimenti, ciascuno con un diagramma, una spiegazione matematica e un esercizio. Puoi iniziare dalla chiave o aprire una singola lezione.</p>
 <ul class="open-in">${ids.map(id=>'<li><a href="#'+id+'">'+(done.has(id)?'✓ ':'')+lessons[id].name+'</a></li>').join('')}</ul></div></section>
 <p class="note">I progressi restano nel browser. <a href="#fonti">Bibliografia e letture consigliate</a></p>`;
}
function book(){
 const questions=[
  'Quanti bit vale un giorno di pioggia?',
  'Un biscotto rotto tradisce il forno che lo ha cotto?',
  'Dodici segnali richiedono sempre dodici bit?',
  'Puoi fidarti di una spia che sbaglia sempre?',
  'Come fa un numero a imparare dai propri errori?',
  'Due gruppi ben separati sono anche due buone classi?',
  'Come arriva un errore al primo neurone?'
 ];
 main.className='page book';
 main.innerHTML=`<div class="crumb"><a href="#inizio">Tutti i laboratori</a><span>/</span>Il libro interattivo</div>
 <h1>Da Shannon alle reti neurali</h1>
 <p class="lead">Sette capitoli illustrati. Puoi seguire il racconto, aprire i calcoli e le dimostrazioni, oppure passare direttamente ai laboratori di ogni capitolo.</p>
 <ol class="shelf">${chapters.map(({path,title,labs},i)=>`<li>
 <a href="${path}/" class="chapter-link">
 <img src="${path}/${i?'tavola':'paesaggio'}.svg" alt="" width="640" height="286">
 <div><span class="eyebrow">Capitolo 0${i+1}</span><h2>${title}</h2><p>${questions[i]}</p></div></a>
 <nav aria-label="Laboratori del capitolo ${i+1}">${labs.map(id=>`<a href="#${id}">${lessons[id].name}</a>`).join('')}</nav>
 </li>`).join('')}</ol>`;
}
function page(id){
 const [title,html]=pages[id];
 main.className='page credits';
 main.innerHTML='<a href="#inizio">Tutti i laboratori</a><h1>'+title+'</h1>'+html;
 if(id==='dati')$('#clear').onclick=()=>{
   done.clear();remember('ultima','');remember('risolti','');$('#cleared').textContent='Progressi cancellati.';
 };
}
let timer=0;
function lab(id){
 const lesson=lessons[id],ui=units.findIndex(u=>u[4].includes(id)),unit=units[ui],idx=ids.indexOf(id);
 const bookIndex=chapters.findIndex(c=>c.labs.includes(id));
 remember('ultima',id);main.className='workbench';
 const [question,answers,right,reason]=lesson.quiz;
 const [label,choices,minmax,inc,start,suffix]=settings[id];
 const select=Array.isArray(choices);
 let value=select?minmax||0:start,seed=1;
 let frames=traces[id](value,seed),pos=0;
 const options=select?choices.map((name,i)=>`<option value="${i}" ${value===i?'selected':''}>${name}</option>`).join(''):'';
 const controls=select?`<select id="param">${options}</select>`:`<output for="param" id="value"></output><input type="range" id="param" min="${choices}" max="${minmax}" step="${inc}" value="${value}">`;
 main.innerHTML=`<div class="crumb"><a href="#inizio">Laboratori</a><span>/</span>${unit[1]}<span class="count">Lezione ${idx+1} di ${ids.length}</span></div>
 <h1>${lesson.name}</h1>
 <div class="local-nav"><a href="${chapters[bookIndex].path}/">Capitolo 0${bookIndex+1} · Teoria</a>${unit[4].map(key=>`<a href="#${key}" ${key===id?'aria-current="page"':''}>${lessons[key].name}</a>`).join('')}</div>
 <div class="desk">
 <article class="study box"><div class="strip">Lezione</div><div class="prose">
 <h2>${lesson.question}</h2><p>${lesson.intro}</p>
 <h3>Prova</h3><p>${lesson.try}</p>
 <details id="math"><summary>La formula spiegata</summary><p class="formula">${lesson.formula}</p><p>${lesson.math}</p></details>
 <details><summary>Il collegamento</summary><p>${lesson.bridge}</p><p class="reading"><a href="#fonti">${lesson.refs}</a></p></details>
 ${python(id,value,0)?'<details><summary>Segui il codice Python</summary><p>La riga evidenziata segue il diagramma. Puoi provare questo esempio con Python 3 sul tuo computer.</p><pre id="python"></pre></details>':''}
 </div></article>
 <section class="box bench" aria-label="Esperimento interattivo">
 <div class="strip">Esperimento <span class="position"></span></div>
 <div class="param"><label for="param">${label}</label>${controls}${id==='generazione'?'<button id="draw">Altre estrazioni</button>':''}</div>
 <div class="board"><svg role="img" aria-labelledby="picture-title" viewBox="0 0 520 230" id="diagram"></svg></div>
 <div class="controls tools">
 <button class="primary" id="play">Avvia</button><button id="back">Indietro</button><button id="step">Passo</button><button id="reset">Ricomincia</button>
 <select id="speed" aria-label="Velocità"><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></div>
 <div class="seek"><input type="range" aria-label="Passaggio corrente" min="0" max="${frames.length-1}" value="0" id="seek"></div>
 <div class="explain" aria-live="polite" aria-atomic="true"><h3 id="step-title"></h3><p id="step-body"></p><div id="calc"></div></div>
 ${id==='compressione'?'<div class="decode tools"><button id="decode">Decodifica</button><output id="decoded"></output></div>':''}
 </section></div>
 <section class="box practice"><div class="strip">Esercizio <span class="ok"></span></div>
 <div class="prose"><h2>${question}</h2>
 <div class="tools answers">${answers.map(a=>'<button>'+a+'</button>').join('')}</div>
 <p role="status" id="feedback"></p></div></section>
 <nav class="step-nav" aria-label="Percorso"><a href="#${ids[idx-1]||'inizio'}">${idx?'Precedente · '+lessons[ids[idx-1]].name:'Tutti i laboratori'}</a>
 <a class="button primary" href="#${ids[idx+1]||'inizio'}">${ids[idx+1]?'Prosegui · '+lessons[ids[idx+1]].name:'Torna ai laboratori'}</a></nav>`;
 const field=$('#param'),seek=$('#seek'),play=$('#play'),speed=$('#speed');
 function stop(){
  clearTimeout(timer);timer=0;play.textContent=pos===frames.length-1?'Rivedi':'Avvia';
 }
 function show(){
  const s=frames[pos];
  if(!select)$('#value').textContent=value.toLocaleString('it-IT')+suffix;
  const py=python(id,value,pos);
  if(py){
    $('#python').replaceChildren(...py.lines.map((line,i)=>{
      const span=document.createElement('span');
      span.textContent=line+String.fromCharCode(10);
      if(py.active.includes(i))span.className='running';
      return span;
    }));
  }
  $('#diagram').innerHTML='<title id="picture-title">'+s.name+' '+s.body+' '+s.calc+'</title>'+s.diagram;
  $('#step-title').textContent=s.name;$('#step-body').textContent=s.body;$('#calc').textContent=s.calc;
  $('.position').textContent='Passo '+(pos+1)+' di '+frames.length;
  seek.max=frames.length-1;seek.value=pos;seek.setAttribute('aria-valuetext',$('.position').textContent);
  $('#back').disabled=pos===0;$('#step').disabled=pos===frames.length-1;
  if($('#decoded'))$('#decoded').textContent='';
  if(pos===frames.length-1)stop();
  else play.textContent=timer?'Pausa':'Avvia';
 }
 function jump(n){stop();pos=Math.min(frames.length-1,Math.max(0,n));show()}
 function tick(){
  timer=setTimeout(()=>{pos++;show();if(timer)tick()},2800/Number(speed.value));
  play.textContent='Pausa';
 }
 play.onclick=()=>{
  if(timer){stop();return}
  if(pos===frames.length-1)jump(0);else{pos++;show()}
  if(pos<frames.length-1)tick();
 };
 $('#step').onclick=()=>jump(pos+1);$('#back').onclick=()=>jump(pos-1);$('#reset').onclick=()=>jump(0);
 seek.oninput=()=>jump(Number(seek.value));
 speed.onchange=()=>{if(timer){stop();tick()}};
 field.oninput=()=>{
  value=Number(field.value);frames=traces[id](value,seed);jump(pos);
 };
 if($('#draw'))$('#draw').onclick=()=>{seed=seed%999+1;frames=traces[id](value,seed);jump(pos||1)};
 if($('#decode'))$('#decode').onclick=()=>{
  stop();const s=frames[pos],out=decode(s.sequence.length,s.code);
  $('#decoded').textContent=out+(out===s.sequence?' · messaggio identico':' · verifica fallita');
 };
 const status=()=>{$('.ok').textContent=done.has(id)?'Risolto ✓':''};
 document.querySelectorAll('.answers button').forEach((button,j)=>{
  button.onclick=()=>{
    document.querySelectorAll('.answers button').forEach(b=>b.removeAttribute('data-result'));
    const ok=j===right;button.dataset.result=ok?'right':'wrong';
    $('#feedback').textContent=ok?'Esatto. '+reason:'Riprova. '+reason;
    if(ok){done.add(id);remember('risolti',[...done].join(','));status()}
  };
 });
 status();show();
}
function route(){
 clearTimeout(timer);timer=0;
 const id=location.hash.slice(1);
 $('.languages').innerHTML=units.map(u=>`<a href="#${u[4][0]}" ${u[4].includes(id)?'aria-current="page"':''}>${u[0]}</a>`).join('');
 const isLesson=ids.includes(id),isPage=Object.hasOwn(pages,id);
 document.title='Ars Inferendi · '+(id==='libro'?'Il libro interattivo':isLesson?lessons[id].name:isPage?pages[id][0]:'Scegli il laboratorio');
 if(id==='libro')book();else if(isLesson)lab(id);else if(isPage)page(id);else home();
 main.focus({preventScroll:true});window.scrollTo(0,0);
 const selected=$('.languages [aria-current]');
 if(selected)selected.scrollIntoView({block:'nearest',inline:'nearest'});
}
window.addEventListener('hashchange',route);
route();
